import os, sys, time, jwt, requests
KID, ISS, P8 = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID'], os.environ['ASC_KEY_P8']
B = 'https://api.appstoreconnect.apple.com/v1'
def tok(): return jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID})
def get(p): r = requests.get(B + p, headers={'Authorization': 'Bearer ' + tok()}); return r.json()
for bid in sys.argv[1:]:
    apps = get(f'/apps?filter[bundleId]={bid}').get('data', [])
    if not apps: print('YOK', bid); continue
    app = apps[0]['id']; print('=== APP', bid, app)
    res = get(f'/apps/{app}/betaFeedbackCrashSubmissions?limit=4&sort=-createdDate')
    if 'errors' in res: print(res['errors']); continue
    for c in res.get('data', []):
        a = c['attributes']; print('--- CRASH', a.get('createdDate'), a.get('deviceModel'), a.get('osVersion'), a.get('appPlatform'), 'yorum:', a.get('comment'))
        lg = get(f"/betaFeedbackCrashSubmissions/{c['id']}/crashLog")
        txt = (lg.get('data') or {}).get('attributes', {}).get('logText', '') or str(lg)[:500]
        lines = txt.splitlines(); out = []
        for i, l in enumerate(lines):
            if any(k in l for k in ('Exception Type', 'Exception Reason', 'Termination', 'Crashed:', 'Last Exception', 'Application Specific')): out += lines[i:i+25]
        print('\n'.join(out[:160]) or '\n'.join(lines[:120]))
