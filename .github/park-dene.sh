#!/bin/bash
# Uygulamayi acar, ekran goruntuleri ve hata kayitlarini toplar.
mkdir -p dene; P=com.hozancelepkolu.parkustasi
adb install -r "$(find x -name '*release*.apk' | head -1)" > dene/kurulum.txt 2>&1
adb shell dumpsys package $P | grep -E "versionName|versionCode" >> dene/kurulum.txt
adb logcat -c
adb shell monkey -p $P -c android.intent.category.LAUNCHER 1 >/dev/null
for i in 1 2 3 4; do sleep 20; adb exec-out screencap -p > dene/ekran$i.png; done
echo "pid: $(adb shell pidof $P)" >> dene/kurulum.txt
adb logcat -d | grep -E "FATAL|AndroidRuntime|Capacitor/Console|chromium.*(rror|ncaught)|Ads +:" | tail -60 > dene/kayit.txt
exit 0
