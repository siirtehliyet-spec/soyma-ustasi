# Yeni iOS sürümü açar (yoksa), Yenilikler metnini yazar, o sürümün en yeni geçerli derlemesini bağlar.
# submit=yes ise incelemeye gönderir.
import os, sys, time, json, jwt, requests
APP, VER, NOTES, SUBMIT = sys.argv[1], sys.argv[2], sys.argv[3], (sys.argv[4] if len(sys.argv) > 4 else '')
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def tok():
    return jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID})
def req(m, path, body=None, ok=(200, 201, 204)):
    r = requests.request(m, path if path.startswith('http') else B + path, headers={'Authorization': 'Bearer ' + tok(), 'Content-Type': 'application/json'}, data=json.dumps(body) if body else None)
    if r.status_code not in ok:
        print('HATA', m, path, r.status_code, r.text[:1200]); sys.exit(1)
    return r.json() if r.text else {}

vs = req('GET', f'/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=10')['data']
for x in vs: print('Var:', x['attributes']['versionString'], x['attributes']['appStoreState'])
v = next((x for x in vs if x['attributes']['versionString'] == VER), None)
if not v:
    v = req('POST', '/appStoreVersions', {'data': {'type': 'appStoreVersions', 'attributes': {'platform': 'IOS', 'versionString': VER},
        'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']
    print('Sürüm oluşturuldu', VER)
st = v['attributes']['appStoreState']; print('Sürüm', VER, st)

for loc in req('GET', f"/appStoreVersions/{v['id']}/appStoreVersionLocalizations")['data']:
    req('PATCH', f"/appStoreVersionLocalizations/{loc['id']}", {'data': {'type': 'appStoreVersionLocalizations', 'id': loc['id'], 'attributes': {'whatsNew': NOTES}}})
    print('Yenilikler yazıldı:', loc['attributes']['locale'])

for _ in range(40):
    bl = req('GET', f'/builds?filter[app]={APP}&filter[preReleaseVersion.version]={VER}&sort=-uploadedDate&limit=1')['data']
    if bl:
        b = bl[0]; s = b['attributes']['processingState']; print('Derleme', b['attributes']['version'], s)
        if s == 'VALID': break
    else: print('Derleme henüz yok')
    time.sleep(30)
else: print('Derleme hazır değil'); sys.exit(1)
if b['attributes'].get('usesNonExemptEncryption') is None:
    req('PATCH', f"/builds/{b['id']}", {'data': {'type': 'builds', 'id': b['id'], 'attributes': {'usesNonExemptEncryption': False}}})
req('PATCH', f"/appStoreVersions/{v['id']}/relationships/build", {'data': {'type': 'builds', 'id': b['id']}})
print('Derleme bağlandı', b['attributes']['version'])

if SUBMIT != 'yes': print('Gönderilmedi (submit=yes değil).'); sys.exit(0)
sub = None
subs = req('GET', f'/reviewSubmissions?filter[app]={APP}&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW&limit=5')['data']
sub = subs[0] if subs else req('POST', '/reviewSubmissions', {'data': {'type': 'reviewSubmissions', 'attributes': {'platform': 'IOS'}, 'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']
if not req('GET', f"/reviewSubmissions/{sub['id']}/items")['data']:
    req('POST', '/reviewSubmissionItems', {'data': {'type': 'reviewSubmissionItems', 'relationships': {'reviewSubmission': {'data': {'type': 'reviewSubmissions', 'id': sub['id']}}, 'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': v['id']}}}}})
req('PATCH', f"/reviewSubmissions/{sub['id']}", {'data': {'type': 'reviewSubmissions', 'id': sub['id'], 'attributes': {'submitted': True}}})
time.sleep(10)
print('Gönderildi. Durum:', req('GET', f"/appStoreVersions/{v['id']}")['data']['attributes']['appStoreState'])
