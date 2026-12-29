# Forest Runner TestFlight: ic test grubu. E-posta yazdirmaz.
import os,time,jwt,requests
K,I,P=os.environ['ASC_KEY_ID'],os.environ['ASC_ISSUER_ID'],os.environ['ASC_KEY_P8'];H='https://api.appstoreconnect.apple.com';APP='6853788974'
def q(m,p,b=None):
    r=requests.request(m,H+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':I,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P,algorithm='ES256',headers={'kid':K})},json=b);j=r.json() if r.text else {}
    if r.status_code>=300:print(' !',m,p.split('?')[0][:70],r.status_code,[e.get('detail') for e in j.get('errors',[])][:3])
    return r.status_code,j
for _ in range(60):
    b=q('GET',f'/v1/builds?filter[app]={APP}&limit=1&sort=-uploadedDate')[1].get('data')
    if b and b[0]['attributes']['processingState']!='PROCESSING':break
    time.sleep(20)
print('derleme',b[0]['attributes']['version'],b[0]['attributes']['processingState'],'sifreleme',b[0]['attributes'].get('usesNonExemptEncryption')) if b else print('derleme yok')
T={}
for a in('6844022881','6842365246','6849690893','6852430789'):
    for g in q('GET',f'/v1/betaGroups?filter[app]={a}&filter[isInternalGroup]=true&limit=10')[1].get('data',[]):
        t=[x['id'] for x in q('GET',f"/v1/betaGroups/{g['id']}/betaTesters?limit=20")[1].get('data',[])];print('ornek grup',a,g['attributes']['name'],len(t),'kisi')
        for x in t:T[x]=T.get(x,0)+1
gs=q('GET',f'/v1/betaGroups?filter[app]={APP}&limit=10')[1]['data']
g=next((x for x in gs if x['attributes']['isInternalGroup']),None) or q('POST','/v1/betaGroups',{'data':{'type':'betaGroups','attributes':{'name':'Ekip','isInternalGroup':True,'hasAccessToAllBuilds':True},'relationships':{'app':{'data':{'type':'apps','id':APP}}}}})[1].get('data')
print('grup',bool(g),'farkli kisi',len(T))
if g and len(T)==1:print('eklendi',q('POST',f"/v1/betaGroups/{g['id']}/relationships/betaTesters",{'data':[{'type':'betaTesters','id':x} for x in T]})[0])
if g:print('gruptaki kisi',len(q('GET',f"/v1/betaGroups/{g['id']}/betaTesters?limit=20")[1].get('data',[])))
