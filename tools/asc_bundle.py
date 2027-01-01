# Bundle ID'yi (uygulama kimliği) App Store Connect API ile kaydeder; varsa dokunmaz.
import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def tok(): return jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID})
H = lambda: {'Authorization': 'Bearer ' + tok(), 'Content-Type': 'application/json'}
ident, name = sys.argv[1], sys.argv[2]
r = requests.get(B + '/bundleIds', params={'filter[identifier]': ident}, headers=H()).json()
if any(d['attributes']['identifier'] == ident for d in r.get('data', [])):
    print('ZATEN VAR', ident)
else:
    r = requests.post(B + '/bundleIds', headers=H(), json={'data': {'type': 'bundleIds', 'attributes': {'identifier': ident, 'name': name, 'platform': 'IOS'}}})
    print('OLUSTURULDU' if r.status_code == 201 else 'HATA', r.status_code, r.text[:300])
