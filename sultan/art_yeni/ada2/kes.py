import cv2,numpy as np,json,os
from skimage.segmentation import felzenszwalb
from PIL import Image
os.chdir('/tmp/s2/k')
O='/tmp/s2/cik';os.makedirs(O,exist_ok=True)
# kaba kutular (576x432 olcekte): x0,y0,x1,y1
K={
'bulut':{'iskele':(28,188,152,302),'asma':(100,105,238,212),'kushane2':(378,222,490,312),'yildizc':(258,295,378,385),'musiki':(466,140,540,238),'yildizh':(376,50,482,145),'fener':(230,14,290,130),'inci':(224,122,408,268)},
'dag':{'buzgol':(92,220,182,300),'kizak':(248,280,376,372),'karhamam':(376,250,512,345),'sahin':(472,115,540,258),'ocak':(360,72,466,182),'kisbahce':(100,130,210,212),'saatk':(214,14,284,146),'gumus':(228,125,406,268)},
'col':{'kervan':(124,120,288,212),'baharat':(140,215,270,310),'degirmen':(226,320,348,425),'hali':(50,172,152,262),'cadir':(300,270,430,365),'hurma':(414,210,560,318),'kumsaati':(282,18,346,120),'zumrut':(298,105,468,250)},
'sahil':{'kayik':(236,292,372,420),'limonluk':(108,218,268,322),'tavusb':(376,212,502,316),'cini':(54,126,182,222),'carsi':(144,76,256,168),'golge':(400,98,516,200),'saats':(320,12,374,118),'turkuaz':(226,130,400,258)},
'magara':{'elmas':(120,84,232,188),'kuyum':(134,170,222,292),'gol':(236,306,376,412),'mantar':(0,170,122,300),'lamba':(406,268,542,392),'hazine2':(446,140,566,254),'kristalk':(350,10,404,158),'ametist':(234,130,410,304)}}
S=4.0;H,W=1728,2304;BB={};AD=[]
for w,G in K.items():
    a=cv2.imread(w+'_dolu.jpg');b=cv2.imread(w+'_bos.jpg')
    d=cv2.GaussianBlur(cv2.absdiff(a,b).max(2),(0,0),5).astype(np.float32)
    M=(d>17).astype(np.uint8);M=cv2.morphologyEx(M,cv2.MORPH_CLOSE,np.ones((21,21),np.uint8))
    # her pikseli kutu icinde en yakin binaya ver
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);best=np.full((H,W),1e9,np.float32);lab=np.full((H,W),-1,np.int8);ks=list(G)
    for i,k in enumerate(ks):
        x0,y0,x1,y1=[v*S for v in G[k]];cx,cy=(x0+x1)/2,(y0+y1)/2
        q=np.maximum(abs(xx-cx)/((x1-x0)/2),abs(yy-cy)/((y1-y0)/2));u=(q<1)&(q<best);best[u]=q[u];lab[u]=i
    full=b.astype(np.float32)
    for i,k in enumerate(ks):
        m=((lab==i)&(M>0)).astype(np.uint8);n,L,st,_=cv2.connectedComponentsWithStats(m)
        big=st[1:,4].max();keep=np.isin(L,[j for j in range(1,n) if st[j,4]>max(900,big*.006)]).astype(np.uint8)
        # delikleri doldur
        c,_=cv2.findContours(keep,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=np.zeros_like(keep);cv2.drawContours(f,c,-1,1,-1)
        f=cv2.dilate(f,np.ones((5,5),np.uint8));ys,xs=np.where(f);x0,x1,y0,y1=max(0,xs.min()-4),min(W,xs.max()+5),max(0,ys.min()-4),min(H,ys.max()+5)
        fa=cv2.GaussianBlur(f.astype(np.float32),(0,0),2.2)[y0:y1,x0:x1];fa=np.clip(fa*1.25-.1,0,1)
        A=a[y0:y1,x0:x1];al=(fa*255).astype(np.uint8)
        im=Image.fromarray(np.dstack([A[...,::-1],al]));im.save(f'{O}/{k}.webp',quality=86,method=6,alpha_quality=80)
        full[y0:y1,x0:x1]=full[y0:y1,x0:x1]*(1-fa[...,None])+A*fa[...,None]
        # parcalar
        sm=cv2.resize(A,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);seg=felzenszwalb(cv2.bilateralFilter(sm,9,40,9),scale=260,sigma=.8,min_size=260)
        seg=cv2.resize(seg.astype(np.int32).astype(np.float32),(A.shape[1],A.shape[0]),interpolation=cv2.INTER_NEAREST).astype(np.int32)
        F=fa>.02;hh,ww=F.shape;gy,gx=np.mgrid[0:hh,0:ww];ids=np.unique(seg[F]);T=[]
        for s in ids:
            q=(seg==s)&F;ar=q.sum();T.append((gy[q].mean()*.6+np.percentile(gy[q],92)*.4,s,ar,gx[q].mean()))
        T.sort(reverse=True);tot=sum(t[2] for t in T);ac=0;P=np.zeros((hh,ww),np.uint8);par={}
        for t in T:
            p=min(6,1+int((ac+t[2]*.5)/tot*6));ac+=t[2];par.setdefault(p,[]).append(t)
        for p in range(1,7):
            if p not in par: # bos kalmasin: en kalabaliktan al
                j=max(par,key=lambda z:len(par[z]));v=par[j]
                if len(v)>1: h=len(v)//2; par[p]=v[h:];par[j]=v[:h]
        par={i+1:v for i,(p,v) in enumerate(sorted(par.items(),key=lambda z:-np.mean([t[0] for t in z[1]])))}
        for p,v in par.items():
            v=sorted(v,key=lambda t:t[3]);tt=sum(t[2] for t in v);nn=min(3,len(v));c=0
            for t in v: P[(seg==t[1])&F]=p*10+min(nn-1,int((c+t[2]*.5)/tt*nn));c+=t[2]
        Image.fromarray(P).save(f'{O}/p_{k}.png',optimize=True)
        BB[k]=dict(x=int(x0),y=int(y0),w=int(x1-x0),h=int(y1-y0));print(w,k,BB[k],len(ids),{p:len(v) for p,v in par.items()},os.path.getsize(f'{O}/{k}.webp')//1024)
    e=cv2.absdiff(full.clip(0,255).astype(np.uint8),a).mean();print(w,'yeniden kurulan fark',round(float(e),2))
    AD.append(cv2.resize(full.clip(0,255).astype(np.uint8),(1152,864)))
    z=Image.fromarray(b[...,::-1]);z.save(f'{O}/z_{w}.webp',quality=80,method=6);print(os.path.getsize(f'{O}/z_{w}.webp')//1024,'KB zemin')
json.dump(BB,open('/tmp/s2/bb.json','w'))
