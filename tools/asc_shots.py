import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def tok(): return jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID})
def get(p): return requests.get(B + p, headers={'Authorization': 'Bearer ' + tok()}).json()
for a in get('/apps?limit=50')['data']:
    at=a['attributes'];print('APP',a['id'],at['name'],at['bundleId'],'primary=',at.get('primaryLocale'))
    for v in get(f"/apps/{a['id']}/appStoreVersions?filter[platform]=IOS&limit=2")['data']:
        print('  VER',v['attributes']['versionString'],v['attributes']['appStoreState'])
        for l in get(f"/appStoreVersions/{v['id']}/appStoreVersionLocalizations?limit=50")['data']:
            sets=get(f"/appStoreVersionLocalizations/{l['id']}/appScreenshotSets?limit=50&include=appScreenshots")
            info=[]
            for s in sets.get('data',[]):
                n=len(s.get('relationships',{}).get('appScreenshots',{}).get('data',[]))
                info.append(f"{s['attributes']['screenshotDisplayType']}:{n}")
            print('    LOC',l['attributes']['locale'],' '.join(info) or 'NO SCREENSHOTS')
    for ai in get(f"/apps/{a['id']}/appInfos?limit=2")['data']:
        locs=[x['attributes']['locale']+'='+(x['attributes'].get('name') or '') for x in get(f"/appInfos/{ai['id']}/appInfoLocalizations?limit=50")['data']]
        print('  INFO',ai['attributes'].get('state') or ai['attributes'].get('appStoreState'),locs)
