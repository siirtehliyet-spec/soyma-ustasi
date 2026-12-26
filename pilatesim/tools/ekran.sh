#!/bin/bash
# iPhone, iPad ve Apple Watch simülatörlerinde ekran görüntüsü
P=ios/App/dd/Build/Products/Debug-iphonesimulator/App.app; W=$P/Watch/PilatesimSaat.app; B=com.hozancelepkolu.pilatesim; O=cikti; H=$P/public/index.html
id() { grep -oE "[0-9A-F]{8}-[0-9A-F-]{27}" | tail -1; }
L=$(xcrun simctl list devices available); echo "$L" > $O/cihaz.txt
T=$(echo "$L" | grep -E "iPhone 1[678] Pro Max|iPhone 1[678] Pro" | id); S=$(echo "$L" | grep -E "Series 11 .46mm" | id); I=$(echo "$L" | grep -E "iPad (Pro|Air)" | id)
echo "T=$T S=$S I=$I"; cek() { xcrun simctl io $1 screenshot $O/$2.png >/dev/null 2>&1; }
ac() { xcrun simctl boot $1 2>/dev/null; xcrun simctl bootstatus $1 -b | tail -1; }
kur() { python3 tools/oturum.py $H "$@"; xcrun simctl terminate $D $B 2>/dev/null; xcrun simctl install $D $P; xcrun simctl launch $D $B; }
saat() { xcrun simctl terminate $K $B.watchkitapp 2>/dev/null; xcrun simctl launch $K $B.watchkitapp "$@"; }
for e in $(xcrun simctl list pairs | grep -E '^[0-9A-F-]{36}' | cut -d' ' -f1); do xcrun simctl unpair $e; done; xcrun simctl pair $S $T; ac $T; ac $S; sleep 15; D=$T; K=$S
kur; sleep 15; cek $T t_giris; xcrun simctl install $S $W
kur /tmp/uye.txt cust; sleep 25; cek $T t_uye; saat; sleep 14; cek $S s_canli_uye
kur /tmp/studyo.txt studio; sleep 25; cek $T t_studyo; sleep 4; cek $S s_canli_hoca
for i in 0 1 2; do saat -demo -sayfa $i; sleep 7; cek $S s_uye$i; done; saat -demo -hoca; sleep 7; cek $S s_hoca
xcrun simctl shutdown $S; xcrun simctl shutdown $T
K=$(echo "$L" | grep -E "SE 3 .40mm" | id); ac $K; sleep 10; xcrun simctl install $K $W; for i in 0 1 2; do saat -demo -sayfa $i; sleep 8; cek $K k_uye$i; done; xcrun simctl shutdown $K
D=$I; ac $I; sleep 10; kur /tmp/studyo.txt studio; sleep 16; cek $I i_studyo; ls $O
