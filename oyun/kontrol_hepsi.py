# Butun uygulamalar: SADECE OKUR. Kisisel bilgi, indirme ve gelir yazdirmaz.
import os,time,jwt,requests
K,I,P=os.environ['ASC_KEY_ID'],os.environ['ASC_ISSUER_ID'],os.environ['ASC_KEY_P8'];H='https://api.appstoreconnect.apple.com'
def q(p):
    r=requests.get(H+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':I,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P,algorithm='ES256',headers={'kid':K})})
    return r.json() if r.status_code<300 else {}
for a in q('/v1/apps?limit=100').get('data',[]):
    A=a['id'];print('\n##',a['attributes']['name'],A,'haklar',a['attributes'].get('contentRightsDeclaration'))
    for v in q(f'/v1/apps/{A}/appStoreVersions?limit=3').get('data',[]):
        x=v['attributes'];b=q(f"/v1/appStoreVersions/{v['id']}/build").get('data') or {}
        print(' surum',x['platform'],x['versionString'],x['appStoreState'],'yayin',x['releaseType'],'olusturma',x['createdDate'][:10],'derleme',(b.get('attributes') or {}).get('version'))
        if x['appStoreState'] not in('READY_FOR_SALE','REPLACED_WITH_NEW_VERSION'):
            for l in q(f"/v1/appStoreVersions/{v['id']}/appStoreVersionLocalizations").get('data',[]):
                s=l['attributes'];e=[k for k in('description','keywords','supportUrl') if not s.get(k)];n=[(z['attributes']['screenshotDisplayType'].replace('APP_',''),len(q(f"/v1/appScreenshotSets/{z['id']}/appScreenshots").get('data',[]))) for z in q(f"/v1/appStoreVersionLocalizations/{l['id']}/appScreenshotSets").get('data',[])]
                print('   ',s['locale'],'eksik',e,'gorsel',n)
    for s in q(f'/v1/reviewSubmissions?filter[app]={A}&limit=6').get('data',[]):
        t=s['attributes'];print(' gonderim',t.get('platform'),t['state'],str(t.get('submittedDate'))[:16],[i['attributes']['state'] for i in q(f"/v1/reviewSubmissions/{s['id']}/items?limit=20").get('data',[])])
    for b in q(f'/v1/builds?filter[app]={A}&limit=2&sort=-uploadedDate').get('data',[]):print(' son derleme',b['attributes']['version'],b['attributes']['processingState'],b['attributes']['uploadedDate'][:10],'suresi doldu',b['attributes']['expired'])
    r=q(f'/v1/apps/{A}/customerReviews?limit=50&sort=-createdDate').get('data',[]);print(' yazili yorum',len(r),{k:sum(z['attributes']['rating']==k for z in r) for k in(5,4,3,2,1)})
    for z in r[:12]:
        if z['attributes']['rating']<=3:print('  *',z['attributes']['rating'],z['attributes']['territory'],z['attributes']['createdDate'][:10],'|',z['attributes']['title'],'|',z['attributes']['body'].replace('\n',' ')[:300],'| cevap',bool(q(f"/v1/customerReviews/{z['id']}/response").get('data')))
    u=q(f'/v2/appAvailabilities/{A}/territoryAvailabilities?limit=200').get('data',[]);print(' acik ulke',sum(bool(z['attributes'].get('available')) for z in u),'durum',sorted({c for z in u for c in (z['attributes'].get('contentStatuses') or [])})[:12])
    for z in q(f'/v1/apps/{A}/inAppPurchasesV2?limit=50').get('data',[]):print(' satin alma',z['attributes']['name'],z['attributes']['state'])
