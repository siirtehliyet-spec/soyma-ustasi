# Dolmus Ustasi TestFlight: ic test grubu. E-posta yazdirmaz.
import os,time,jwt,requests
K,I,P=os.environ['ASC_KEY_ID'],os.environ['ASC_ISSUER_ID'],os.environ['ASC_KEY_P8'];H='https://api.appstoreconnect.apple.com'
def q(m,p,b=None):
    r=requests.request(m,H+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':I,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P,algorithm='ES256',headers={'kid':K})},json=b);j=r.json() if r.text else {}
    if r.status_code>=300:print(' !',m,p.split('?')[0][:70],r.status_code,[e.get('detail') for e in j.get('errors',[])][:3])
    return r.status_code,j
APP=(q('GET','/v1/apps?filter[bundleId]=com.hozancelepkolu.dolmusustasi')[1].get('data') or [{}])[0].get('id')
if not APP:raise SystemExit('App Store Connect kaydi yok')
c,j=q('GET',f'/v1/apps/{APP}/buildUploads?limit=10&sort=-uploadedDate')
for x in j.get('data',[]):
    a=x['attributes'];print('yukleme',a.get('cfBundleShortVersionString'),a.get('cfBundleVersion'),a.get('uploadedDate'),__import__('json').dumps(a.get('state'))[:900])
for x in q('GET',f'/v1/builds?filter[app]={APP}&limit=10')[1].get('data',[]):print('derlemeler',x['attributes']['version'],x['attributes']['processingState'],x['attributes']['uploadedDate'])
for _ in range(24):
    b=q('GET',f'/v1/builds?filter[app]={APP}&limit=1&sort=-uploadedDate')[1].get('data')
    if b and b[0]['attributes']['processingState']!='PROCESSING' and int(b[0]['attributes']['version'])>=int(os.environ.get('EN_AZ','1')):break
    time.sleep(20)
print('derleme',b[0]['attributes']['version'],b[0]['attributes']['processingState'],'sifreleme',b[0]['attributes'].get('usesNonExemptEncryption')) if b else print('derleme yok')
T={}
for a in('6844022881','6842365246','6849690893','6852430789','6853788974'):
    for g in q('GET',f'/v1/betaGroups?filter[app]={a}&filter[isInternalGroup]=true&limit=10')[1].get('data',[]):
        t=q('GET',f"/v1/betaGroups/{g['id']}/betaTesters?limit=20")[1].get('data',[]);[T.setdefault((x['attributes'].get('email') or '').lower(),[]).append((a,x)) for x in t];print('ornek grup',a,len(t),'kisi')
gs=q('GET',f'/v1/betaGroups?filter[app]={APP}&limit=10')[1]['data']
g=next((x for x in gs if x['attributes']['isInternalGroup']),None) or q('POST','/v1/betaGroups',{'data':{'type':'betaGroups','attributes':{'name':'Ekip','isInternalGroup':True,'hasAccessToAllBuilds':True},'relationships':{'app':{'data':{'type':'apps','id':APP}}}}})[1].get('data')
print('grup',bool(g),'farkli kisi',len(T))
son=[e for e,l in T.items() if any(a in('6852430789','6849690893') for a,_ in l)];print('kisi basina uygulama',sorted(len(l) for l in T.values()),'son iki uygulamada',len(son))
if g and len(son)==1 and not q('GET',f"/v1/betaGroups/{g['id']}/betaTesters?limit=5")[1].get('data'):
    x=T[son[0]][0][1]['attributes'];c,j=q('POST','/v1/betaTesters',{'data':{'type':'betaTesters','attributes':{'email':x['email'],'firstName':x.get('firstName'),'lastName':x.get('lastName')},'relationships':{'betaGroups':{'data':[{'type':'betaGroups','id':g['id']}]}}}});print('eklendi',c)
if g:print('gruptaki kisi',[x['attributes'].get('state') for x in q('GET',f"/v1/betaGroups/{g['id']}/betaTesters?limit=20")[1].get('data',[])])
