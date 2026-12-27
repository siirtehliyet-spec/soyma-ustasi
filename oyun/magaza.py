# Surum ac, metin + ekran goruntusu + inceleme notu yaz, derlemeyi bagla. GONDER=1 ise incelemeye gonderir. Yayin elle. Kisisel bilgi yazdirmaz.
import os,sys,time,glob,hashlib,jwt,requests
KID,ISS,P8=os.environ['ASC_KEY_ID'],os.environ['ASC_ISSUER_ID'],os.environ['ASC_KEY_P8'];H='https://api.appstoreconnect.apple.com'
O,VER=sys.argv[1],sys.argv[2];GON=os.environ.get('GONDER')=='1';APP={'berber':'6844022881','park':'6842365246'}[O];M=f'{O}/store/metadata/tr/';E=f'{O}/store/screenshots/tr/'
def q(m,p,b=None,sessiz=0):
    r=requests.request(m,H+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID}),'Content-Type':'application/json'},json=b);j=r.json() if r.text else {}
    if r.status_code>=300:print('  !',m,p.split('?')[0][:70],r.status_code,'' if sessiz else [e.get('detail') for e in j.get('errors',[])][:6])
    return r.status_code,j
def yaz(t,i,a,s=0):return q('PATCH',f'/v1/{t}/{i}',{'data':{'type':t,'id':i,'attributes':a}},s)[0]
oku=lambda f:open(M+f,encoding='utf8').read().strip()
vs=q('GET',f'/v1/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=5')[1]['data'];v=next((x for x in vs if x['attributes']['versionString']==VER),None)
if not v:v=q('POST','/v1/appStoreVersions',{'data':{'type':'appStoreVersions','attributes':{'platform':'IOS','versionString':VER,'releaseType':'MANUAL'},'relationships':{'app':{'data':{'type':'apps','id':APP}}}}})[1]['data']
V=v['id'];print('surum',VER,v['attributes']['appStoreState'])
if v['attributes']['appStoreState'] in('WAITING_FOR_REVIEW','IN_REVIEW'):
    if os.environ.get('CEK')!='1' or v['attributes']['appStoreState']=='IN_REVIEW':sys.exit('zaten incelemede')
    for x in q('GET',f'/v1/reviewSubmissions?filter[app]={APP}&filter[platform]=IOS&filter[state]=WAITING_FOR_REVIEW&limit=5')[1]['data']:
        print('geri cekildi',q('PATCH',f"/v1/reviewSubmissions/{x['id']}",{'data':{'type':'reviewSubmissions','id':x['id'],'attributes':{'canceled':True}}})[0])
    for _ in range(40):
        time.sleep(8);d=q('GET',f'/v1/appStoreVersions/{V}')[1]['data']['attributes']['appStoreState']
        if d not in('WAITING_FOR_REVIEW','IN_REVIEW'):break
    print('durum',d);time.sleep(20)
print('yayin',os.environ.get('YAYIN','MANUAL'),yaz('appStoreVersions',V,{'releaseType':os.environ.get('YAYIN','MANUAL')}),'haklar',yaz('apps',APP,{'contentRightsDeclaration':'USES_THIRD_PARTY_CONTENT'}))
l=[x for x in q('GET',f'/v1/appStoreVersions/{V}/appStoreVersionLocalizations')[1]['data'] if x['attributes']['locale']=='tr'][0]['id']
print('metin',yaz('appStoreVersionLocalizations',l,{'description':oku('description.txt'),'promotionalText':oku('promotional_text.txt'),'keywords':oku('keywords.txt'),'whatsNew':oku('release_notes.txt'),'marketingUrl':'https://siirtehliyet-spec.github.io/'}))
var={s['attributes']['screenshotDisplayType']:s['id'] for s in q('GET',f'/v1/appStoreVersionLocalizations/{l}/appScreenshotSets')[1]['data']};top=0
for tip,ek in[('APP_IPHONE_67','iphone69'),('APP_IPHONE_65','iphone65'),('APP_IPAD_PRO_3GEN_129','ipad13')]:
    fs=sorted(glob.glob(f'{E}*_{ek}.png'))
    if not fs:continue
    s=var.get(tip) or q('POST','/v1/appScreenshotSets',{'data':{'type':'appScreenshotSets','attributes':{'screenshotDisplayType':tip},'relationships':{'appStoreVersionLocalization':{'data':{'type':'appStoreVersionLocalizations','id':l}}}}})[1]['data']['id']
    B=[open(f,'rb').read() for f in fs];es=q('GET',f'/v1/appScreenshotSets/{s}/appScreenshots')[1]['data']
    if [x['attributes'].get('sourceFileChecksum') for x in es]!=[hashlib.md5(b).hexdigest() for b in B]:
        for x in es:q('DELETE',f"/v1/appScreenshots/{x['id']}")
        for f,b in zip(fs,B):
            c,j=q('POST','/v1/appScreenshots',{'data':{'type':'appScreenshots','attributes':{'fileName':os.path.basename(f),'fileSize':len(b)},'relationships':{'appScreenshotSet':{'data':{'type':'appScreenshotSets','id':s}}}}})
            if c>=300:continue
            for o in j['data']['attributes']['uploadOperations']:requests.request(o['method'],o['url'],headers={h['name']:h['value'] for h in o['requestHeaders']},data=b[o['offset']:o['offset']+o['length']])
            yaz('appScreenshots',j['data']['id'],{'uploaded':True,'sourceFileChecksum':hashlib.md5(b).hexdigest()})
    for _ in range(12):
        time.sleep(10);d=[x['attributes']['assetDeliveryState']['state'] for x in q('GET',f'/v1/appScreenshotSets/{s}/appScreenshots')[1]['data']]
        if all(x=='COMPLETE' for x in d):break
    print(tip,d);assert len(d)==len(fs) and all(x=='COMPLETE' for x in d)
# tanitim videosu (App Preview)
for tip,f in[('IPHONE_67' if O=='berber' else 'IPHONE_65',f'{O}/store/tanitim.mp4')]:
    if not os.path.exists(f):continue
    b=open(f,'rb').read();m=hashlib.md5(b).hexdigest()
    st={x['attributes']['previewType']:x['id'] for x in q('GET',f'/v1/appStoreVersionLocalizations/{l}/appPreviewSets')[1]['data']}
    s=st.get(tip) or q('POST','/v1/appPreviewSets',{'data':{'type':'appPreviewSets','attributes':{'previewType':tip},'relationships':{'appStoreVersionLocalization':{'data':{'type':'appStoreVersionLocalizations','id':l}}}}})[1]['data']['id']
    es=q('GET',f'/v1/appPreviewSets/{s}/appPreviews')[1]['data']
    if [x['attributes'].get('sourceFileChecksum') for x in es]!=[m]:
        for x in es:q('DELETE',f"/v1/appPreviews/{x['id']}")
        c,j=q('POST','/v1/appPreviews',{'data':{'type':'appPreviews','attributes':{'fileName':'tanitim.mp4','fileSize':len(b),'mimeType':'video/mp4','previewFrameTimeCode':'00:00:09:00' if O=='berber' else '00:00:01:15'},'relationships':{'appPreviewSet':{'data':{'type':'appPreviewSets','id':s}}}}});assert c<300
        for o in j['data']['attributes']['uploadOperations']:requests.request(o['method'],o['url'],headers={h['name']:h['value'] for h in o['requestHeaders']},data=b[o['offset']:o['offset']+o['length']])
        yaz('appPreviews',j['data']['id'],{'uploaded':True,'sourceFileChecksum':m})
    for _ in range(60):
        time.sleep(15);x=q('GET',f'/v1/appPreviewSets/{s}/appPreviews')[1]['data'][0]['attributes'];d=x.get('videoDeliveryState') or x.get('assetDeliveryState') or {}
        if d.get('state') in('COMPLETE','FAILED'):break
    print('video',tip,d.get('state'),[e.get('description') for e in d.get('errors') or []]);assert d.get('state')=='COMPLETE'
rd=q('GET',f'/v1/appStoreVersions/{V}/appStoreReviewDetail')[1].get('data');R={'demoAccountRequired':False,'notes':open(f'oyun/not_{O}.txt',encoding='utf8').read().strip()}
print('not',yaz('appStoreReviewDetails',rd['id'],R,1) if rd else 'inceleme bilgisi yok');at=rd['attributes'] if rd else {};print('iletisim dolu',all(at.get(k) for k in('contactFirstName','contactLastName','contactPhone','contactEmail')))
if rd:
    for x in q('GET',f"/v1/appStoreReviewDetails/{rd['id']}/appStoreReviewAttachments")[1].get('data',[]):print('ek',x['attributes']['fileName'])
for _ in range(60):
    bl=q('GET',f'/v1/builds?filter[app]={APP}&filter[preReleaseVersion.version]={VER}&sort=-uploadedDate&limit=1')[1]['data']
    if bl and bl[0]['attributes']['processingState']!='PROCESSING':break
    time.sleep(20)
b=bl[0];print('derleme',b['attributes']['version'],b['attributes']['processingState'],'baglandi',q('PATCH',f'/v1/appStoreVersions/{V}/relationships/build',{'data':{'type':'builds','id':b['id']}})[0]);assert b['attributes']['processingState']=='VALID'
if not GON:sys.exit(0)
ss=q('GET',f'/v1/reviewSubmissions?filter[app]={APP}&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW&limit=5')[1]['data']
s=ss[0] if ss else q('POST','/v1/reviewSubmissions',{'data':{'type':'reviewSubmissions','attributes':{'platform':'IOS'},'relationships':{'app':{'data':{'type':'apps','id':APP}}}}})[1]['data']
if not q('GET',f"/v1/reviewSubmissions/{s['id']}/items")[1]['data']:
    if q('POST','/v1/reviewSubmissionItems',{'data':{'type':'reviewSubmissionItems','relationships':{'reviewSubmission':{'data':{'type':'reviewSubmissions','id':s['id']}},'appStoreVersion':{'data':{'type':'appStoreVersions','id':V}}}}})[0]>=300:sys.exit('eklenemedi')
print('gonder',yaz('reviewSubmissions',s['id'],{'submitted':True}));time.sleep(10);print('SON DURUM',q('GET',f'/v1/appStoreVersions/{V}')[1]['data']['attributes']['appStoreState'])
