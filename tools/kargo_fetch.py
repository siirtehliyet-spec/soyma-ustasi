import json,os,sys,time,urllib.request,urllib.parse
urls=json.loads(os.environ.get('URLS') or '{}')
os.makedirs('kargo/raw',exist_ok=True)
for k,u in urls.items():
    for t in range(3):
        try:
            d=urllib.request.urlopen(u,timeout=120).read();open(f'kargo/raw/kg_{k}.glb','wb').write(d);print('model',k,len(d));break
        except Exception as e: print('model err',k,e);time.sleep(5)
C={'newyork':(40.7540,-73.9900),'london':(51.5135,-0.1340),'paris':(48.8590,2.3580),'tokyo':(35.6600,139.7005),'istanbul':(41.0335,28.9775),'berlin':(52.5200,13.4050)}
import math
for k,(la,lo) in C.items():
    if os.path.exists(f'kargo/raw/{k}.json') and os.path.getsize(f'kargo/raw/{k}.json')>10000: continue
    dLa=0.0045;dLo=0.0045/math.cos(la*math.pi/180)
    bb=','.join(f'{v:.5f}' for v in (la-dLa,lo-dLo,la+dLa,lo+dLo))
    q=f'[out:json][timeout:120];(way["building"]({bb});way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service|pedestrian|primary_link|secondary_link|tertiary_link)$"]({bb});way["leisure"="park"]({bb});way["natural"="water"]({bb});way["landuse"="grass"]({bb}););out body;>;out skel qt;'
    for t in range(6):
        for ep in ['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass.private.coffee/api/interpreter']:
            try:
                req=urllib.request.Request(ep,data=('data='+urllib.parse.quote(q)).encode(),headers={'User-Agent':'kargo-game-dev/1.0'})
                d=urllib.request.urlopen(req,timeout=180).read()
                if len(d)>10000: open(f'kargo/raw/{k}.json','wb').write(d);print('osm',k,len(d));break
            except Exception as e: print('osm err',k,ep,e)
        else:
            time.sleep(20);continue
        break
