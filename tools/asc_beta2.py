import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B='https://api.appstoreconnect.apple.com/v1'
def h(): return {'Authorization':'Bearer '+jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID}),'Content-Type':'application/json'}
def get(p): return requests.get(B+p,headers=h()).json()
def post(p,d): r=requests.post(B+p,headers=h(),json=d); print('POST',p,r.status_code,r.text[:400].replace('\n',' '))
dst=sys.argv[1]
gid=[g for g in get(f'/apps/{dst}/betaGroups')['data'] if g['attributes'].get('isInternalGroup')][0]['id']
for u in get('/users')['data']:
  a=u['attributes']; em=a['username']; print('USER',em,a.get('roles'))
  post('/betaTesters',{'data':{'type':'betaTesters','attributes':{'email':em,'firstName':a.get('firstName',''),'lastName':a.get('lastName','')},'relationships':{'betaGroups':{'data':[{'type':'betaGroups','id':gid}]}}}})
for t in get(f'/betaGroups/{gid}/betaTesters')['data']: print('SON TESTER',t['attributes'].get('email'),t['attributes'].get('state'))
