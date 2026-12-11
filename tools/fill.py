import json,math,random,glob,os
def pip(x,z,p):
    c=False;n=len(p)//2;j=n-1
    for i in range(n):
        xi,zi,xj,zj=p[i*2],p[i*2+1],p[j*2],p[j*2+1]
        if ((zi>z)!=(zj>z)) and (x<(xj-xi)*(z-zi)/(zj-zi+1e-12)+xi):c=not c
        j=i
    return c
def segd(px,pz,ax,az,bx,bz):
    dx,dz=bx-ax,bz-az;l2=dx*dx+dz*dz or 1;t=max(0,min(1,((px-ax)*dx+(pz-az)*dz)/l2));return math.hypot(px-ax-dx*t,pz-az-dz*t)
for fn in glob.glob('www/data/*.json'):
    if fn.endswith('cities.json'):continue
    d=json.load(open(fn));k=d['k'];tr=fn.split('/')[-1][:-5] not in ('newyork','london','paris','tokyo','berlin')
    rnd=random.Random(k);G={};GC=20
    def gadd(poly,i):
        xs=poly[0::2];zs=poly[1::2]
        for a in range(int(math.floor(min(xs)/GC)),int(math.floor(max(xs)/GC))+1):
            for b in range(int(math.floor(min(zs)/GC)),int(math.floor(max(zs)/GC))+1):G.setdefault((a,b),[]).append(i)
    polys=[b['p'] for b in d['b']]
    for i,p in enumerate(polys):gadd(p,i)
    RG={}
    roads=[r for r in d['r_']]
    for ri,r in enumerate(roads):
        p=r['p']
        for i in range(0,len(p)-2,2):
            for a in range(int(math.floor(min(p[i],p[i+2])/GC))-1,int(math.floor(max(p[i],p[i+2])/GC))+2):
                for b in range(int(math.floor(min(p[i+1],p[i+3])/GC))-1,int(math.floor(max(p[i+1],p[i+3])/GC))+2):RG.setdefault((a,b),[]).append((ri,i))
    def near_road(x,z):
        for (ri,i) in RG.get((int(math.floor(x/GC)),int(math.floor(z/GC))),[]):
            r=roads[ri];p=r['p']
            if segd(x,z,p[i],p[i+1],p[i+2],p[i+3])<r['w']/2+3.2:return True
        return False
    def in_bld(x,z):
        for i in G.get((int(math.floor(x/GC)),int(math.floor(z/GC))),[]):
            if pip(x,z,polys[i]):return True
        return False
    added=0;R=d['r']
    for r in roads:
        if r['c'] in ('service','pedestrian') or r['w']<6:continue
        p=r['p'];n=len(p)//2
        for i in range(n-1):
            x0,z0,x1,z1=p[i*2],p[i*2+1],p[i*2+2],p[i*2+3];L=math.hypot(x1-x0,z1-z0)
            if L<12:continue
            ux,uz=(x1-x0)/L,(z1-z0)/L;nx,nz=-uz,ux
            for side in (1,-1):
                t=6
                while t<L-6:
                    w=rnd.uniform(9,16);dep=rnd.uniform(9,15);off=r['w']/2+3.6
                    cx,cz=x0+ux*(t+w/2),z0+uz*(t+w/2)
                    a=(cx-ux*w/2+nx*side*off,cz-uz*w/2+nz*side*off);b=(cx+ux*w/2+nx*side*off,cz+uz*w/2+nz*side*off)
                    c=(b[0]+nx*side*dep,b[1]+nz*side*dep);dd=(a[0]+nx*side*dep,a[1]+nz*side*dep)
                    pts=[a,b,c,dd];mid=(sum(q[0] for q in pts)/4,sum(q[1] for q in pts)/4)
                    samples=pts+[mid,((a[0]+b[0])/2,(a[1]+b[1])/2),((c[0]+dd[0])/2,(c[1]+dd[1])/2)]
                    ok=t+w<L-4 and all(abs(q[0])<R+40 and abs(q[1])<R+40 for q in pts) and not any(in_bld(*q) for q in samples) and not any(near_road(*q) for q in samples)
                    if ok:
                        h=round(rnd.choice([7,10,13,16,19]) if tr else rnd.choice([9,12,15,18,21,24]),1)
                        poly=[round(v,1) for q in (pts if side==1 else pts[::-1]) for v in q]
                        d['b'].append({'p':poly,'h':h,'f':1});polys.append(poly);gadd(poly,len(polys)-1);added+=1
                    t+=w+rnd.uniform(.5,2.5)
    json.dump(d,open(fn,'w'),separators=(',',':'),ensure_ascii=False)
    print(k,'added',added,'total',len(d['b']))
