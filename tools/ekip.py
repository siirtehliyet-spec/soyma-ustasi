import os,json,time,jwt,requests
KID,ISS,P8=os.environ['ASC_KEY_ID'],os.environ['ASC_ISSUER_ID'],os.environ['ASC_KEY_P8'];B='https://api.appstoreconnect.apple.com/v1'
def q(m,p,b=None):
    r=requests.request(m,B+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID}),'Content-Type':'application/json'},json=b)
    if r.status_code>=300:print(' !',m,p[:70],r.status_code,r.text[:260].replace('\n',' '))
    return r.json() if r.text else {}
for k,(tr,en,b) in json.load(open('uygulamalar.json')).items():
    a=[x for x in q('GET',f'/apps?filter[bundleId]=com.hozancelepkolu.{b}').get('data',[]) if x['attributes']['bundleId']=='com.hozancelepkolu.'+b]
    if not a:print('EKIP',k,'KAYIT YOK');continue
    i=a[0]['id'];g=[x for x in q('GET',f'/apps/{i}/betaGroups')['data'] if x['attributes']['isInternalGroup']]
    gid=g[0]['id'] if g else q('POST','/betaGroups',{'data':{'type':'betaGroups','attributes':{'name':'Ekip','isInternalGroup':True,'hasAccessToAllBuilds':True},'relationships':{'app':{'data':{'type':'apps','id':i}}}}})['data']['id']
    t=q('GET',f'/betaGroups/{gid}/betaTesters')['data']
    if not t:
        q('POST','/betaTesters',{'data':{'type':'betaTesters','attributes':{'email':'ozan_657@hotmail.com','firstName':'Hozan','lastName':'ÇELEPKOLU'},'relationships':{'betaGroups':{'data':[{'type':'betaGroups','id':gid}]}}}});t=q('GET',f'/betaGroups/{gid}/betaTesters')['data']
    bl=q('GET',f'/builds?filter[app]={i}&limit=3')['data'];print('EKIP',k,i,a[0]['attributes']['name'],'grup',gid,'kisi',[(x['attributes']['email'],x['attributes'].get('state')) for x in t],'derleme',[(x['attributes']['version'],x['attributes']['processingState']) for x in bl])
for x in q('GET','/apps/6852210828/buildUploads?limit=5').get('data',[]):print('EKIP YUKLEME',json.dumps(x['attributes'],ensure_ascii=False)[:1500])
