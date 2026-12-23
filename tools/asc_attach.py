# App Review Information'a ek dosya (video) yükler.
import os, sys, time, hashlib, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def h(): return {'Authorization': 'Bearer ' + jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID}), 'Content-Type': 'application/json'}
app, f = sys.argv[1], sys.argv[2]
data = open(f, 'rb').read(); name = os.path.basename(f)
v = requests.get(f'{B}/apps/{app}/appStoreVersions?filter[platform]=IOS&limit=1', headers=h()).json()['data'][0]
print('SURUM', v['attributes']['versionString'], v['attributes']['appStoreState'])
d = requests.get(f"{B}/appStoreVersions/{v['id']}/appStoreReviewDetail", headers=h()).json().get('data')
if not d:
    r = requests.post(f'{B}/appStoreReviewDetails', headers=h(), json={'data': {'type': 'appStoreReviewDetails', 'attributes': {}, 'relationships': {'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': v['id']}}}}})
    print('DETAIL', r.status_code); d = r.json()['data']
if '--replace' in sys.argv:
    for o in requests.get(f"{B}/appStoreReviewDetails/{d['id']}/appStoreReviewAttachments", headers=h()).json().get('data', []):
        print('ESKI EK', o['attributes'].get('fileName'), requests.delete(f"{B}/appStoreReviewAttachments/{o['id']}", headers=h()).status_code)
r = requests.post(f'{B}/appStoreReviewAttachments', headers=h(), json={'data': {'type': 'appStoreReviewAttachments', 'attributes': {'fileName': name, 'fileSize': len(data)}, 'relationships': {'appStoreReviewDetail': {'data': {'type': 'appStoreReviewDetails', 'id': d['id']}}}}})
print('RESERVE', r.status_code)
if r.status_code >= 300: print(r.text[:800]); sys.exit(1)
a = r.json()['data']
for op in a['attributes']['uploadOperations']:
    hd = {x['name']: x['value'] for x in op.get('requestHeaders', [])}
    u = requests.request(op['method'], op['url'], headers=hd, data=data[op['offset']:op['offset'] + op['length']])
    print('PART', op['offset'], u.status_code)
    if u.status_code >= 300: print(u.text[:400]); sys.exit(1)
r = requests.patch(f"{B}/appStoreReviewAttachments/{a['id']}", headers=h(), json={'data': {'type': 'appStoreReviewAttachments', 'id': a['id'], 'attributes': {'uploaded': True, 'sourceFileChecksum': hashlib.md5(data).hexdigest()}}})
print('COMMIT', r.status_code, r.text[:300] if r.status_code >= 300 else r.json()['data']['attributes'].get('assetDeliveryState'))
sys.exit(0 if r.status_code < 300 else 1)
