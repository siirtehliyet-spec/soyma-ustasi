# Pilatesim sunucu kurulumu

## Bu paketin içindekiler
- `server/server.js`: Sunucunun kendisi. Ek paket gerektirmez, Node 22 yeterli.
- `server/backup.js`: Her gece veritabanının yedeğini alır.
- `web/`: Üye uygulaması (`/`), stüdyo paneli (`/panel`) ve platform yönetimi (`/admin`).
- `install.sh`: Kurulumu tek komutla yapar. Tekrar çalıştırıldığında da güvenlidir, güncellemeler için de aynı komut kullanılır.

## Kurulum
```bash
# bilgisayardan sunucuya kopyala
scp pilatesim-sunucu.tar.gz root@SUNUCU_IP:/root/
ssh root@SUNUCU_IP
mkdir -p /root/pilatesim && tar xzf pilatesim-sunucu.tar.gz -C /root/pilatesim
cd /root/pilatesim && bash install.sh "" senin@epostan.com
```
- Alan adı henüz yoksa ilk parametreyi boş bırak. Sunucu geçici olarak `IP.sslip.io` adresinde HTTPS ile açılır.
- Alan adı alınınca: `bash install.sh pilatesim.com senin@epostan.com` komutunu çalıştır ve `/etc/pilatesim/pilatesim.env` içindeki `BASE_URL` değerini güncelle.

## Test modu
- Giriş kodu e-postayla gitmez, ekranda görünür (`DEMO_CODES=1`).
- Gerçek kullanıma açmadan önce:
  1. Bir e-posta servisi aç (Resend ya da Brevo).
  2. `MAIL_MODE`, `MAIL_API_KEY` ve `MAIL_FROM` değerlerini yaz.
  3. `DEMO_CODES=0` yap.
  4. `systemctl restart pilatesim` komutunu çalıştır.

## Gizli anahtarlar
Anahtarlar sadece sunucuda, `/etc/pilatesim/` içinde durur. Sohbete ya da mesajlaşma uygulamalarına yapıştırılmaz.
- `apple_signin.p8`: Apple ile giriş anahtarı. Hesap silinince Apple bağlantısını koparmak için gerekli.
- `apns.p8`: iPhone bildirimleri.
- `fcm.json`: Android bildirimleri.

## Günlük işler
| İş | Komut |
|---|---|
| Durum | `systemctl status pilatesim` |
| Kayıtlar | `journalctl -u pilatesim -f` |
| Yeniden başlat | `systemctl restart pilatesim` |
| Elle yedek | `systemctl start pilatesim-backup` |
| Yedekler | `/var/backups/pilatesim/` (14 gün saklanır) |
