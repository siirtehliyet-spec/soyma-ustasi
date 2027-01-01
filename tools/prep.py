import json,math,random,os
CITIES=json.load(open('/home/claude/soyma-ustasi/tools/kargo_cities.json'))
CEN=json.load(open('/home/claude/soyma-ustasi/kargo/raw/centers.json'))
W={'motorway':14,'trunk':13,'primary':12,'secondary':10,'tertiary':9,'residential':7,'unclassified':7,'living_street':6,'service':5,'pedestrian':6,'primary_link':8,'secondary_link':7,'tertiary_link':7}
R=480;index=[]
for c in CITIES:
    k=c['k'];fn=f'/home/claude/soyma-ustasi/kargo/raw/{k}.json'
    if not os.path.exists(fn):print('missing',k);continue
    d=json.load(open(fn));la,lo=CEN.get(k,(c['lat'],c['lon']))
    N={e['id']:(e['lon'],e['lat']) for e in d['elements'] if e['type']=='node' and 'lat' in e}
    kx=111320*math.cos(la*math.pi/180);ky=110540
    P=lambda lon,lat:(round((lon-lo)*kx,1),round(-(lat-la)*ky,1))
    B=[];Rd=[];G=[];Wt=[];stops=[];sig=[];lamps=[];trees=[];poi=[]
    rnd=random.Random(k);inb=lambda x,z:abs(x)<R+60 and abs(z)<R+60
    for e in d['elements']:
        t=e.get('tags',{})
        if e['type']=='node' and t:
            x,z=P(e['lon'],e['lat'])
            if not inb(x,z):continue
            hw=t.get('highway')
            if hw=='bus_stop':stops.append([x,z,t.get('name','')])
            elif hw=='traffic_signals':sig.append([x,z])
            elif hw=='street_lamp':lamps.append([x,z])
            elif t.get('natural')=='tree':trees.append([x,z])
            elif t.get('name') and not t.get('brand') and not t.get('brand:wikidata') and (t.get('shop') or t.get('amenity') or t.get('tourism')):poi.append([x,z,t['name'],t.get('shop') or t.get('amenity') or t.get('tourism')])
            continue
        if e['type']!='way':continue
        nd=[n for n in e['nodes'] if n in N]
        if len(nd)<2:continue
        pts=[P(*N[n]) for n in nd]
        if max(abs(v) for p in pts for v in p)>R+60:continue
        if t.get('name') and not t.get('brand') and (t.get('amenity') or t.get('tourism') or t.get('shop')):
            cx=sum(p[0] for p in pts)/len(pts);cz=sum(p[1] for p in pts)/len(pts);poi.append([round(cx,1),round(cz,1),t['name'],t.get('amenity') or t.get('tourism') or t.get('shop')])
        if 'building' in t and len(pts)>=4:
            h=None
            try:h=float(str(t.get('height','')).replace('m','').strip())
            except:pass
            if not h:
                try:h=float(t.get('building:levels'))*3.3+1
                except:h=None
            mosque=t.get('building')=='mosque' or (t.get('amenity')=='place_of_worship' and t.get('religion')=='muslim')
            if not h:h={'house':7,'detached':7,'garage':3.5,'shed':3,'roof':4,'church':22,'cathedral':40,'mosque':14}.get(t['building'],rnd.choice([9,12,15,18,21,24]))
            h=max(3,min(h,320))
            if pts[0]==pts[-1]:pts=pts[:-1]
            if len(pts)<3:continue
            area=0.5*sum(pts[i][0]*pts[(i+1)%len(pts)][1]-pts[(i+1)%len(pts)][0]*pts[i][1] for i in range(len(pts)))
            if abs(area)<12:continue
            b={'p':[v for p in pts for v in p],'h':round(h,1)}
            if mosque and abs(area)>120:b['m']=1
            if t.get('building')=='roof':b['r']=1
            B.append(b)
        elif 'highway' in t:
            hw=t['highway'];w=W.get(hw,6)
            try:
                ln=int(t.get('lanes',0))
                if ln: w=max(w,min(ln*3.3,20))
            except:pass
            Rd.append({'p':[v for p in pts for v in p],'w':w,'c':hw,'n':t.get('name',''),'o':1 if t.get('oneway')=='yes' else 0})
        elif t.get('leisure') in ('park','garden') or t.get('landuse')=='grass':
            if pts[0]==pts[-1]:pts=pts[:-1]
            if len(pts)>=3:G.append([v for p in pts for v in p])
        elif t.get('natural')=='water':
            if pts[0]==pts[-1]:pts=pts[:-1]
            if len(pts)>=3:Wt.append([v for p in pts for v in p])
        elif t.get('man_made') in ('tower','minaret') and len(pts)>=3:
            cx=sum(p[0] for p in pts)/len(pts);cz=sum(p[1] for p in pts)/len(pts)
            B.append({'p':[v for p in pts for v in p],'h':float(t.get('height',30) or 30) if str(t.get('height','30')).replace('.','',1).isdigit() else 30,'t':1})
    trees=trees[:900];lamps=lamps[:900]
    json.dump({'k':k,'name':c['name'],'sub':c['sub'],'r':R,'b':B,'r_':Rd,'g':G,'w':Wt,'bs':stops,'ts':sig,'lp':lamps,'tr':trees,'poi':poi},open(f'www/data/{k}.json','w'),separators=(',',':'),ensure_ascii=False)
    index.append({'k':k,'name':c['name'],'sub':c['sub'],'tr':c.get('tr',0)})
    print(k,'b',len(B),'r',len(Rd),'stops',len(stops),'sig',len(sig),'trees',len(trees),'poi',len(poi),'mosq',sum(1 for b in B if b.get('m')))
json.dump(index,open('www/data/cities.json','w'),ensure_ascii=False)
