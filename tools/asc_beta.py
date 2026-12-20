import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B='https://api.appstoreconnect.apple.com/v1'
def h(): return {'Authorization':'Bearer '+jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID}),'Content-Type':'application/json'}
def get(p): return requests.get(B+p,headers=h()).json()
def post(p,d): r=requests.post(B+p,headers=h(),json=d); print('POST',p,r.status_code,r.text[:300]); return r.json() if r.text else {}
src,dst=sys.argv[1],sys.argv[2]
testers={}
for g in get(f'/apps/{src}/betaGroups')['data']:
  a=g['attributes']; print('KAYNAK GRUP',a['name'],a.get('isInternalGroup'),a.get('hasAccessToAllBuilds'))
  for t in get(f"/betaGroups/{g['id']}/betaTesters?limit=50")['data']:
    print('  TESTER',t['attributes'].get('email'),t['attributes'].get('inviteType')); testers[t['id']]=t['attributes']
gs=get(f'/apps/{dst}/betaGroups')['data']
for g in gs: print('HEDEF GRUP',g['attributes']['name'],g['attributes'].get('isInternalGroup'))
ig=[g for g in gs if g['attributes'].get('isInternalGroup')]
if ig: gid=ig[0]['id']
else:
  r=post('/betaGroups',{'data':{'type':'betaGroups','attributes':{'name':'Ekip','isInternalGroup':True,'hasAccessToAllBuilds':True},'relationships':{'app':{'data':{'type':'apps','id':dst}}}}})
  gid=r['data']['id']
post(f'/betaGroups/{gid}/relationships/betaTesters',{'data':[{'type':'betaTesters','id':i} for i in testers]})
for b in get(f'/builds?filter[app]={dst}&limit=5')['data']:
  print('BUILD',b['attributes']['version'],b['attributes']['processingState'],'expired',b['attributes'].get('expired'))
  d=get(f"/builds/{b['id']}/buildBetaDetail")['data']['attributes']; print('  BETA',d)
  post(f'/betaGroups/{gid}/relationships/builds',{'data':[{'type':'builds','id':b['id']}]})
for t in get(f'/betaGroups/{gid}/betaTesters')['data']: print('SON TESTER',t['attributes'].get('email'))
