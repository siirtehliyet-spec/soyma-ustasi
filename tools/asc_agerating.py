import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def h(): return {'Authorization': 'Bearer ' + jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID}), 'Content-Type': 'application/json'}
# Yaş derecelendirmesinde "Reklam (Advertising)" = Evet yapar
for app in sys.argv[1:]:
    infos = requests.get(f'{B}/apps/{app}/appInfos', headers=h()).json()['data']
    for inf in infos:
        st = inf['attributes'].get('appStoreState') or inf['attributes'].get('state')
        r = requests.get(f"{B}/appInfos/{inf['id']}/ageRatingDeclaration", headers=h()).json()
        d = r.get('data')
        if not d: print(app, inf['id'], st, 'beyan yok', r); continue
        a = d['attributes']; keys = [k for k in a if 'advertis' in k.lower()]
        print(app, 'appInfo', inf['id'], st, '| reklam alanlari:', {k: a[k] for k in keys})
        if not keys: print('  tum alanlar:', a); continue
        if all(a[k] is True for k in keys): print('  zaten EVET'); continue
        p = requests.patch(f"{B}/ageRatingDeclarations/{d['id']}", headers=h(), json={'data': {'type': 'ageRatingDeclarations', 'id': d['id'], 'attributes': {k: True for k in keys}}})
        print('  PATCH', p.status_code, '' if p.ok else p.text[:600])
        if p.ok: print('  yeni:', {k: p.json()['data']['attributes'][k] for k in keys})
