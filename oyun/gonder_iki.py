# Dolmus Ustasi ve Forest Runner: durumu okur; GONDER=1 ise eksik adimi tamamlayip incelemeye gonderir. Tekrar calisirsa ikinci kez gondermez.
import os,time,jwt,requests
K,I,P=os.environ['ASC_KEY_ID'],os.environ['ASC_ISSUER_ID'],os.environ['ASC_KEY_P8'];H='https://api.appstoreconnect.apple.com'
def q(m,p,b=None):
    r=requests.request(m,H+p,headers={'Authorization':'Bearer '+jwt.encode({'iss':I,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P,algorithm='ES256',headers={'kid':K})},json=b);j=r.json() if r.text else {}
    if r.status_code>=300:
        for e in j.get('errors',[])[:6]:
            print('  !',m,p.split('?')[0][:70],r.status_code,e.get('detail'))
            for l in ((e.get('meta') or {}).get('associatedErrors') or {}).values():[print('    -',x.get('detail')) for x in l[:8]]
    return r.status_code,j
G=open('oyun/GONDER_IKI').read().startswith('gonder')
for ad,a,der in(('Dolmus Ustasi','6854066442','1'),('Forest Runner','6853788974','2')):
    v=q('GET',f'/v1/apps/{a}/appStoreVersions?filter[platform]=IOS&limit=1&include=build')[1];s=v['data'][0];b=[x['attributes']['version'] for x in v.get('included',[]) if x['type']=='builds']
    print(ad,s['attributes']['versionString'],s['attributes']['appStoreState'],'derleme',b,s['attributes']['releaseType'])
    L=q('GET',f'/v1/reviewSubmissions?filter[app]={a}&filter[platform]=IOS&limit=10')[1].get('data',[])
    n=lambda i:len(q('GET',f'/v1/reviewSubmissions/{i}/items?limit=10')[1].get('data',[]))
    for x in L:print('  gonderim',x['attributes']['state'],x['attributes'].get('submittedDate'),'oge',n(x['id']))
    if not G or s['attributes']['appStoreState'] not in('PREPARE_FOR_SUBMISSION','READY_FOR_REVIEW'):continue
    if any(x['attributes']['state'] in('WAITING_FOR_REVIEW','IN_REVIEW') for x in L):continue
    if b!=[der]:print('  derleme beklenen degil, durdum');continue
    t=next((x for x in L if x['attributes']['state']=='READY_FOR_REVIEW'),None) or q('POST','/v1/reviewSubmissions',{'data':{'type':'reviewSubmissions','attributes':{'platform':'IOS'},'relationships':{'app':{'data':{'type':'apps','id':a}}}}})[1].get('data')
    if not t:continue
    if not n(t['id']):
        c,_=q('POST','/v1/reviewSubmissionItems',{'data':{'type':'reviewSubmissionItems','relationships':{'reviewSubmission':{'data':{'type':'reviewSubmissions','id':t['id']}},'appStoreVersion':{'data':{'type':'appStoreVersions','id':s['id']}}}}});print('  eklendi',c)
        if c>=300:continue
    c,_=q('PATCH',f"/v1/reviewSubmissions/{t['id']}",{'data':{'type':'reviewSubmissions','id':t['id'],'attributes':{'submitted':True}}});print('  gonderildi',c);time.sleep(8)
    print('  yeni durum',q('GET',f"/v1/appStoreVersions/{s['id']}")[1]['data']['attributes']['appStoreState'])
