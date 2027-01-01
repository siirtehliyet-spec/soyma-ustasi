#!/bin/sh
# Prototip sayfasından sunucu sürümünü üretir (aynı kod, sadece sunucuya bağlanır)
set -e
cd "$(dirname "$0")"
SRC=${1:-../pilates-platform/index.html}
sed -e 's#<head>#<head>\n<script>window.PILATESIM_API="";</script>\n<link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="\#F7F5FB"><link rel="apple-touch-icon" href="/icon-512.png"><meta name="apple-mobile-web-app-capable" content="yes">#' "$SRC" | sed -e 's#<title>.*</title>#<title>Pilatesim</title>#' -e 's#width=device-width,initial-scale=1"#width=device-width,initial-scale=1,viewport-fit=cover"#' > web/index.html
echo "web/index.html hazır"
