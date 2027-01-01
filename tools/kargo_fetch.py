import json,os,time,math,urllib.request,urllib.parse
UA={'User-Agent':'parcel-rush-game-dev/1.1'}
CITIES=json.load(open('tools/kargo_cities.json'))
os.makedirs('kargo/raw',exist_ok=True)
def geocode(q):
    u='https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+urllib.parse.quote(q)
    d=json.loads(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read());time.sleep(1.2)
    return (float(d[0]['lat']),float(d[0]['lon'])) if d else None
centers={}
for c in CITIES:
    k=c['k']
    try: ll=geocode(c['q']) if c.get('q') else None
    except Exception as e: print('geo err',k,e);ll=None
    if not ll: ll=(c['lat'],c['lon'])
    centers[k]=ll;print('center',k,ll)
    out=f'kargo/raw/{k}.json'
    if os.path.exists(out) and os.path.getsize(out)>10000 and not os.environ.get('FORCE'): continue
    la,lo=ll;dLa=0.0045;dLo=0.0045/math.cos(la*math.pi/180)
    bb=','.join(f'{v:.5f}' for v in (la-dLa,lo-dLo,la+dLa,lo+dLo))
    q=(f'[out:json][timeout:150];(way["building"]({bb});way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|service|pedestrian|primary_link|secondary_link|tertiary_link)$"]({bb});'
       f'way["leisure"~"^(park|garden)$"]({bb});way["natural"="water"]({bb});way["landuse"="grass"]({bb});way["man_made"~"^(tower|minaret)$"]({bb});'
       f'node["highway"~"^(bus_stop|traffic_signals|street_lamp)$"]({bb});node["natural"="tree"]({bb});node["name"]["shop"]({bb});node["name"]["amenity"]({bb});node["name"]["tourism"]({bb});'
       f'way["name"]["amenity"]({bb});way["name"]["tourism"]({bb});way["name"]["shop"]({bb}););out body;>;out skel qt;')
    ok=False
    for t in range(6):
        for ep in ['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass.private.coffee/api/interpreter']:
            try:
                d=urllib.request.urlopen(urllib.request.Request(ep,data=('data='+urllib.parse.quote(q)).encode(),headers=UA),timeout=200).read()
                if len(d)>10000: open(out,'wb').write(d);print('osm',k,len(d));ok=True;break
            except Exception as e: print('osm err',k,ep,e)
        if ok:break
        time.sleep(20)
json.dump(centers,open('kargo/raw/centers.json','w'),indent=1)
