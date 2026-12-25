# yeni cizimler: mozaik sayfalari (2x2), tas sirasi (3), dikey arka planlar
import numpy as np,sys
from PIL import Image,ImageFilter
from scipy import ndimage as nd
O='/tmp/ott/www/img/'
def moz(p,n):
    i=np.asarray(Image.open(p).convert('RGB'));k=max(1,i.shape[0]//1024);L,_=nd.label(nd.binary_opening(i[::k,::k].max(2)>45,iterations=3))
    B=[s for s in nd.find_objects(L) if s[0].stop-s[0].start>250 and s[1].stop-s[1].start>250];B.sort(key=lambda s:((s[0].start+s[0].stop)//2>i.shape[0]//k//2,s[1].start));assert len(B)==4,(p,len(B))
    for s,a in zip(B,n):Image.fromarray(i[s[0].start*k+4:s[0].stop*k-4,s[1].start*k+4:s[1].stop*k-4]).resize((900,900),Image.LANCZOS).save(O+f'm{a}.webp',quality=84,method=6)
    print(p,i.shape,n)
def tas(p,n):
    i=np.asarray(Image.open(p).convert('RGB'));L,_=nd.label(nd.binary_opening(i.max(2)>38,iterations=3));B=sorted([s for s in nd.find_objects(L) if s[0].stop-s[0].start>i.shape[0]*.12 and s[1].stop-s[1].start>i.shape[1]*.12],key=lambda s:s[1].start);assert len(B)==3,len(B)
    for s,a in zip(B,n):
        cy,cx=(s[0].start+s[0].stop)/2,(s[1].start+s[1].stop)/2;h=max(s[0].stop-s[0].start,s[1].stop-s[1].start)/2+1;c=Image.fromarray(i).crop((int(cx-h),int(cy-h),int(cx+h),int(cy+h)));m=nd.binary_fill_holes(nd.binary_opening(np.asarray(c).max(2)>30,iterations=2));m=Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1.6));c.putalpha(m);c.resize((200,200),Image.LANCZOS).save(O+a+'.webp',quality=92,method=6)
def arka(p,n):
    im=Image.open(p).convert('RGB');w=round(im.height*9/16);x=max(0,(im.width-w)//2);im.crop((x,0,x+min(w,im.width),im.height)).resize((1080,1920),Image.LANCZOS).save(O+n+'.webp',quality=82,method=6);print(p,im.size,n)
