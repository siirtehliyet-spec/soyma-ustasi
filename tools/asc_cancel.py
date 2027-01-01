# İncelemedeki iOS gönderimini geri çeker (sürüm silinmez, tekrar gönderilebilir).
import os, sys, time, json, jwt, requests
APP = sys.argv[1]
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def h(): return {'Authorization': 'Bearer ' + jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID}), 'Content-Type': 'application/json'}
subs = requests.get(f'{B}/reviewSubmissions?filter[app]={APP}&filter[platform]=IOS&limit=20', headers=h()).json()['data']
n = 0
for s in subs:
    if s['attributes']['state'] in ('WAITING_FOR_REVIEW', 'IN_REVIEW', 'UNRESOLVED_ISSUES', 'READY_FOR_REVIEW'):
        r = requests.patch(f"{B}/reviewSubmissions/{s['id']}", headers=h(), json={'data': {'type': 'reviewSubmissions', 'id': s['id'], 'attributes': {'canceled': True}}})
        print('Geri çekildi', s['id'], s['attributes']['state'], r.status_code); n += 1
for _ in range(20):
    v = requests.get(f'{B}/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=3', headers=h()).json()['data']
    st = [(x['attributes']['versionString'], x['attributes']['appStoreState']) for x in v]; print('Durum', st)
    if not any(s in ('WAITING_FOR_REVIEW', 'IN_REVIEW') for _, s in st): break
    time.sleep(15)
print('Tamam', n)
