#!/bin/sh
# Telefon uygulamasının sayfaları: aynı web, sunucu adresi sabit. Kullanım: sh tools/www.sh https://sunucu/p
set -e
cd "$(dirname "$0")/.."; API=${1:?sunucu adresi gerekli}
rm -rf www; cp -R web www; rm -f www/manifest.webmanifest
A="$API" node -e '
const fs=require("fs");let s=fs.readFileSync("www/index.html","utf8");
const k=/<script>window\.PILATESIM_BASE=[\s\S]*?<\/script>/;if(!k.test(s))throw Error("api satiri yok");
s=s.replace(k,()=>"<script>window.PILATESIM_BASE=\"\";window.PILATESIM_API="+JSON.stringify(process.env.A)+";"+(process.env.JETON?"if(!localStorage.pil_t){localStorage.pil_t=1;localStorage.setItem(\"pilatesim_token\","+JSON.stringify(process.env.JETON)+")}":"")+"</script>").replace(/<link rel="manifest"[^>]*>/,"");
fs.writeFileSync("www/index.html",s)'
echo "www hazır: $API"
