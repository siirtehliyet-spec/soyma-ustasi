import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B='https://api.appstoreconnect.apple.com/v1'
def h(): return {'Authorization':'Bearer '+jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID}),'Content-Type':'application/json'}
app=sys.argv[1]
subs=[s for s in requests.get(f'{B}/reviewSubmissions?filter[app]={app}&limit=20',headers=h()).json()['data'] if s['attributes']['state']=='READY_FOR_REVIEW']
info=[]
for s in subs:
  it=requests.get(f"{B}/reviewSubmissions/{s['id']}/items",headers=h()).json().get('data',[])
  info.append((s,len(it)));print('DRAFT',s['id'],'items',len(it))
keep=max(info,key=lambda x:x[1])[0]['id'] if info else None
for s,n in info:
  if s['id']!=keep:
    r=requests.patch(f"{B}/reviewSubmissions/{s['id']}",headers=h(),json={'data':{'type':'reviewSubmissions','id':s['id'],'attributes':{'canceled':True}}});print('IPTAL',s['id'],r.status_code,r.text[:200])
print('KALAN',keep)
