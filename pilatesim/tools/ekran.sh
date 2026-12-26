#!/bin/bash
# Telefon -> saat aktarımı denemesi
P=ios/App/dd/Build/Products/Debug-iphonesimulator/App.app; W=$P/Watch/PilatesimSaat.app; B=com.hozancelepkolu.pilatesim; O=cikti; H=$P/public/index.html
id() { grep -oE "[0-9A-F]{8}-[0-9A-F-]{27}" | tail -1; }
L=$(xcrun simctl list devices available); T=$(echo "$L" | grep -E "iPhone 17 Pro Max" | id); S=$(echo "$L" | grep -E "Series 11 .46mm" | id)
cek() { xcrun simctl io $1 screenshot $O/$2.png >/dev/null 2>&1; date +"%T $2"; }
for e in $(xcrun simctl list pairs | grep -E '^[0-9A-F-]{36}' | cut -d' ' -f1); do xcrun simctl unpair $e; done; xcrun simctl pair $S $T
xcrun simctl boot $T; xcrun simctl boot $S; xcrun simctl bootstatus $T -b | tail -1; xcrun simctl bootstatus $S -b | tail -1; sleep 90
python3 tools/oturum.py $H /tmp/uye.txt cust; xcrun simctl install $S $W; xcrun simctl install $T $P; xcrun simctl launch $T $B; sleep 60; xcrun simctl launch $S $B.watchkitapp -izinsiz; sleep 60; cek $S s_canli_uye; cek $T t_uye
xcrun simctl terminate $T $B; python3 tools/oturum.py $H /tmp/studyo.txt studio; xcrun simctl install $T $P; xcrun simctl launch $T $B; sleep 90; cek $S s_canli_hoca
xcrun simctl list pairs | head -12; xcrun simctl spawn $T log show --last 8m --predicate 'eventMessage CONTAINS "Pilatesim saat"' 2>/dev/null | tail -12
