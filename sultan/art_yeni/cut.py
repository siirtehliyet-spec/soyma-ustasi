import glob,numpy as np
from PIL import Image
from scipy import ndimage as nd
D=glob.glob('/tmp/claude-tool-results/*/')[0]
def L(k): return Image.open(glob.glob(D+f'*{k}*')[0]).convert('RGB')
def key(im,holes=True):
    a=np.asarray(im).astype(np.float32);mn=a.min(2);bgm=mn>=236
    lb,n=nd.label(bgm);e=set(np.unique(np.r_[lb[0],lb[-1],lb[:,0],lb[:,-1]]))-{0}
    bg=np.isin(lb,list(e))
    if holes:
        for i in range(1,n+1):
            if i in e: continue
            m=lb==i
            if m.sum()>900 and a[m].mean()>252: bg|=m
    fg=~bg
    # kenar: beyazla karismis ince halka -> alfa hesapla
    d=nd.distance_transform_edt(fg);inner=d>3
    idx=nd.distance_transform_edt(~inner,return_distances=False,return_indices=True)
    C=a[idx[0],idx[1]];num=((255-a)*(255-C)).sum(2);den=((255-C)**2).sum(2)+1e-3
    al=np.clip(num/den,0,1);al[inner]=1;al[bg]=0;al=nd.median_filter(al,5);al[al<.2]=0;al=nd.gaussian_filter(al,.7)
    rgb=np.where(inner[...,None],a,C)
    return Image.fromarray(np.dstack([rgb,al*255]).clip(0,255).astype(np.uint8))
def cells(im,cols,rows,holes=True,big=2):
    im=im.resize((im.width*big,im.height*big),Image.LANCZOS);k=key(im,holes);w,h=k.width//cols,k.height//rows;o=[]
    for r in range(rows):
        for c in range(cols):
            q=k.crop((c*w,r*h,c*w+w,r*h+h));al=np.asarray(q)[...,3];lb,n=nd.label(al>40);sz=nd.sum(al>40,lb,range(1,n+1));keep=np.isin(lb,[i+1 for i,s in enumerate(sz) if s>250]);keep=nd.binary_dilation(keep,iterations=3)
            Q=np.array(q);Q[...,3]=np.where(keep,Q[...,3],0);q=Image.fromarray(Q);q=q.crop(q.getbbox());s=max(q.size);z=Image.new('RGBA',(s,s));z.paste(q,((s-q.width)//2,(s-q.height)//2));o.append(z.resize((256,256),Image.LANCZOS))
    return o
import os
for t,k in [('A','albz78'),('B','nxum55'),('C','w9u4wd')]:
    os.makedirs(t,exist_ok=True)
    im=L(k); p=im.load()
    a=np.array(im)
    # imlec lekesi: hucre aralarindaki bos bolgeler beyaz
    a[285:368]=255;im=Image.fromarray(a)
    for i,x in enumerate(cells(im,3,2)): x.save(f'{t}/p{i}.png')
os.makedirs('ortak',exist_ok=True)
top=L('yf0oma').crop((46,18,1114,318))
for n,x in zip(['rh','bomb','light','t_carpet'],cells(top,4,1,False)): x.save(f'ortak/{n}.png')
for f,ns in [('1cho9w',['i_hammer','i_dagger']),('wojdcz',['i_cannon','i_shuffle'])]:
    for n,x in zip(ns,cells(L(f),2,1,n if False else f=='wojdcz')): x.save(f'ortak/{n}.png')
s1,s2=L('igdggk'),L('o33fv5');s=Image.new('RGB',(490,652));s.paste(s1,(0,0));s.paste(s2,(0,326))
s=s.resize((980,1304),Image.LANCZOS);k=key(s,False);k=k.crop(k.getbbox());k.save('ortak/sultan.png')
b1,b2=L('koz3t8'),L('2czl1j');b=Image.new('RGB',(368,641));b.paste(b1.crop((17,14,385,343)),(0,0));b.paste(b2.crop((17,0,385,324)),(0,329-0));b=b.crop((0,0,368,638)).resize((1080,1872),Image.LANCZOS);b.save('ortak/bg.jpg',quality=92)
o=Image.new('RGB',(1300,860),(128,134,205))
for j,t in enumerate('ABC'):
    for i in range(6): x=Image.open(f'{t}/p{i}.png').resize((130,130));o.paste(x,(i*140+5,j*140+5),x)
for i,n in enumerate(['rh','bomb','light','t_carpet','i_hammer','i_dagger','i_cannon','i_shuffle']): x=Image.open(f'ortak/{n}.png').resize((130,130));o.paste(x,(i*140+5,430),x)
x=Image.open('ortak/sultan.png');x.thumbnail((300,400));o.paste(x,(5,570),x);x=Image.open('ortak/bg.jpg');x.thumbnail((400,850));o.paste(x,(900,0) if False else (1150-250+0,0))
o.save('sheet.png')
