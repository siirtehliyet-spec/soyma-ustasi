# Uygulama İnceleme Bilgileri yoksa oluşturur; iletişim bilgilerini başka bir uygulamanınkinden kopyalar.
import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def h(): return {'Authorization': 'Bearer ' + jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID}), 'Content-Type': 'application/json'}
target, sources = sys.argv[1], sys.argv[2:]
v = requests.get(f'{B}/apps/{target}/appStoreVersions?filter[platform]=IOS&limit=1', headers=h()).json()['data'][0]
print('SURUM', v['attributes']['versionString'], v['attributes']['appStoreState'])
d = requests.get(f"{B}/appStoreVersions/{v['id']}/appStoreReviewDetail", headers=h()).json().get('data')
if d: print('MEVCUT inceleme bilgisi var'); sys.exit(0)
attrs = None
for s in sources:
    vs = requests.get(f'{B}/apps/{s}/appStoreVersions?filter[platform]=IOS&limit=3', headers=h()).json().get('data', [])
    for sv in vs:
        sd = requests.get(f"{B}/appStoreVersions/{sv['id']}/appStoreReviewDetail", headers=h()).json().get('data')
        if sd and sd['attributes'].get('contactEmail'):
            a = sd['attributes']; attrs = {k: a.get(k) for k in ('contactFirstName', 'contactLastName', 'contactPhone', 'contactEmail')}; break
    if attrs: break
attrs = attrs or {}
attrs.update({'demoAccountRequired': False, 'notes': os.environ.get('REVIEW_NOTES') or 'Offline puzzle game. No account or sign-in needed. Tap a car to drive it out; clear all cars to win. Ads: optional rewarded videos and an occasional interstitial between levels (never during a level).'})
r = requests.post(f'{B}/appStoreReviewDetails', headers=h(), json={'data': {'type': 'appStoreReviewDetails', 'attributes': attrs, 'relationships': {'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': v['id']}}}}})
print('OLUSTUR', r.status_code, 'iletisim kopyalandi' if attrs.get('contactEmail') else 'iletisim YOK')
if r.status_code >= 300: print(r.text[:600]); sys.exit(1)
