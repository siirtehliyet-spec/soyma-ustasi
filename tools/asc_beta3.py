import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B='https://api.appstoreconnect.apple.com/v1'
def h(): return {'Authorization':'Bearer '+jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID}),'Content-Type':'application/json'}
def get(p): return requests.get(B+p,headers=h()).json()
def post(p,d): r=requests.post(B+p,headers=h(),json=d); print('POST',p,r.status_code,r.text[:200].replace('\n',' ')); return r.json() if r.text else {}
dst=sys.argv[1]
ig=[g for g in get(f'/apps/{dst}/betaGroups')['data'] if g['attributes'].get('isInternalGroup')]
gid=ig[0]['id'] if ig else post('/betaGroups',{'data':{'type':'betaGroups','attributes':{'name':'Ekip','isInternalGroup':True,'hasAccessToAllBuilds':True},'relationships':{'app':{'data':{'type':'apps','id':dst}}}}})['data']['id']
post('/betaTesters',{'data':{'type':'betaTesters','attributes':{'email':'ozan_657@hotmail.com','firstName':'Hozan','lastName':'ÇELEPKOLU'},'relationships':{'betaGroups':{'data':[{'type':'betaGroups','id':gid}]}}}})
for x in get(f'/betaGroups/{gid}/betaTesters')['data']: print('SON TESTER',x['attributes'].get('email'),x['attributes'].get('state'))
for b in get(f'/builds?filter[app]={dst}&limit=3')['data']: print('BUILD',b['attributes']['version'],b['attributes']['processingState'])
