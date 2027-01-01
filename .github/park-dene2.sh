#!/bin/bash
# 1.1 ve yayindaki 1.0.3 surumlerini ayni sanal telefonda acip yukleme surelerini karsilastirir.
mkdir -p dene; P=com.hozancelepkolu.parkustasi
dene() { # ad, apk
  adb uninstall $P >/dev/null 2>&1; adb install -r "$2"; adb logcat -c
  adb shell monkey -p $P -c android.intent.category.LAUNCHER 1 >/dev/null
  for i in 1 2 3 4 5 6 7 8; do sleep 45; adb exec-out screencap -p > dene/$1_$((i*45)).png; echo "$1 $((i*45)) pid $(adb shell pidof $P) $(adb shell top -b -n1 -m 4 | tail -4 | awk '{print $9,$12}' | tr '\n' ' ')" >> dene/sure.txt; done
  adb logcat -d | grep -iE "chromium|webgl|gralloc|angle|FATAL|ANR|Renderer|lowmemory" | tail -80 > dene/$1_kayit.txt
}
dene yeni "$(find x -name '*release*.apk' | head -1)"
dene eski "$(find eski -name '*.apk' | head -1)"
exit 0
