import json,math,sys,random
CITIES={'newyork':('New York','USA',40.7540,-73.9900),'london':('London','UK',51.5135,-0.1340),'paris':('Paris','France',48.8590,2.3580),'tokyo':('Tokyo','Japan',35.6600,139.7005),'istanbul':('Istanbul','Türkiye',41.0335,28.9775),'berlin':('Berlin','Germany',52.5200,13.4050)}
W={'motorway':14,'trunk':13,'primary':12,'secondary':10,'tertiary':9,'residential':7,'unclassified':7,'living_street':6,'service':5,'pedestrian':6,'primary_link':8,'secondary_link':7,'tertiary_link':7}
R=480
for k,(name,country,la,lo) in CITIES.items():
    d=json.load(open(f'/home/claude/soyma-ustasi/kargo/raw/{k}.json'))
    N={e['id']:(e['lon'],e['lat']) for e in d['elements'] if e['type']=='node'}
    kx=111320*math.cos(la*math.pi/180);ky=110540
    P=lambda n:(round((N[n][0]-lo)*kx,1),round(-(N[n][1]-la)*ky,1))
    B=[];Rd=[];G=[];Wt=[]
    rnd=random.Random(k)
    for e in d['elements']:
        if e['type']!='way':continue
        t=e.get('tags',{});nd=[n for n in e['nodes'] if n in N]
        if len(nd)<2:continue
        pts=[P(n) for n in nd]
        if max(abs(x) for p in pts for x in p)>R+60:continue
        if 'building' in t and len(pts)>=4:
            h=None
            try:h=float(str(t.get('height','')).replace('m','').strip())
            except:pass
            if not h:
                try:h=float(t.get('building:levels'))*3.3+1
                except:h=None
            if not h:h={'house':7,'detached':7,'garage':3.5,'shed':3,'roof':4,'church':22,'cathedral':40}.get(t['building'],rnd.choice([12,15,18,21,24,27]))
            h=max(3,min(h,320))
            if pts[0]==pts[-1]:pts=pts[:-1]
            if len(pts)<3:continue
            area=0.5*sum(pts[i][0]*pts[(i+1)%len(pts)][1]-pts[(i+1)%len(pts)][0]*pts[i][1] for i in range(len(pts)))
            if abs(area)<12:continue
            B.append({'p':[c for p in pts for c in p],'h':round(h,1)})
        elif 'highway' in t:
            hw=t['highway']
            Rd.append({'p':[c for p in pts for c in p],'w':W.get(hw,6),'c':hw,'n':t.get('name',''),'o':1 if t.get('oneway')=='yes' else 0})
        elif t.get('leisure')=='park' or t.get('landuse')=='grass':
            if pts[0]==pts[-1]:pts=pts[:-1]
            if len(pts)>=3:G.append([c for p in pts for c in p])
        elif t.get('natural')=='water':
            if pts[0]==pts[-1]:pts=pts[:-1]
            if len(pts)>=3:Wt.append([c for p in pts for c in p])
    # drivable roads only (exclude pedestrian)
    json.dump({'k':k,'name':name,'country':country,'lat':la,'lon':lo,'r':R,'b':B,'r_':Rd,'g':G,'w':Wt},open(f'www/data/{k}.json','w'),separators=(',',':'))
    print(k,len(B),len(Rd),len(G),len(Wt))
