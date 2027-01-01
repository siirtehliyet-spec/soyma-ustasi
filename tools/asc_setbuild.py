import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B='https://api.appstoreconnect.apple.com/v1'
def h(): return {'Authorization':'Bearer '+jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID}),'Content-Type':'application/json'}
app=sys.argv[1]
v=requests.get(f'{B}/apps/{app}/appStoreVersions?filter[platform]=IOS&limit=1',headers=h()).json()['data'][0]
b=[x for x in requests.get(f'{B}/builds?filter[app]={app}&sort=-uploadedDate&limit=5',headers=h()).json()['data'] if x['attributes']['processingState']=='VALID'][0]
r=requests.patch(f"{B}/appStoreVersions/{v['id']}/relationships/build",headers=h(),json={'data':{'type':'builds','id':b['id']}})
print('BUILD BAGLANDI',b['attributes']['version'],r.status_code,r.text[:300])
sh=requests.get(f"{B}/appStoreVersions/{v['id']}/appStoreVersionLocalizations",headers=h()).json()['data']
for l in sh:
  for s in requests.get(f"{B}/appStoreVersionLocalizations/{l['id']}/appScreenshotSets",headers=h()).json()['data']:
    n=len(requests.get(f"{B}/appScreenshotSets/{s['id']}/appScreenshots",headers=h()).json()['data'])
    print('EKRAN',l['attributes']['locale'],s['attributes']['screenshotDisplayType'],n)
