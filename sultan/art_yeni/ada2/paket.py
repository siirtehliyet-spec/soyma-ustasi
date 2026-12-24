from PIL import Image,ImageFilter
import re,os,json,numpy as np,cv2,shutil,glob
D='/tmp/dev/img/area';A='/tmp/dev/img/ada';K='/tmp/s2/k/'
exec(open('/tmp/s2/oda.py').read().split("X=[")[0].split("os.chdir")[0]) if 0 else None
R='iskele asma kushane2|yildizc musiki yildizh|fener inci buzgol|kizak karhamam sahin|ocak kisbahce saatk|gumus kervan baharat|degirmen hali cadir|hurma kumsaati zumrut|kayik limonluk tavusb|cini carsi golge|saats turkuaz elmas|kuyum gol mantar|ametist kopru1 kopru2|lamba hazine2 kristalk|kopru3 kopru4 kopru5'.split('|')
X=[(0,763),(772,1531),(1541,2304)];tot=0
for i,r in enumerate(R):
    for s,q in (('a',''),('b','_r')):
        im=Image.open(f'{K}s{i+1}{s}.jpg').convert('RGB')
        for (x0,x1),k in zip(X,r.split()):
            p=im.crop((x0,0,x1,1728)).resize((756,1716),Image.LANCZOS)
            if k.startswith('kopru'): p.save(f'/tmp/dev/img/{k}{q}.webp',quality=72,method=6);continue
            p.save(f'{D}/{k}{q}.webp',quality=70,method=6)
            if not q: p.crop((0,186,756,1530)).resize((640,1138),Image.LANCZOS).filter(ImageFilter.GaussianBlur(2.6)).save(f'{D}/{k}_g.webp',quality=62,method=6)
            h=int(756*420/372);p.crop((0,430,756,430+h)).resize((372,420),Image.LANCZOS).save(f'{D}/t{"_r" if q else ""}_{k}.webp',quality=74,method=6)
for f in glob.glob('/tmp/s2/cik/*'):
    n=os.path.basename(f)
    if not n.startswith('z_'): shutil.copy(f,A+'/'+n)
# zemin + tasma arka plani
U,L=300,620
for w in ('bulut','dag','col','sahil','magara'):
    b=cv2.imread(K+w+'_bos.jpg');H,W=b.shape[:2]
    a=np.full((H,W),255,np.float32);f=90
    if w!='x':
        r=np.linspace(0,1,f);r=r*r*(3-2*r);a[:f]*=r[:,None];a[-f:]*=r[::-1][:,None]
    Image.fromarray(np.dstack([b[...,::-1],a.astype(np.uint8)])).save(f'{A}/z_{w}.webp',quality=76,method=6,alpha_quality=60)
    s=cv2.resize(b,(W//4,H//4),interpolation=cv2.INTER_AREA);e=cv2.copyMakeBorder(s,U//4,L//4,0,0,cv2.BORDER_REFLECT_101).astype(np.float32);n=e.shape[0]
    out=e.copy();y=np.arange(n)
    for sg in (6,14,30):
        bl=cv2.GaussianBlur(e,(0,0),sg);d=np.maximum((U//4-y)/(U//4),(y-(U//4+H//4))/(L//4));m=np.clip((d+.08)*(3.2 if sg==6 else 2 if sg==14 else 1.3),0,1)[:,None,None];out=out*(1-m)+bl*m
    dk=np.clip((y-(U//4+H//4))/(L//4),0,1)[:,None,None];out=out*(1-dk*.12)
    Image.fromarray(out.clip(0,255).astype(np.uint8)[...,::-1]).save(f'{A}/e_{w}.webp',quality=70,method=6)
# veri
B=json.load(open('/tmp/s2/bb.json'));WD=['bulut','dag','col','sahil','magara'];O=[];ids=[]
CC=[3,3,3,3,4,4]
def fx(l):
    p=l[1:].split();t=p[0];t=t if t=='*' else 't'+t;k=p[1]
    if k=='glow': v=p[2].split(',');return dict(t=t,k=k,p=[int(z) for z in v[:3]],col=','.join(v[3:]))
    d=dict(t=t,k=k,e=[int(v) for v in p[2].split(',')])
    if len(p)>3: d['n']=int(p[3])
    if len(p)>4: d['col']=p[4]
    return d
for l in open('/tmp/s2/b1.txt').read().splitlines()+open('/tmp/s2/b2.txt').read().splitlines():
    if l[0]=='@':
        q=l[1:].split('|');cur=dict(id=q[0],w=WD.index(q[1])+1,n=[q[2],q[3]],h=1716,pin=[378,672],i=[q[4:6],q[6:8]],t=[],fx=[]);O.append(cur)
    elif l[0]=='~': cur['fx'].append(fx(l))
    else:
        q=l.split('|');j=len(cur['t']);cur['t'].append([q[0],q[1],[[int(v) for v in m.split(',')] for m in q[2].split('/')],q[3],q[4],1 if j%2 and j<5 and not re.search('efendim|Sultanım',q[3]) else 0])
by={}
for a in O: by.setdefault(a['w'],[]).append(a['id'])
print(by)
js="""'use strict';
// 2.-6. saraylar (200-1000. bölüm): bulut, karlı dağ, çöl, sahil, mücevher mağarası. Dosya /tmp/s2/paket.py ile üretilir.
(() => {
  let en = null; try { en = localStorage.getItem('sm_lang'); } catch (e) {} en = en ? en === 'en' : !/^tr/i.test(navigator.language || ''); const L = en ? 1 : 0, C = [3, 3, 3, 3, 4, 4];
  window.PAL_W = [['Ada Sarayı', 'Island Palace'], ['Bulut Sarayı', 'Sky Palace'], ['Karlı Dağ Sarayı', 'Snowy Mountain Palace'], ['Çöl Vahası', 'Desert Oasis'], ['Sahil Sarayı', 'Seaside Palace'], ['Mücevher Mağarası', 'Jewel Cavern']].map(n => n[L]);
  window.PAL_WK = ['', 'bulut', 'dag', 'col', 'sahil', 'magara'];
  const A = %s;
  A.forEach(a => PAL_AREAS.push({ id: a.id, n: a.n[L], w: a.w, h: a.h, pin: a.pin, intro: [[V_, a.i[0][L]], [S_, a.i[1][L]]], tasks: a.t.map((t, i) => ({ id: 't' + (i + 1), n: t[L], c: C[i], m: t[2], a: [], b: [[t[5] ? S_ : V_, t[3 + L]]] })), fx: a.fx }));
})();
const ADA_B2 = %s;
"""%(json.dumps(O,ensure_ascii=False,separators=(',',':')),json.dumps(B,separators=(',',':')))
open('/tmp/dev/js/palace_data2.js','w').write(js);print(len(js),len(O));json.dump([a['id'] for a in O],open('/tmp/s2/ids.json','w'))
