import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def h(): return {'Authorization': 'Bearer ' + jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID}), 'Content-Type': 'application/json'}
app, f = sys.argv[1], sys.argv[2]
notes = open(f, encoding='utf-8').read().strip()
v = requests.get(f'{B}/apps/{app}/appStoreVersions?filter[platform]=IOS&limit=1', headers=h()).json()['data'][0]
print('SURUM', v['attributes']['versionString'], v['attributes']['appStoreState'])
d = requests.get(f"{B}/appStoreVersions/{v['id']}/appStoreReviewDetail", headers=h()).json().get('data')
if d:
    r = requests.patch(f"{B}/appStoreReviewDetails/{d['id']}", headers=h(), json={'data': {'type': 'appStoreReviewDetails', 'id': d['id'], 'attributes': {'notes': notes}}})
else:
    r = requests.post(f'{B}/appStoreReviewDetails', headers=h(), json={'data': {'type': 'appStoreReviewDetails', 'attributes': {'notes': notes}, 'relationships': {'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': v['id']}}}}})
print('SONUC', r.status_code)
if r.status_code >= 300: print(r.text); sys.exit(1)
print('NOTES', len(r.json()['data']['attributes']['notes'] or ''), 'karakter kaydedildi')
