# Bundle ID'ler ve yetenekler (Apple ile giriş, bildirim); uygulama kaydı var mı bakar
import os,time,jwt,requests
KID,ISS,P8=os.environ['ASC_KEY_ID'],os.environ['ASC_ISSUER_ID'],os.environ['ASC_KEY_P8'];B='https://api.appstoreconnect.apple.com/v1'
def q(m,p,b=None):
    r=requests.request(m,B+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID}),'Content-Type':'application/json'},json=b)
    return r.status_code,(r.json() if r.text else {})
for ident,ad,yet in[('com.hozancelepkolu.pilatesim','Pilatesim',['APPLE_ID_AUTH','PUSH_NOTIFICATIONS']),('com.hozancelepkolu.pilatesim.watchkitapp','Pilatesim Watch',[])]:
    v=[x for x in q('GET',f'/bundleIds?filter[identifier]={ident}&limit=50')[1]['data'] if x['attributes']['identifier']==ident]
    if not v:
        c,j=q('POST','/bundleIds',{'data':{'type':'bundleIds','attributes':{'identifier':ident,'name':ad,'platform':'IOS'}}});print('olustur',ident,c,'' if c<300 else j);v=[j['data']]
    var=[c['attributes']['capabilityType'] for c in q('GET',f"/bundleIds/{v[0]['id']}/bundleIdCapabilities")[1]['data']];print(ident,'yetenek',var)
    for y in yet:
        if y not in var:
            at={'capabilityType':y}
            if y=='APPLE_ID_AUTH':at['settings']=[{'key':'APPLE_ID_AUTH_APP_CONSENT','options':[{'key':'PRIMARY_APP_CONSENT'}]}]
            c,j=q('POST','/bundleIdCapabilities',{'data':{'type':'bundleIdCapabilities','attributes':at,'relationships':{'bundleId':{'data':{'type':'bundleIds','id':v[0]['id']}}}}});print(' eklendi',y,c,'' if c<300 else j)
a=q('GET','/apps?filter[bundleId]=com.hozancelepkolu.pilatesim')[1]['data'];print('UYGULAMA',[(x['id'],x['attributes']['name']) for x in a])
