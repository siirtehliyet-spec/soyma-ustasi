import os,sys,time,jwt,requests
KID,ISS,P8=os.environ['ASC_KEY_ID'],os.environ['ASC_ISSUER_ID'],os.environ['ASC_KEY_P8'];B='https://api.appstoreconnect.apple.com/v1';A='6849690893';M=sys.argv[1]
def q(m,p,b=None):
    r=requests.request(m,B+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID}),'Content-Type':'application/json'},json=b)
    if r.status_code>=300:print(' !',m,p[:80],r.status_code,r.text[:500].replace('\n',' '))
    return r.json() if r.text else {}
v=q('GET',f'/apps/{A}/appStoreVersions?filter[platform]=IOS&limit=1')['data'][0];b=q('GET',f"/appStoreVersions/{v['id']}/build")['data'];print('X MAGAZA',v['attributes']['appStoreState'],v['attributes']['releaseType'],'derleme',b['attributes']['version'])
bl={x['attributes']['version']:x for x in q('GET',f'/builds?filter[app]={A}&sort=-uploadedDate&limit=8')['data']}
for k,x in bl.items():d=q('GET',f"/builds/{x['id']}/buildBetaDetail")['data']['attributes'];print('X DERLEME',k,x['attributes']['processingState'],'suresi doldu' if x['attributes']['expired'] else '',d['internalBuildState'],d['externalBuildState'])
for g in q('GET',f'/apps/{A}/betaGroups')['data']:
    a=g['attributes'];t=q('GET',f"/betaGroups/{g['id']}/betaTesters?limit=200")['data'];s={}
    for y in t:s[y['attributes'].get('state')]=s.get(y['attributes'].get('state'),0)+1
    gb=[y['attributes']['version'] for y in q('GET',f"/betaGroups/{g['id']}/builds?limit=50")['data']];print('X GRUP',a['name'],'ic' if a['isInternalGroup'] else 'dis','kisi',len(t),s,'derlemeler',gb,'acik link',a.get('publicLinkEnabled'))
    if M=='yap' and not a['isInternalGroup'] and '18' not in gb:
        q('POST',f"/betaGroups/{g['id']}/relationships/builds",{'data':[{'type':'builds','id':bl['18']['id']}]});print('X eklendi 18',a['name'])
if M=='yap':
    d=q('GET',f"/builds/{bl['18']['id']}/buildBetaDetail")['data']['attributes']['externalBuildState'];print('X dis durum',d)
    if d=='READY_FOR_BETA_SUBMISSION':r=q('POST','/betaAppReviewSubmissions',{'data':{'type':'betaAppReviewSubmissions','relationships':{'build':{'data':{'type':'builds','id':bl['18']['id']}}}}});print('X beta inceleme',(r.get('data') or {}).get('attributes'))
if M=='kapat17':r=q('PATCH',f"/builds/{bl['17']['id']}",{'data':{'type':'builds','id':bl['17']['id'],'attributes':{'expired':True}}});print('X 17 kapandi',r['data']['attributes']['expired'])
