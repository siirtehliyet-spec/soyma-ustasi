# Uygulamanın düzenlenebilir sürümüne en yeni VALID derlemeyi bağlar (incelemeye göndermez).
import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def tok(): return jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID})
H = lambda: {'Authorization': 'Bearer ' + tok(), 'Content-Type': 'application/json'}
app = sys.argv[1]
v = [x for x in requests.get(B + f'/apps/{app}/appStoreVersions?filter[platform]=IOS&limit=5', headers=H()).json()['data'] if x['attributes']['appStoreState'] in ('PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED')][0]
b = [x for x in requests.get(B + f'/builds?filter[app]={app}&sort=-uploadedDate&limit=5', headers=H()).json()['data'] if x['attributes']['processingState'] == 'VALID'][0]
r = requests.patch(B + f"/appStoreVersions/{v['id']}/relationships/build", headers=H(), json={'data': {'type': 'builds', 'id': b['id']}})
print('BAGLANDI' if r.status_code in (200, 204) else 'HATA', r.status_code, 'surum', v['attributes']['versionString'], 'derleme', b['attributes']['version'], r.text[:300])
