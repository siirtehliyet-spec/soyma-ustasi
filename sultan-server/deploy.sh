#!/bin/bash
# GitHub'daki sultan-server klasörü değişince sunucuyu günceller (timer ile her 2 dk)
set -e
cd /opt/sultan/repo
git fetch -q --depth 1 origin main
if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ] || [ ! -f /opt/sultan/app/server.js ]; then
  git reset -q --hard origin/main
  rsync -a --delete --exclude data sultan-server/ /opt/sultan/app/
  chown -R sultan:sultan /opt/sultan/app
  systemctl restart sultan
  echo "guncellendi $(git rev-parse --short HEAD)"
fi
