#!/usr/bin/env bash
# Pilatesim sunucu kurulumu (Ubuntu/Debian, root olarak)
#   sudo bash install.sh [alan-adı] [yönetici-eposta]
# Alan adı verilmezse geçici olarak <ip>.sslip.io adresi kullanılır (HTTPS dahil).
# Tekrar çalıştırmak güvenlidir: var olan ayarları ve veriyi silmez.
set -euo pipefail
cd "$(dirname "$0")"
DOMAIN="${1:-}"; ADMIN="${2:-}"
say(){ printf '\n\033[1;35m▶ %s\033[0m\n' "$*"; }
die(){ printf '\n\033[1;31m✖ %s\033[0m\n' "$*"; exit 1; }
[ "$(id -u)" = 0 ] || die "root olarak çalıştır: sudo bash install.sh"
command -v apt-get >/dev/null || die "Bu betik Ubuntu/Debian için"
[ -f server/server.js ] && [ -f web/index.html ] || die "server/ ve web/ klasörleri bu dosyanın yanında olmalı"

if [ -z "$DOMAIN" ]; then
  IP=$(curl -4fsS https://api.ipify.org || hostname -I | awk '{print $1}')
  DOMAIN="${IP//./-}.sslip.io"
  echo "Alan adı verilmedi, geçici adres: $DOMAIN"
fi

say "Gerekli paketler"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq curl ca-certificates gnupg debian-keyring debian-archive-keyring apt-transport-https >/dev/null

NODE_MAJOR=$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)
if [ "$NODE_MAJOR" -lt 22 ]; then
  say "Node.js 22 kuruluyor"
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash - >/dev/null
  apt-get install -y -qq nodejs >/dev/null
fi
node -e 'require("node:sqlite")' 2>/dev/null || die "Node sürümü SQLite desteklemiyor ($(node -v)). Node 22.5+ gerekli."
echo "Node $(node -v)"

say "Kullanıcı ve klasörler"
id pilatesim >/dev/null 2>&1 || useradd --system --home /var/lib/pilatesim --shell /usr/sbin/nologin pilatesim
install -d -o root -g root -m 755 /opt/pilatesim
install -d -o pilatesim -g pilatesim -m 700 /var/lib/pilatesim /var/backups/pilatesim
install -d -o root -g pilatesim -m 750 /etc/pilatesim
rm -rf /opt/pilatesim/server.new /opt/pilatesim/web.new
cp -r server /opt/pilatesim/server.new && cp -r web /opt/pilatesim/web.new
rm -rf /opt/pilatesim/server /opt/pilatesim/web
mv /opt/pilatesim/server.new /opt/pilatesim/server && mv /opt/pilatesim/web.new /opt/pilatesim/web
rm -rf /opt/pilatesim/server/data /opt/pilatesim/server/.env
chown -R root:root /opt/pilatesim && chmod -R a+rX /opt/pilatesim

ENVF=/etc/pilatesim/pilatesim.env
if [ ! -f "$ENVF" ]; then
  say "Ayar dosyası oluşturuluyor: $ENVF"
  cp server/pilatesim.env.example "$ENVF"
  sed -i "s#^BASE_URL=.*#BASE_URL=https://$DOMAIN#" "$ENVF"
  if [ -z "$ADMIN" ] && [ -t 0 ]; then read -rp "Platform yönetimi için e-posta adresin: " ADMIN; fi
  [ -n "$ADMIN" ] && sed -i "s#^ADMIN_EMAILS=.*#ADMIN_EMAILS=$ADMIN#" "$ENVF"
else
  echo "Ayar dosyası zaten var, dokunulmadı: $ENVF"
fi
chown root:pilatesim "$ENVF"; chmod 640 "$ENVF"
for k in /etc/pilatesim/*.p8 /etc/pilatesim/*.json; do [ -f "$k" ] && chown root:pilatesim "$k" && chmod 640 "$k"; done
PORT=$(grep -E '^PORT=' "$ENVF" | cut -d= -f2); PORT=${PORT:-8080}
if ss -ltn "sport = :$PORT" | grep -q LISTEN && ! systemctl is-active --quiet pilatesim; then die "$PORT portu başka bir program tarafından kullanılıyor. $ENVF içinde PORT değerini değiştir."; fi

say "Servis (systemd)"
cat > /etc/systemd/system/pilatesim.service <<EOF
[Unit]
Description=Pilatesim sunucusu
After=network-online.target
Wants=network-online.target
[Service]
User=pilatesim
Group=pilatesim
Environment=ENV_FILE=$ENVF
Environment=NODE_ENV=production
Environment=TZ=Europe/Istanbul
ExecStart=$(command -v node) --no-warnings /opt/pilatesim/server/server.js
Restart=always
RestartSec=3
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
PrivateDevices=true
ProtectKernelTunables=true
ProtectControlGroups=true
ReadWritePaths=/var/lib/pilatesim /var/backups/pilatesim
ReadOnlyPaths=/etc/pilatesim
[Install]
WantedBy=multi-user.target
EOF
cat > /etc/systemd/system/pilatesim-backup.service <<EOF
[Unit]
Description=Pilatesim veritabanı yedeği
[Service]
Type=oneshot
User=pilatesim
Group=pilatesim
EnvironmentFile=$ENVF
ExecStart=$(command -v node) --no-warnings /opt/pilatesim/server/backup.js
EOF
cat > /etc/systemd/system/pilatesim-backup.timer <<'EOF'
[Unit]
Description=Pilatesim her gece yedek
[Timer]
OnCalendar=*-*-* 03:30:00
Persistent=true
[Install]
WantedBy=timers.target
EOF
systemctl daemon-reload
systemctl enable --now pilatesim >/dev/null
systemctl restart pilatesim
systemctl enable --now pilatesim-backup.timer >/dev/null

say "HTTPS (web sunucusu)"
if systemctl is-active --quiet nginx; then
  echo "nginx çalışıyor; Pilatesim nginx'e ekleniyor"
  cat > /etc/nginx/sites-available/pilatesim <<EOF
server {
  listen 80;
  server_name $DOMAIN;
  client_max_body_size 1m;
  location / { proxy_pass http://127.0.0.1:$PORT; proxy_set_header Host \$host; proxy_set_header X-Forwarded-For \$remote_addr; proxy_set_header X-Forwarded-Proto \$scheme; }
}
EOF
  ln -sf /etc/nginx/sites-available/pilatesim /etc/nginx/sites-enabled/pilatesim
  nginx -t && systemctl reload nginx
  apt-get install -y -qq certbot python3-certbot-nginx >/dev/null
  certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos --register-unsafely-without-email --redirect || echo "UYARI: sertifika alınamadı (alan adı bu sunucuyu göstermiyor olabilir)"
elif ss -ltn 'sport = :80' | grep -q LISTEN && ! systemctl is-active --quiet caddy; then
  die "80 portunu başka bir web sunucusu kullanıyor (nginx/caddy değil). Elle ayarlamak gerekiyor."
else
  if ! command -v caddy >/dev/null; then
    echo "Caddy kuruluyor (otomatik HTTPS)"
    curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
    curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
    apt-get update -qq && apt-get install -y -qq caddy >/dev/null
  fi
  CF=/etc/caddy/Caddyfile
  if ! grep -q "# pilatesim-basla" "$CF" 2>/dev/null; then
    # Kurulumla gelen örnek dosyayı (yalnızca :80 bloğu) değiştir, başka siteler varsa koru
    if grep -qE '^\s*:80\s*\{' "$CF" 2>/dev/null && [ "$(grep -cE '^\S.*\{' "$CF")" -le 1 ]; then : > "$CF"; fi
    cat >> "$CF" <<EOF

# pilatesim-basla
$DOMAIN {
  encode gzip
  reverse_proxy 127.0.0.1:$PORT
  header Strict-Transport-Security "max-age=31536000"
}
# pilatesim-bitis
EOF
  else
    sed -i "/# pilatesim-basla/,/# pilatesim-bitis/ s#^[^ #].* {#$DOMAIN {#" "$CF"
  fi
  caddy validate --config "$CF" >/dev/null && systemctl reload caddy || systemctl restart caddy
fi

if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then
  say "Güvenlik duvarı: 80 ve 443 açılıyor"; ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null
fi

say "Kontrol"
sleep 2
curl -fsS "http://127.0.0.1:$PORT/api/health" && echo "  ← sunucu içeride çalışıyor"
for i in 1 2 3 4 5 6; do
  if curl -fsS "https://$DOMAIN/api/health" >/dev/null 2>&1; then echo "https://$DOMAIN çalışıyor ✔"; OK=1; break; fi; sleep 5
done
[ "${OK:-}" = 1 ] || echo "HTTPS henüz hazır değil (sertifika birkaç dakika sürebilir). Kontrol: curl https://$DOMAIN/api/health"

cat <<EOF

────────────────────────────────────────
 Pilatesim kuruldu
   Üye uygulaması   : https://$DOMAIN/
   Stüdyo paneli    : https://$DOMAIN/panel
   Platform yönetimi: https://$DOMAIN/admin
   Ayarlar          : $ENVF   (değiştirince: systemctl restart pilatesim)
   Kayıtlar         : journalctl -u pilatesim -f
   Yedekler         : /var/backups/pilatesim (her gece 03:30, 14 gün)
 Şu an TEST modunda: giriş kodu ekranda görünür (DEMO_CODES=1).
 Gerçek kullanıma açmadan önce e-posta servisini bağla ve DEMO_CODES=0 yap.
────────────────────────────────────────
EOF
