#!/bin/bash
# iPhone, sonra eşli Apple Watch: ekran görüntüsü (yavaş makinede uzun bekler)
P=ios/App/dd/Build/Products/Debug-iphonesimulator/App.app; W=$P/Watch/PilatesimSaat.app; B=com.hozancelepkolu.pilatesim; O=cikti; H=$P/public/index.html
id() { grep -oE "[0-9A-F]{8}-[0-9A-F-]{27}" | tail -1; }
L=$(xcrun simctl list devices available); T=$(echo "$L" | grep -E "iPhone 17 Pro Max" | id); S=$(echo "$L" | grep -E "Series 11 .46mm" | id)
cek() { xcrun simctl io $1 screenshot $O/$2.png >/dev/null 2>&1; date +"%T $2"; }
kur() { python3 tools/oturum.py $H "$@"; xcrun simctl terminate $T $B 2>/dev/null; xcrun simctl install $T $P; xcrun simctl launch $T $B; }
for e in $(xcrun simctl list pairs | grep -E '^[0-9A-F-]{36}' | cut -d' ' -f1); do xcrun simctl unpair $e; done; xcrun simctl pair $S $T
xcrun simctl boot $T; xcrun simctl bootstatus $T -b | tail -1; sleep 60
kur /tmp/studyo.txt studio; sleep 45; cek $T t_studyo; sleep 40; cek $T t_studyo2
kur; sleep 45; cek $T t_giris; kur /tmp/uye.txt cust; sleep 45; cek $T t_uye
xcrun simctl boot $S; xcrun simctl bootstatus $S -b | tail -1; sleep 40; xcrun simctl install $S $W; xcrun simctl launch $S $B.watchkitapp -izinsiz; sleep 30
xcrun simctl terminate $T $B; xcrun simctl launch $T $B; sleep 60; cek $S s_canli_uye; kur /tmp/studyo.txt studio; sleep 60; cek $S s_canli_hoca; cek $T t_studyo3
