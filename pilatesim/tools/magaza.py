# Pilatesim App Store sayfası: metin, görsel, fiyat, ülke, yaş, inceleme bilgisi, derleme. İncelemeye göndermez, kişisel bilgi yazdırmaz.
import os,time,glob,hashlib,jwt,requests
KID,ISS,P8=os.environ['ASC_KEY_ID'],os.environ['ASC_ISSUER_ID'],os.environ['ASC_KEY_P8'];H='https://api.appstoreconnect.apple.com';K='pilatesim/magaza/'
def q(m,p,b=None,sessiz=0):
    r=requests.request(m,H+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID}),'Content-Type':'application/json'},json=b);j=r.json() if r.text else {}
    if r.status_code>=300:print('  !',m,p.split('?')[0][:70],r.status_code,'' if sessiz else [e.get('detail') for e in j.get('errors',[])][:4])
    return r.status_code,j
def yaz(t,i,a,s=0):return q('PATCH',f'/v1/{t}/{i}',{'data':{'type':t,'id':i,'attributes':a}},s)[0]
APP=q('GET','/v1/apps?filter[bundleId]=com.hozancelepkolu.pilatesim')[1]['data'][0]['id'];print('UYGULAMA',APP)
v=q('GET',f'/v1/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=1')[1]['data'][0];V=v['id'];print('surum',v['attributes']['versionString'],v['attributes']['appStoreState'])
print('icerik haklari',yaz('apps',APP,{'contentRightsDeclaration':'DOES_NOT_USE_THIRD_PARTY_CONTENT'}));print('elle yayin',yaz('appStoreVersions',V,{'releaseType':'MANUAL','copyright':'2026 Mahsun Hozan Çelepkolu'}))
S='https://siirtehliyet-spec.github.io/soyma-ustasi-site/pilatesim/'
A={'description':open(K+'aciklama.txt').read().strip(),'keywords':'reformer,stüdyo,ders,mat pilates,üye takip,kasa,salon,rezervasyon,paket,eğitmen','promotionalText':'Dersini ayırt, kalan hakkını gör. Stüdyonun programı, üyeleri ve kasası tek uygulamada.','supportUrl':S,'marketingUrl':S}
L=q('GET',f'/v1/appStoreVersions/{V}/appStoreVersionLocalizations')[1]['data'];l=[x for x in L if x['attributes']['locale']=='tr'][0]['id'];print('metin',yaz('appStoreVersionLocalizations',l,A))
inf=q('GET',f'/v1/apps/{APP}/appInfos')[1]['data'][0]['id']
for x in q('GET',f'/v1/appInfos/{inf}/appInfoLocalizations')[1]['data']:print('ad',x['attributes']['locale'],x['attributes']['name'],yaz('appInfoLocalizations',x['id'],{'subtitle':'Ders ayırt, stüdyonu yönet','privacyPolicyUrl':S+'gizlilik.html'}))
print('kategori',q('PATCH',f'/v1/appInfos/{inf}',{'data':{'type':'appInfos','id':inf,'relationships':{'primaryCategory':{'data':{'type':'appCategories','id':'HEALTH_AND_FITNESS'}},'secondaryCategory':{'data':{'type':'appCategories','id':'BUSINESS'}}}}})[0])
d=q('GET',f'/v1/appInfos/{inf}/ageRatingDeclaration')[1]['data'];at=d['attributes']
BO='socialMedia advertising gambling healthOrWellnessTopics lootBox messagingAndChat parentalControls ageAssurance unrestrictedWebAccess userGeneratedContent'.split();EN='alcoholTobaccoOrDrugUseOrReferences contests gamblingSimulated gunsOrOtherWeapons horrorOrFearThemes matureOrSuggestiveThemes medicalOrTreatmentInformation profanityOrCrudeHumor sexualContentGraphicAndNudity sexualContentOrNudity violenceCartoonOrFantasy violenceRealistic violenceRealisticProlongedGraphicOrSadistic'.split()
nw={k:'NONE' for k in at if k in EN};nw.update({k:k in('advertising','healthOrWellnessTopics') for k in at if k in BO});print('yas',yaz('ageRatingDeclarations',d['id'],nw))
fr=[x for x in q('GET',f'/v1/apps/{APP}/appPricePoints?filter[territory]=TUR&limit=5')[1].get('data',[]) if float(x['attributes']['customerPrice'])==0]
if fr:print('ucretsiz',q('POST','/v1/appPriceSchedules',{'data':{'type':'appPriceSchedules','relationships':{'app':{'data':{'type':'apps','id':APP}},'baseTerritory':{'data':{'type':'territories','id':'TUR'}},'manualPrices':{'data':[{'type':'appPrices','id':'${p}'}]}}},'included':[{'type':'appPrices','id':'${p}','attributes':{'startDate':None},'relationships':{'appPricePoint':{'data':{'type':'appPricePoints','id':fr[0]['id']}}}}]})[0])
if q('GET',f'/v1/apps/{APP}/appAvailabilityV2',None,1)[0]>=300:
    T=[t['id'] for t in q('GET','/v1/territories?limit=200')[1]['data']];print('ulke yalniz TUR',q('POST','/v2/appAvailabilities',{'data':{'type':'appAvailabilities','attributes':{'availableInNewTerritories':False},'relationships':{'app':{'data':{'type':'apps','id':APP}},'territoryAvailabilities':{'data':[{'type':'territoryAvailabilities','id':'${'+t+'}'} for t in T]}}},'included':[{'type':'territoryAvailabilities','id':'${'+t+'}','attributes':{'available':t=='TUR'},'relationships':{'territory':{'data':{'type':'territories','id':t}}}} for t in T]})[0])
var={s['attributes']['screenshotDisplayType']:s['id'] for s in q('GET',f'/v1/appStoreVersionLocalizations/{l}/appScreenshotSets')[1]['data']}
for tip,kl in[('APP_IPHONE_67','iphone'),('APP_IPAD_PRO_3GEN_129','ipad'),('APP_WATCH_ULTRA','saat')]:
    s=var.get(tip) or q('POST','/v1/appScreenshotSets',{'data':{'type':'appScreenshotSets','attributes':{'screenshotDisplayType':tip},'relationships':{'appStoreVersionLocalization':{'data':{'type':'appStoreVersionLocalizations','id':l}}}}})[1]['data']['id']
    if q('GET',f'/v1/appScreenshotSets/{s}/appScreenshots')[1]['data']:print(tip,'zaten var');continue
    for f in sorted(glob.glob(f'{K}{kl}/*.png')):
        b=open(f,'rb').read();c,j=q('POST','/v1/appScreenshots',{'data':{'type':'appScreenshots','attributes':{'fileName':os.path.basename(f),'fileSize':len(b)},'relationships':{'appScreenshotSet':{'data':{'type':'appScreenshotSets','id':s}}}}})
        if c>=300:continue
        for o in j['data']['attributes']['uploadOperations']:requests.request(o['method'],o['url'],headers={h['name']:h['value'] for h in o['requestHeaders']},data=b[o['offset']:o['offset']+o['length']])
        yaz('appScreenshots',j['data']['id'],{'uploaded':True,'sourceFileChecksum':hashlib.md5(b).hexdigest()})
    time.sleep(12);print(tip,[(x['attributes']['assetDeliveryState']['state'],[e.get('description') for e in x['attributes']['assetDeliveryState'].get('errors') or []]) for x in q('GET',f'/v1/appScreenshotSets/{s}/appScreenshots')[1]['data']])
R=dict(demoAccountRequired=True,demoAccountName='ornek-studyo@pilatesim.test',demoAccountPassword='No password: the 6-digit code is shown in the app',notes=open(K+'inceleme.txt').read().strip())
rd=q('GET',f'/v1/appStoreVersions/{V}/appStoreReviewDetail',None,1)[1].get('data');c=yaz('appStoreReviewDetails',rd['id'],R,1) if rd else q('POST','/v1/appStoreReviewDetails',{'data':{'type':'appStoreReviewDetails','attributes':R,'relationships':{'appStoreVersion':{'data':{'type':'appStoreVersions','id':V}}}}},1)[0];print('inceleme notu',c,'(iletisim bilgisi elle girilecek)')
for _ in range(30):
    bl=q('GET',f'/v1/builds?filter[app]={APP}&sort=-uploadedDate&limit=1')[1]['data']
    if bl and bl[0]['attributes']['processingState']!='PROCESSING':break
    time.sleep(20)
if bl:print('derleme',bl[0]['attributes']['version'],bl[0]['attributes']['processingState'],'baglandi',q('PATCH',f'/v1/appStoreVersions/{V}/relationships/build',{'data':{'type':'builds','id':bl[0]['id']}})[0])
