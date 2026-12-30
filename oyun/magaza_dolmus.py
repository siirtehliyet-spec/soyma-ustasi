# Dolmus Ustasi magaza taslagi: metin, gorsel, kategori, yas, fiyat, ulkeler, inceleme notu. INCELEMEYE GONDERMEZ. Kisisel bilgi yazdirmaz.
import os,time,glob,hashlib,jwt,requests
K,I,P=os.environ['ASC_KEY_ID'],os.environ['ASC_ISSUER_ID'],os.environ['ASC_KEY_P8'];H='https://api.appstoreconnect.apple.com';ORN='6849690893';BER='6844022881'
def q(m,p,b=None,s=0):
    r=requests.request(m,H+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':I,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P,algorithm='ES256',headers={'kid':K})},json=b);j=r.json() if r.text else {}
    if r.status_code>=300 and not s:print('  !',m,p.split('?')[0][:80],r.status_code,[e.get('detail') for e in j.get('errors',[])][:5])
    return r.status_code,j
APP=(q('GET','/v1/apps?filter[bundleId]=com.hozancelepkolu.dolmusustasi')[1].get('data') or [{}])[0].get('id')
if not APP:raise SystemExit('App Store Connect kaydi yok')
print('uygulama',APP)
yaz=lambda t,i,a:q('PATCH',f'/v1/{t}/{i}',{'data':{'type':t,'id':i,'attributes':a}})[0]
def bag(t,i):return {'data':{'type':t,'id':i}}
U='https://siirtehliyet-spec.github.io/soyma-ustasi-site/dolmus/'
v=q('GET',f'/v1/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=1')[1]['data'][0];V=v['id'];print('surum',v['attributes']['versionString'],v['attributes']['appStoreState'])
print('surum ayari',yaz('appStoreVersions',V,{'copyright':open('berber/store/metadata/copyright.txt').read().strip(),'releaseType':'MANUAL'}),'haklar',yaz('apps',APP,{'contentRightsDeclaration':'USES_THIRD_PARTY_CONTENT'}))
inf=q('GET',f'/v1/apps/{APP}/appInfos')[1]['data'][0]['id']
print('kategori',q('PATCH',f'/v1/appInfos/{inf}',{'data':{'type':'appInfos','id':inf,'relationships':{'primaryCategory':bag('appCategories','GAMES'),'primarySubcategoryOne':bag('appCategories','GAMES_SIMULATION'),'primarySubcategoryTwo':bag('appCategories','GAMES_RACING')}}})[0])
IL={x['attributes']['locale']:x['id'] for x in q('GET',f'/v1/appInfos/{inf}/appInfoLocalizations')[1]['data']};VL={x['attributes']['locale']:x['id'] for x in q('GET',f'/v1/appStoreVersions/{V}/appStoreVersionLocalizations')[1]['data']}
for l in('tr',):
    ok=lambda f:open(f'dolmus/store/metadata/{l}/{f}.txt',encoding='utf8').read().strip()
    a={'name':ok('name'),'subtitle':ok('subtitle'),'privacyPolicyUrl':U+'privacy.html'}
    print(l,'bilgi',yaz('appInfoLocalizations',IL[l],a) if l in IL else q('POST','/v1/appInfoLocalizations',{'data':{'type':'appInfoLocalizations','attributes':dict(a,locale=l),'relationships':{'appInfo':bag('appInfos',inf)}}})[0])
    VL={x['attributes']['locale']:x['id'] for x in q('GET',f'/v1/appStoreVersions/{V}/appStoreVersionLocalizations')[1]['data']}
    a={'description':ok('description'),'keywords':ok('keywords'),'promotionalText':ok('promotional_text'),'supportUrl':U,'marketingUrl':U}
    if l not in VL:VL[l]=q('POST','/v1/appStoreVersionLocalizations',{'data':{'type':'appStoreVersionLocalizations','attributes':dict(a,locale=l),'relationships':{'appStoreVersion':bag('appStoreVersions',V)}}})[1]['data']['id'];print(l,'metin yeni')
    else:print(l,'metin',yaz('appStoreVersionLocalizations',VL[l],a))
    var={s['attributes']['screenshotDisplayType']:s['id'] for s in q('GET',f'/v1/appStoreVersionLocalizations/{VL[l]}/appScreenshotSets')[1]['data']}
    for tip,ek in(('APP_IPHONE_67','iphone69'),('APP_IPAD_PRO_3GEN_129','ipad13')):
        s=var.get(tip) or q('POST','/v1/appScreenshotSets',{'data':{'type':'appScreenshotSets','attributes':{'screenshotDisplayType':tip},'relationships':{'appStoreVersionLocalization':bag('appStoreVersionLocalizations',VL[l])}}})[1]['data']['id']
        fs=sorted(glob.glob(f'dolmus/store/screenshots/{l}/*_{ek}.jpg'));B=[open(f,'rb').read() for f in fs];es=q('GET',f'/v1/appScreenshotSets/{s}/appScreenshots')[1]['data']
        if [x['attributes'].get('sourceFileChecksum') for x in es]!=[hashlib.md5(b).hexdigest() for b in B]:
            for x in es:q('DELETE',f"/v1/appScreenshots/{x['id']}")
            for f,b in zip(fs,B):
                c,j=q('POST','/v1/appScreenshots',{'data':{'type':'appScreenshots','attributes':{'fileName':os.path.basename(f),'fileSize':len(b)},'relationships':{'appScreenshotSet':bag('appScreenshotSets',s)}}})
                if c>=300:continue
                for o in j['data']['attributes']['uploadOperations']:requests.request(o['method'],o['url'],headers={h['name']:h['value'] for h in o['requestHeaders']},data=b[o['offset']:o['offset']+o['length']])
                yaz('appScreenshots',j['data']['id'],{'uploaded':True,'sourceFileChecksum':hashlib.md5(b).hexdigest()})
        for _ in range(15):
            d=[(x['attributes']['assetDeliveryState'] or {}).get('state') for x in q('GET',f'/v1/appScreenshotSets/{s}/appScreenshots')[1]['data']]
            if all(x in('COMPLETE','FAILED') for x in d):break
            time.sleep(8)
        print(l,tip,d)
y=q('GET',f'/v1/appInfos/{inf}/ageRatingDeclaration')[1]['data'];A=y['attributes'];yeni={}
for k,x in A.items():
    if k in('violenceCartoonOrFantasy','horrorOrFearThemes'):yeni[k]='NONE'
    elif k=='advertising':yeni[k]=True
    elif k in('gambling','unrestrictedWebAccess','lootBox','messagingAndChat','userGeneratedContent','parentalControls','ageAssurance','healthOrWellnessTopics','socialMedia','socialMediaAgeRestricted','datingAndRelationships','sharedLocation'):yeni[k]=False
    elif k in('alcoholTobaccoOrDrugUseOrReferences','contests','gamblingSimulated','gunsOrOtherWeapons','medicalOrTreatmentInformation','profanityOrCrudeHumor','sexualContentGraphicAndNudity','sexualContentOrNudity','matureOrSuggestiveThemes','violenceRealistic','violenceRealisticProlongedGraphicOrSadistic'):yeni[k]='NONE'
print('yas',yaz('ageRatingDeclarations',y['id'],yeni),'alanlar',sorted(set(A)-set(yeni)));print('yas derecesi',{k:x for k,x in q('GET',f'/v1/appInfos/{inf}')[1]['data']['attributes'].items() if 'ating' in k or k=='state'})
pp=q('GET',f'/v1/apps/{APP}/appPricePoints?filter[territory]=USA&limit=1')[1]['data'][0];print('ucret noktasi',pp['attributes']['customerPrice'])
if float(pp['attributes']['customerPrice'])==0:print('fiyat',q('POST','/v1/appPriceSchedules',{'data':{'type':'appPriceSchedules','relationships':{'app':bag('apps',APP),'baseTerritory':bag('territories','USA'),'manualPrices':{'data':[{'type':'appPrices','id':'${p}'}]}}},'included':[{'type':'appPrices','id':'${p}','attributes':{'startDate':None},'relationships':{'appPricePoint':bag('appPricePoints',pp['id'])}}]})[0])
T=[];YOK=[];u=f'/v2/appAvailabilities/{ORN}/territoryAvailabilities?include=territory&limit=200'
c,j=q('GET',u)
for x in j.get('data',[]):
    (T if x['attributes'].get('available') else YOK).append(x['relationships']['territory']['data']['id'])
print('ornek ulke',len(T),'kapali',YOK,'CN' if 'CHN' in T else 'Cin yok','TUR' in T)
if T and q('GET',f'/v1/apps/{APP}/appAvailabilityV2',s=1)[0]>=300 or T and not q('GET',f'/v2/appAvailabilities/{APP}/territoryAvailabilities?limit=1',s=1)[1].get('data'):
    print('ulkeler',q('POST','/v2/appAvailabilities',{'data':{'type':'appAvailabilities','attributes':{'availableInNewTerritories':False},'relationships':{'app':bag('apps',APP),'territoryAvailabilities':{'data':[{'type':'territoryAvailabilities','id':'${%s}'%t} for t in T+YOK]}}},'included':[{'type':'territoryAvailabilities','id':'${%s}'%t,'attributes':{'available':t in T},'relationships':{'territory':bag('territories',t)}} for t in T+YOK]})[0])
bv=q('GET',f'/v1/apps/{BER}/appStoreVersions?filter[platform]=IOS&limit=1')[1]['data'][0]['id'];bd=(q('GET',f'/v1/appStoreVersions/{bv}/appStoreReviewDetail')[1].get('data') or {}).get('attributes',{})
R={k:bd.get(k) for k in('contactFirstName','contactLastName','contactPhone','contactEmail')};print('iletisim dolu',all(R.values()));R.update(demoAccountRequired=False,notes=open('oyun/not_dolmus.txt',encoding='utf8').read().strip())
rd=q('GET',f'/v1/appStoreVersions/{V}/appStoreReviewDetail',s=1)[1].get('data');print('not',yaz('appStoreReviewDetails',rd['id'],R) if rd else q('POST','/v1/appStoreReviewDetails',{'data':{'type':'appStoreReviewDetails','attributes':R,'relationships':{'appStoreVersion':bag('appStoreVersions',V)}}})[0])
