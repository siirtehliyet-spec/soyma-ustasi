# Yeni uygulama icin: yas derecelendirmesi (hepsi Yok, reklam Evet), icerik haklari (ucuncu taraf icerik yok),
# en son islenmis derlemeyi surume baglar. Kullanim: asc_setup.py APPID [APPID...]
import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def h(): return {'Authorization': 'Bearer ' + jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID}), 'Content-Type': 'application/json'}
SKIP = {'kidsAgeBand', 'ageRatingOverride', 'ageRatingOverrideV2', 'koreaAgeRatingOverride', 'developerAgeRatingInfoUrl'}
for app in sys.argv[1:]:
    name = requests.get(f'{B}/apps/{app}', headers=h()).json()['data']['attributes']['name']
    print('==', app, name)
    r = requests.patch(f'{B}/apps/{app}', headers=h(), json={'data': {'type': 'apps', 'id': app, 'attributes': {'contentRightsDeclaration': 'DOES_NOT_USE_THIRD_PARTY_CONTENT'}}})
    print('icerik haklari', r.status_code, '' if r.ok else r.text[:300])
    for inf in requests.get(f'{B}/apps/{app}/appInfos', headers=h()).json()['data']:
        d = requests.get(f"{B}/appInfos/{inf['id']}/ageRatingDeclaration", headers=h()).json().get('data')
        if not d: print('beyan yok'); continue
        a = d['attributes']; new = {}
        ENUM = {'alcoholTobaccoOrDrugUseOrReferences','contests','gamblingSimulated','gunsOrOtherWeapons','horrorOrFearThemes','matureOrSuggestiveThemes','medicalOrTreatmentInformation','profanityOrCrudeHumor','sexualContentGraphicAndNudity','sexualContentOrNudity','violenceCartoonOrFantasy','violenceRealistic','violenceRealisticProlongedGraphicOrSadistic'}
        BOOL = {'socialMedia','advertising','gambling','healthOrWellnessTopics','lootBox','messagingAndChat','parentalControls','ageAssurance','unrestrictedWebAccess','userGeneratedContent','seventeenPlus'}
        for k in a:
            if k in ENUM: new[k] = 'NONE'
            elif k in BOOL: new[k] = (k == 'advertising')
        print('  gonderilen', new)
        p = requests.patch(f"{B}/ageRatingDeclarations/{d['id']}", headers=h(), json={'data': {'type': 'ageRatingDeclarations', 'id': d['id'], 'attributes': new}})
        if not p.ok:
            print('yas PATCH', p.status_code, [e.get('detail') for e in p.json().get('errors', [])])
        else: print('yas derecelendirmesi OK')
        print('  son:', requests.get(f"{B}/ageRatingDeclarations/{d['id']}", headers=h()).json().get('data', {}).get('attributes'))
        break
    v = requests.get(f'{B}/apps/{app}/appStoreVersions?filter[platform]=IOS&limit=1', headers=h()).json()['data'][0]
    bl = requests.get(f'{B}/builds?filter[app]={app}&sort=-uploadedDate&limit=5', headers=h()).json().get('data', [])
    for b in bl: print('  derleme', b['attributes']['version'], b['attributes']['processingState'])
    ok = [b for b in bl if b['attributes']['processingState'] == 'VALID']
    if ok:
        r = requests.patch(f"{B}/appStoreVersions/{v['id']}/relationships/build", headers=h(), json={'data': {'type': 'builds', 'id': ok[0]['id']}})
        print('derleme baglandi', ok[0]['attributes']['version'], r.status_code, '' if r.ok else r.text[:300])
        # sifreleme: yok
        requests.patch(f"{B}/builds/{ok[0]['id']}", headers=h(), json={'data': {'type': 'builds', 'id': ok[0]['id'], 'attributes': {'usesNonExemptEncryption': False}}})
