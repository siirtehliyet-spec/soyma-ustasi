# SADECE OKUR: pazarlama/destek adresi, AB durumu, bos gonderimler
import os,time,jwt,requests
K,I,P=os.environ['ASC_KEY_ID'],os.environ['ASC_ISSUER_ID'],os.environ['ASC_KEY_P8'];H='https://api.appstoreconnect.apple.com'
def q(p):
    r=requests.get(H+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':I,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P,algorithm='ES256',headers={'kid':K})})
    return r.json() if r.status_code<300 else {}
for a in q('/v1/apps?limit=100').get('data',[]):
    A=a['id'];v=q(f'/v1/apps/{A}/appStoreVersions?limit=1').get('data',[])[0];print('##',a['attributes']['name'],v['attributes']['versionString'],v['attributes']['appStoreState'],'ana dil',a['attributes']['primaryLocale'])
    for l in q(f"/v1/appStoreVersions/{v['id']}/appStoreVersionLocalizations").get('data',[])[:3]:print('  ',l['attributes']['locale'],'pazarlama',l['attributes'].get('marketingUrl'),'destek',l['attributes'].get('supportUrl'))
    t={}
    for z in q(f'/v2/appAvailabilities/{A}/territoryAvailabilities?limit=200&include=territory').get('data',[]):
        for c in z['attributes'].get('contentStatuses') or []:t.setdefault(c,[]).append(z['relationships']['territory']['data']['id'])
    print('   ulke',{c:(len(x) if len(x)>32 else ' '.join(x)) for c,x in t.items()})
