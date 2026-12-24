import cv2,numpy as np
from PIL import Image
K='/tmp/s2/k/';A='/tmp/dev/img/ada';U,L=75,155
for w,bt in (('bulut',50),('dag',46),('col',40),('sahil',26),('magara',40)):
    b=cv2.imread(K+w+'_bos.jpg');H,W=b.shape[:2];s=cv2.resize(b,(W//4,H//4),interpolation=cv2.INTER_AREA);h=s.shape[0]
    B=s[h-bt:];R=[B[::-1],B]*6;alt=np.vstack(R)[:L];tb=60;T=s[:tb];ust=np.vstack([T,T[::-1]]*3)[-U:]
    e=np.vstack([ust,s,alt]).astype(np.float32);n=len(e);y=np.arange(n);out=e.copy()
    for sg,kk in ((7,3.2),(16,2),(34,1.3)):
        # yalniz tasma bolgesini kendi icinde bulaniklastir
        bl=cv2.GaussianBlur(e,(0,0),sg);ab=cv2.GaussianBlur(np.vstack([alt[::-1],alt]).astype(np.float32),(0,0),sg)[L:];bl[U+h:]=ab
        d=np.maximum((U-y)/U,(y-(U+h))/L);m=np.clip((d+.05)*kk,0,1)[:,None,None];out=out*(1-m)+bl*m
    dk=np.clip((y-(U+h))/L,0,1)[:,None,None];out*=1-dk*.14
    Image.fromarray(out.clip(0,255).astype(np.uint8)[...,::-1]).save(f'{A}/e_{w}.webp',quality=70,method=6)
