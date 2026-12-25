# Taslaktan cikar -> metni guncelle -> her seyi denetle -> incelemeye gonder
import os,sys,time,json,jwt,requests
KID,ISS,P8=os.environ['ASC_KEY_ID'],os.environ['ASC_ISSUER_ID'],os.environ['ASC_KEY_P8']
APP='6852026097';BEKLENEN=sys.argv[1];B='https://api.appstoreconnect.apple.com'
def q(m,p,b=None):
    r=requests.request(m,B+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID}),'Content-Type':'application/json'},json=b)
    if r.status_code>=300:print('  !',m,p[:110],r.status_code,r.text[:1500])
    return r.status_code,(r.json() if r.text else {})
def ver():return q('GET',f'/v1/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=1')[1]['data'][0]
v=ver();print('surum',v['attributes']['versionString'],v['attributes']['appStoreState'],v['attributes']['releaseType'])
if v['attributes']['appStoreState'] in('WAITING_FOR_REVIEW','IN_REVIEW'):print('ZATEN GONDERILMIS');sys.exit(0)
for s in q('GET',f'/v1/reviewSubmissions?filter[app]={APP}&filter[platform]=IOS&limit=10')[1]['data']:
    print('taslak',s['id'],s['attributes']['state'])
    if s['attributes']['state']=='READY_FOR_REVIEW':
        for i in q('GET',f"/v1/reviewSubmissions/{s['id']}/items")[1]['data']:print('cikarildi',q('DELETE',f"/v1/reviewSubmissionItems/{i['id']}")[0])
for _ in range(20):
    v=ver();
    if v['attributes']['appStoreState'] in('PREPARE_FOR_SUBMISSION','DEVELOPER_REJECTED'):break
    time.sleep(6)
print('durum',v['attributes']['appStoreState']);kotu=[]
for l in q('GET',f"/v1/appStoreVersions/{v['id']}/appStoreVersionLocalizations")[1]['data']:
    L=l['attributes']['locale'];d='ottoman/store/metadata/'+L;g=lambda f:open(f'{d}/{f}.txt').read().strip()
    print(L,'metin',q('PATCH',f"/v1/appStoreVersionLocalizations/{l['id']}",{'data':{'type':'appStoreVersionLocalizations','id':l['id'],'attributes':{'description':g('description'),'keywords':g('keywords'),'promotionalText':g('promotional_text')}}})[0])
    a=q('GET',f"/v1/appStoreVersionLocalizations/{l['id']}")[1]['data']['attributes']
    if 'x10' not in a['description'] or 'whole board' in a['description']:kotu.append(L+' aciklama')
    if not a['supportUrl']:kotu.append(L+' destek')
    for s in q('GET',f"/v1/appStoreVersionLocalizations/{l['id']}/appScreenshotSets")[1]['data']:
        x=q('GET',f"/v1/appScreenshotSets/{s['id']}/appScreenshots")[1]['data'];st=[y['attributes']['assetDeliveryState']['state'] for y in x];print(' ',s['attributes']['screenshotDisplayType'],st)
        if any(z!='COMPLETE' for z in st):kotu.append('gorsel')
b=q('GET',f"/v1/appStoreVersions/{v['id']}/build")[1]['data'];print('derleme',b['attributes']['version'],b['attributes']['processingState'],'sifreleme',b['attributes']['usesNonExemptEncryption'])
if b['attributes']['version']!=BEKLENEN or b['attributes']['processingState']!='VALID':kotu.append('derleme')
inf=q('GET',f'/v1/apps/{APP}/appInfos')[1]['data'][0];print('yas',inf['attributes'].get('appStoreAgeRating'));at=q('GET',f"/v1/appInfos/{inf['id']}/ageRatingDeclaration")[1]['data']['attributes'];print({k:x for k,x in at.items() if x not in('NONE',False)})
for l in q('GET',f"/v1/appInfos/{inf['id']}/appInfoLocalizations")[1]['data']:print(l['attributes']['locale'],l['attributes']['name'],'|',l['attributes']['subtitle'],'|',l['attributes']['privacyPolicyUrl'])
rd=q('GET',f"/v1/appStoreVersions/{v['id']}/appStoreReviewDetail")[1]['data']['attributes'];print('iletisim tam',all(rd[k] for k in('contactFirstName','contactLastName','contactPhone','contactEmail')),'not',len(rd['notes'] or ''))
if ver()['attributes']['releaseType']!='MANUAL':kotu.append('cikis turu')
print('KOTU',kotu)
if kotu:sys.exit(1)
S=[s for s in q('GET',f'/v1/reviewSubmissions?filter[app]={APP}&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW')[1]['data']]
s=S[0] if S else q('POST','/v1/reviewSubmissions',{'data':{'type':'reviewSubmissions','attributes':{'platform':'IOS'},'relationships':{'app':{'data':{'type':'apps','id':APP}}}}})[1]['data']
c,_=q('POST','/v1/reviewSubmissionItems',{'data':{'type':'reviewSubmissionItems','relationships':{'reviewSubmission':{'data':{'type':'reviewSubmissions','id':s['id']}},'appStoreVersion':{'data':{'type':'appStoreVersions','id':v['id']}}}}})
if c>=300:sys.exit(1)
print('gonder',q('PATCH',f"/v1/reviewSubmissions/{s['id']}",{'data':{'type':'reviewSubmissions','id':s['id'],'attributes':{'submitted':True}}})[0]);time.sleep(12);print('SON DURUM',ver()['attributes']['appStoreState'])
