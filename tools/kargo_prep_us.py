"""ABD şehirleri: kargo/raw/*.json (OSM) -> kargo/www/data/*.json, cities.json güncellenir. Repo kökünden çalıştır."""
import json,math,random,os
W={'motorway':14,'trunk':13,'primary':12,'secondary':10,'tertiary':9,'residential':7,'unclassified':7,'living_street':6,'service':5,'pedestrian':6,'primary_link':8,'secondary_link':7,'tertiary_link':7}
# 4+ yaş sınırı: bu tür işletmeler tabela/teslimat adresi olmaz
BAD={'stripclub','nightclub','cannabis','casino','gambling','tobacco','e-cigarette','alcohol','erotic','brothel','weapons','hookah_lounge','bar','pub','swingerclub','love_hotel','adult_gaming_centre','betting','lottery','wine','toilets','parking','parking_space','bench','waste_basket','vending_machine'}
R=480
cs=json.load(open('tools/kargo_cities.json'))
for c in cs:
    if not c.get('us') or c['k']=='newyork':continue
    k=c['k'];f=f'kargo/raw/{k}.json'
    if not os.path.exists(f):print('YOK',k);continue
    E=json.load(open(f))['elements'];la,lo=c['lat'],c['lon'];rnd=random.Random(k)
    N={e['id']:(e['lon'],e['lat']) for e in E if e['type']=='node'}
    kx=111320*math.cos(la*math.pi/180);P=lambda n:(round((N[n][0]-lo)*kx,1),round(-(N[n][1]-la)*110540,1))
    o={q:[] for q in('b','r_','g','w','bs','ts','lp','tr','poi')}
    for e in E:
        t=e.get('tags',{})
        if e['type']=='node':
            if not t:continue
            x,z=P(e['id'])
            if max(abs(x),abs(z))>R+20:continue
            h=t.get('highway')
            if h=='bus_stop':o['bs'].append([x,z,t.get('name','')])
            elif h=='traffic_signals':o['ts'].append([x,z])
            elif h=='street_lamp':o['lp'].append([x,z])
            elif t.get('natural')=='tree':o['tr'].append([x,z])
        pts=[P(n) for n in e.get('nodes',[]) if n in N] if e['type']=='way' else [(x,z)]
        if not pts:continue
        ty=t.get('shop') or t.get('amenity') or t.get('tourism')
        if t.get('name') and ty and ty not in BAD:
            q=set(pts);mx=sum(p[0] for p in q)/len(q);mz=sum(p[1] for p in q)/len(q)
            if max(abs(mx),abs(mz))<=R:o['poi'].append([round(mx,1),round(mz,1),t['name'],ty])
        if e['type']!='way' or len(pts)<2:continue
        if 'highway' in t:
            if t.get('tunnel') in('yes','building_passage') or str(t.get('layer','0')).startswith('-') or t.get('area')=='yes' or t.get('indoor')=='yes':continue
            run=[]   # alan dışına taşan yolu kes
            for p in pts+[(9e9,0)]:
                if max(abs(p[0]),abs(p[1]))<=R+60:run.append(p)
                else:
                    if len(run)>1:o['r_'].append({'p':[v for q in run for v in q],'w':W.get(t['highway'],6),'c':t['highway'],'n':t.get('name',''),'o':1 if t.get('oneway') in('yes','1') else 0})
                    run=[]
            continue
        if any(max(abs(p[0]),abs(p[1]))>R+60 for p in pts) and 'building' in t:continue
        if pts[0]==pts[-1]:pts=pts[:-1]
        if len(pts)<3:continue
        fl=[v for p in pts for v in p]
        if 'building' in t and t.get('location')!='underground':
            ar=abs(sum(pts[i][0]*pts[(i+1)%len(pts)][1]-pts[(i+1)%len(pts)][0]*pts[i][1] for i in range(len(pts))))/2
            if ar<12:continue
            h=None
            try:h=float(str(t.get('height','')).replace('m','').strip())
            except ValueError:pass
            if not h:
                try:h=float(t['building:levels'])*3.3+1
                except(KeyError,ValueError):h={'house':7,'detached':7,'garage':3.5,'shed':3,'roof':4.3,'church':18}.get(t['building'],rnd.choice([7,9,12,12,15,18]) if ar<900 else rnd.choice([12,15,18,21,24]))
            b={'p':fl,'h':round(max(3,min(h,320)),1)}
            if t['building']=='roof':b['r']=1
            o['b'].append(b)
        elif t.get('leisure') in('park','garden') or t.get('landuse')=='grass':o['g'].append(fl)
        elif t.get('natural')=='water':o['w'].append(fl)
    json.dump({'k':k,'name':c['name'],'sub':c['sub'],'r':R,**o},open(f'kargo/www/data/{k}.json','w'),ensure_ascii=False,separators=(',',':'))
    dr=[r for r in o['r_'] if r['c'] not in('pedestrian','service')]
    print(k,{q:len(v) for q,v in o.items()},'sürülebilir',len(dr),round(os.path.getsize(f'kargo/www/data/{k}.json')/1024),'KB')
us=[c for c in cs if c.get('us')];rest=[c for c in cs if not c.get('us')]
json.dump([{'k':c['k'],'name':c['name'],'sub':c['sub'],'tr':c.get('tr',0),**({'us':1} if c.get('us') else {})} for c in us+rest if os.path.exists(f"kargo/www/data/{c['k']}.json")],open('kargo/www/data/cities.json','w'),ensure_ascii=False)
