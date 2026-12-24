from PIL import Image, ImageFilter, ImageDraw, ImageFont
import numpy as np, cv2, sys
W,H=2304,1728
U='/mnt/user-data/uploads/Downloads/'
dolu=Image.open('/tmp/s2/dolu.jpg').convert('RGB');bos=Image.open(U+'Gemini_Generated_Image_23ca7f45d0a24474.jpeg').convert('RGB');print(bos.size)
dolu,bos=[i.resize((W,H),Image.LANCZOS) for i in (dolu,bos)]
a1=np.array(Image.open('/tmp/adatam.jpg').convert('RGB')).astype(np.uint8)
ox,oy=1960,-1210;P=260
CW,CH=W+ox+2*P,H-oy+2*P
def tuval(s2):
    # deniz: tek renk yumusak gecis
    y=np.linspace(0,1,CH)[:,None,None];c0=np.array([44,112,150.]);c1=np.array([22,88,126.]);C=np.repeat(c0*(1-y)+c1*y,CW,1).astype(np.float32)
    def koy(I,x,y,m):
        m=m[...,None].astype(np.float32);C[y:y+H,x:x+W]=C[y:y+H,x:x+W]*(1-m)+I*m
    def yum(f,kose=False):
        m=np.zeros((H,W),np.float32);m[f:H-f,f:W-f]=1
        if kose: m[int(H*.80):,:int(W*.20)]=1
        m=cv2.GaussianBlur(m,(0,0),f/2.3)
        if kose: # kopru ayagi sert kalsin: kara maskesi
            h=cv2.cvtColor(I2,cv2.COLOR_RGB2HSV);k=((h[...,0]<75)&(h[...,2]>40)).astype(np.uint8);k=cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((25,25)));k[:int(H*.78)]=0;k[:,int(W*.24):]=0
            m=np.maximum(m*1.0,cv2.GaussianBlur(k.astype(np.float32),(0,0),2)) if True else m
            z=np.zeros_like(m);z[:]=m
            yy,xx=np.mgrid[0:H,0:W];
            f2=np.clip(np.minimum(np.minimum(xx,W-xx),np.minimum(yy,H-yy))/(f*1.6),0,1)
            m=np.maximum(np.minimum(m,f2*f2*(3-2*f2)),cv2.GaussianBlur(k.astype(np.float32),(0,0),2))
        return m
    I2=np.array(s2)
    f=110;yy,xx=np.mgrid[0:H,0:W];e=np.clip(np.minimum(np.minimum(xx,W-xx),np.minimum(yy,H-yy))/(f*1.7),0,1);koy(a1.astype(np.float32),P,P-oy,e*e*(3-2*e))
    koy(I2.astype(np.float32),P+ox,P,yum(f,True))
    return Image.fromarray(C.clip(0,255).astype(np.uint8))
A=tuval(bos);B=tuval(dolu);A.save('/tmp/s2/A.jpg',quality=92);B.save('/tmp/s2/B.jpg',quality=92)
fx,fy=P+ox-300,P+1100;B.crop((fx,fy,fx+1300,fy+900)).save('/tmp/s2/kopru.jpg')
w=1500;h=int(CH*w/CW);o=Image.new('RGB',(w,h*2+16),'white');o.paste(A.resize((w,h),Image.LANCZOS),(0,0));o.paste(B.resize((w,h),Image.LANCZOS),(0,h+16));o.save('/tmp/s2/ikinci_saray.jpg',quality=90)
