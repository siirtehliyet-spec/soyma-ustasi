import os, sys, time, json, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def tok(): return jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID})
def get(p): return requests.get(B + p, headers={'Authorization': 'Bearer ' + tok()}).json()
for app in sys.argv[1:]:
    a = get(f'/apps/{app}')['data']['attributes']['name']
    for v in get(f'/apps/{app}/appStoreVersions?filter[platform]=IOS&limit=3&include=build')['data']:
        b = get(f"/appStoreVersions/{v['id']}/build").get('data')
        bn = get(f"/builds/{b['id']}")['data']['attributes']['version'] if b else '-'
        print('DURUM', a, v['attributes']['versionString'], v['attributes']['appStoreState'], 'derleme', bn)
    for bb in get(f'/builds?filter[app]={app}&sort=-uploadedDate&limit=3')['data']:
        print('  BUILDS', bb['attributes']['version'], bb['attributes']['processingState'])
    for s in get(f'/reviewSubmissions?filter[app]={app}&limit=5')['data']:
        print('  GONDERIM', s['attributes']['state'], s['attributes'].get('submittedDate'))
