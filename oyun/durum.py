# Iki oyunun App Store durumu + dosya sifreleme icin acik anahtar (acik anahtar gizli degildir). Kisisel bilgi yazdirmaz.
import os,time,jwt,requests
from cryptography.hazmat.primitives import serialization as S
P8=os.environ['ASC_KEY_P8'];k=S.load_pem_private_key(P8.encode(),None)
print('ACIK',k.public_key().public_bytes(S.Encoding.DER,S.PublicFormat.SubjectPublicKeyInfo).hex())
def g(p):return requests.get('https://api.appstoreconnect.apple.com'+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':os.environ['ASC_ISSUER_ID'],'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':os.environ['ASC_KEY_ID']})}).json()
for a in('6844022881','6842365246'):
    d=g(f'/v1/apps/{a}')['data']['attributes'];print('==',d['name'],d['bundleId'],d.get('contentRightsDeclaration'))
    for v in g(f'/v1/apps/{a}/appStoreVersions?filter[platform]=IOS&limit=3')['data']:print('SURUM',v['attributes']['versionString'],v['attributes']['appStoreState'],v['attributes']['releaseType'])
    v=g(f'/v1/apps/{a}/appStoreVersions?filter[platform]=IOS&limit=1')['data'][0]
    for l in g(f"/v1/appStoreVersions/{v['id']}/appStoreVersionLocalizations")['data']:
        t=l['attributes'];print('DIL',t['locale'],'|',t['keywords'],'|',t['promotionalText'],'|',t['whatsNew']);print(t['description'])
        for s in g(f"/v1/appStoreVersionLocalizations/{l['id']}/appScreenshotSets")['data']:print('EKRAN',s['attributes']['screenshotDisplayType'],len(g(f"/v1/appScreenshotSets/{s['id']}/appScreenshots")['data']))
    for b in g(f'/v1/builds?filter[app]={a}&sort=-uploadedDate&limit=3')['data']:print('DERLEME',b['attributes']['version'],b['attributes']['processingState'])
    for s in g(f'/v1/reviewSubmissions?filter[app]={a}&limit=4')['data']:print('GONDERIM',s['attributes']['state'],s['attributes'].get('submittedDate'))
    i=g(f'/v1/apps/{a}/appInfos')['data'][0]['id'];y=g(f'/v1/appInfos/{i}/ageRatingDeclaration')['data']['attributes'];print('YAS',{k:v for k,v in y.items() if v not in(None,'NONE',False)})
