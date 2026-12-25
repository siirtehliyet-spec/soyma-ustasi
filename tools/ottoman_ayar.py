# Ottoman Block: fiyat (ucretsiz), ulkeler (Cin haric), yas, icerik haklari, inceleme notu, derleme baglama
import os, sys, time, json, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
APP='6852026097'; H='https://api.appstoreconnect.apple.com'
def h(): return {'Authorization':'Bearer '+jwt.encode({'iss':ISS,'iat':int(time.time()),'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID}),'Content-Type':'application/json'}
def q(m,p,b=None):
    r=requests.request(m,H+p,headers=h(),json=b); j=r.json() if r.text else {}
    if r.status_code>=300: print('  !',m,p[:90],r.status_code,[e.get('detail') for e in j.get('errors',[])][:4])
    return r.status_code,j
v=q('GET',f'/v1/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=1')[1]['data'][0]; print('SURUM',v['attributes']['versionString'],v['attributes']['appStoreState'])
print('icerik haklari',q('PATCH',f'/v1/apps/{APP}',{'data':{'type':'apps','id':APP,'attributes':{'contentRightsDeclaration':'USES_THIRD_PARTY_CONTENT'}}})[0])
print('cikis',q('PATCH',f"/v1/appStoreVersions/{v['id']}",{'data':{'type':'appStoreVersions','id':v['id'],'attributes':{'releaseType':'MANUAL','copyright':'2026 Mahsun Hozan Çelepkolu'}}})[0])
pp=q('GET',f'/v1/apps/{APP}/appPricePoints?filter[territory]=USA&limit=5')[1].get('data',[]); fr=[x for x in pp if float(x['attributes']['customerPrice'])==0]
if fr: print('fiyat',q('POST','/v1/appPriceSchedules',{'data':{'type':'appPriceSchedules','relationships':{'app':{'data':{'type':'apps','id':APP}},'baseTerritory':{'data':{'type':'territories','id':'USA'}},'manualPrices':{'data':[{'type':'appPrices','id':'${p}'}]}}},'included':[{'type':'appPrices','id':'${p}','attributes':{'startDate':None},'relationships':{'appPricePoint':{'data':{'type':'appPricePoints','id':fr[0]['id']}}}}]})[0])
c,a=q('GET',f'/v1/apps/{APP}/appAvailabilityV2')
if c>=300:
    T=[t['id'] for t in q('GET','/v1/territories?limit=200')[1]['data'] if t['id']!='CHN']
    print('ulkeler',len(T),q('POST','/v2/appAvailabilities',{'data':{'type':'appAvailabilities','attributes':{'availableInNewTerritories':True},'relationships':{'app':{'data':{'type':'apps','id':APP}},'territoryAvailabilities':{'data':[{'type':'territoryAvailabilities','id':'${'+t+'}'} for t in T]}}},'included':[{'type':'territoryAvailabilities','id':'${'+t+'}','attributes':{'available':True},'relationships':{'territory':{'data':{'type':'territories','id':t}}}} for t in T]})[0])
else: print('ulkeler zaten ayarli')
inf=q('GET',f'/v1/apps/{APP}/appInfos')[1]['data'][0]; d=q('GET',f"/v1/appInfos/{inf['id']}/ageRatingDeclaration")[1]['data']; at=d['attributes']
EN={'alcoholTobaccoOrDrugUseOrReferences','contests','gamblingSimulated','gunsOrOtherWeapons','horrorOrFearThemes','matureOrSuggestiveThemes','medicalOrTreatmentInformation','profanityOrCrudeHumor','sexualContentGraphicAndNudity','sexualContentOrNudity','violenceCartoonOrFantasy','violenceRealistic','violenceRealisticProlongedGraphicOrSadistic'}
BO={'socialMedia','advertising','gambling','healthOrWellnessTopics','lootBox','messagingAndChat','parentalControls','ageAssurance','unrestrictedWebAccess','userGeneratedContent'}
nw={k:'NONE' for k in at if k in EN}; nw.update({k:k=='advertising' for k in at if k in BO}); print('yas',q('PATCH',f"/v1/ageRatingDeclarations/{d['id']}",{'data':{'type':'ageRatingDeclarations','id':d['id'],'attributes':nw}})[0])
NOT="Offline block puzzle game, no account or sign-in needed. Drag the three blocks from the tray onto the 8x8 board; full rows and columns clear. Tap Adventure for 500 stages, Classic for endless play, or the calendar icon for the daily puzzle. Everything is available from the first launch. All artwork (Ottoman tile motifs, backgrounds, mosaics) was made for this game. Ads (Google AdMob): optional rewarded videos (continue, double reward, extra tool) and an occasional interstitial between games, never during play and not in the first 8 stages. The free daily chest and tools are earned by playing; nothing is sold."
rd=q('GET',f"/v1/appStoreVersions/{v['id']}/appStoreReviewDetail")[1].get('data')
if rd: print('not',q('PATCH',f"/v1/appStoreReviewDetails/{rd['id']}",{'data':{'type':'appStoreReviewDetails','id':rd['id'],'attributes':{'notes':NOT,'demoAccountRequired':False}}})[0])
bl=q('GET',f'/v1/builds?filter[app]={APP}&sort=-uploadedDate&limit=5')[1].get('data',[])
for b in bl: print('derleme',b['attributes']['version'],b['attributes']['processingState'])
ok=[b for b in bl if b['attributes']['processingState']=='VALID']
if ok: print('baglandi',ok[0]['attributes']['version'],q('PATCH',f"/v1/appStoreVersions/{v['id']}/relationships/build",{'data':{'type':'builds','id':ok[0]['id']}})[0])
