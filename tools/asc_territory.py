# Verilen ülkeyi (ör. CHN) uygulamaların satış ülkelerinden çıkarır.
import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
H = 'https://api.appstoreconnect.apple.com'
def h(): return {'Authorization': 'Bearer ' + jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID}), 'Content-Type': 'application/json'}
terr, apps = sys.argv[1], sys.argv[2:]
fail = 0
for app in apps:
    name = requests.get(f'{H}/v1/apps/{app}', headers=h()).json()['data']['attributes']['name']
    av = requests.get(f'{H}/v1/apps/{app}/appAvailabilityV2', headers=h()).json()
    if 'data' not in av: print('HATA', name, av); fail = 1; continue
    url = f"{H}/v2/appAvailabilities/{av['data']['id']}/territoryAvailabilities?limit=200&include=territory"
    ta = None
    while url and not ta:
        j = requests.get(url, headers=h()).json()
        for t in j.get('data', []):
            if (t.get('relationships',{}).get('territory',{}).get('data') or {}).get('id') == terr: ta = t; break
        url = j.get('links', {}).get('next')
    if not ta: print(name, terr, 'listede yok'); continue
    print('ATTR', name, ta['attributes'])
    if ta['attributes'].get('available') is False: print(name, terr, 'zaten kapalı'); continue
    r = requests.patch(f"{H}/v1/territoryAvailabilities/{ta['id']}", headers=h(), json={'data': {'type': 'territoryAvailabilities', 'id': ta['id'], 'attributes': {'available': False}}})
    print(name, terr, 'KAPATILDI' if r.status_code < 300 else f'HATA {r.status_code} {r.text[:400]}')
    if r.status_code >= 300: fail = 1
sys.exit(fail)
