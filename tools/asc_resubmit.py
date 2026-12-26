# İncelemedeki iOS sürümünü geri çekip en yeni geçerli derlemeyle yeniden incelemeye gönderir.
import os, sys, time, json, jwt, requests
APP = sys.argv[1]
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def tok():
    return jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID})
def req(m, path, body=None, ok=(200, 201, 204)):
    r = requests.request(m, path if path.startswith('http') else B + path, headers={'Authorization': 'Bearer ' + tok(), 'Content-Type': 'application/json'}, data=json.dumps(body) if body else None)
    if r.status_code not in ok:
        print('HATA', m, path, r.status_code, r.text[:800]); sys.exit(1)
    return r.json() if r.text else {}
def ver():
    v = req('GET', f'/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=5')['data']
    v = [x for x in v if x['attributes']['appStoreState'] not in ('READY_FOR_SALE', 'REPLACED_WITH_NEW_VERSION', 'REMOVED_FROM_SALE')]
    return v[0]
v = ver(); print('Sürüm', v['attributes']['versionString'], v['attributes']['appStoreState'])
cur = req('GET', f"/appStoreVersions/{v['id']}/build").get('data')
if cur: print('Mevcut derleme', req('GET', f"/builds/{cur['id']}")['data']['attributes']['version'])
# en yeni geçerli derleme (son çalıştırmanın derlemesi henüz listelenmediyse BEKLE ile numarası verilir)
BEKLE = next((x for x in sys.argv[2:] if x.isdigit()), '')
for _ in range(40):
    b = req('GET', f'/builds?filter[app]={APP}&sort=-uploadedDate&limit=1')['data'][0]
    st = b['attributes']['processingState']; print('En yeni derleme', b['attributes']['version'], st)
    if st == 'VALID' and (not BEKLE or b['attributes']['version'] == BEKLE): break
    time.sleep(30)
else: print('Derleme işlenmedi'); sys.exit(1)
FORCE = len(sys.argv) > 2 and sys.argv[2] == 'force'  # aynı derlemeyle yeniden gönder
if cur and cur['id'] == b['id'] and not FORCE: print('Zaten en yeni derleme incelemede.'); sys.exit(0)
# incelemedeki gönderimi iptal et
subs = req('GET', f'/reviewSubmissions?filter[app]={APP}&filter[platform]=IOS&limit=20')['data']
for s in subs:
    if s['attributes']['state'] in ('WAITING_FOR_REVIEW', 'IN_REVIEW', 'UNRESOLVED_ISSUES'):
        print('İptal ediliyor', s['id'], s['attributes']['state'])
        req('PATCH', f"/reviewSubmissions/{s['id']}", {'data': {'type': 'reviewSubmissions', 'id': s['id'], 'attributes': {'canceled': True}}})
for _ in range(60):
    st = ver()['attributes']['appStoreState']; print('Durum', st)
    if st in ('DEVELOPER_REJECTED', 'PREPARE_FOR_SUBMISSION', 'REJECTED', 'METADATA_REJECTED'): break
    time.sleep(20)
else: print('İptal tamamlanmadı'); sys.exit(1)
req('PATCH', f"/appStoreVersions/{v['id']}/relationships/build", {'data': {'type': 'builds', 'id': b['id']}})
print('Derleme bağlandı', b['attributes']['version'])
# açık gönderim varsa kullan, yoksa oluştur
sub = None
for _ in range(10):
    subs = req('GET', f'/reviewSubmissions?filter[app]={APP}&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW&limit=5')['data']
    if subs: sub = subs[0]; break
    canc = req('GET', f'/reviewSubmissions?filter[app]={APP}&filter[platform]=IOS&filter[state]=CANCELING&limit=5')['data']
    if not canc: break
    time.sleep(15)
if not sub:
    sub = req('POST', '/reviewSubmissions', {'data': {'type': 'reviewSubmissions', 'attributes': {'platform': 'IOS'}, 'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']
items = req('GET', f"/reviewSubmissions/{sub['id']}/items")['data']
if not items:
    req('POST', '/reviewSubmissionItems', {'data': {'type': 'reviewSubmissionItems', 'relationships': {'reviewSubmission': {'data': {'type': 'reviewSubmissions', 'id': sub['id']}}, 'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': v['id']}}}}})
req('PATCH', f"/reviewSubmissions/{sub['id']}", {'data': {'type': 'reviewSubmissions', 'id': sub['id'], 'attributes': {'submitted': True}}})
time.sleep(10); print('Gönderildi. Durum:', ver()['attributes']['appStoreState'])
