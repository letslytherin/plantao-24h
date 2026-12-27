"""Texturas da personagem: base limpa, máscaras do que troca de cor (vermelho pele, verde camisa ou cabelo, azul calça). python texturas.py <baixado> <saida>"""
import sys;import numpy as np;from PIL import Image,ImageFilter
B,O=sys.argv[1:3];ab=lambda n:Image.open(f'{B}/f008_{n}.tga')
def sm(x,a,b):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
im=ab('body_color').convert('RGB').resize((1024,1024),Image.LANCZOS);n=1024
# estampa da camiseta: cobre com o tecido de baixo
x0,y0,x1,y1=425,455,600,650;pt=im.crop((x0,60,x1,60+y1-y0))
m=Image.new('L',pt.size,0);m.paste(255,(16,16,pt.width-16,pt.height-16));ref=im.crop((x0,660,x1,740)).resize((1,1),Image.BOX).getpixel((0,0));bp=pt.resize((1,1),Image.BOX).getpixel((0,0))
pt=Image.merge('RGB',[c.point(lambda v,k=ref[q]/bp[q]:min(255,int(v*k))) for q,c in enumerate(pt.split())]);im.paste(pt,(x0,y0),m.filter(ImageFilter.GaussianBlur(8)))
a=np.asarray(im).astype(float);V,U=np.mgrid[0:n,0:n]/n;r,g,b=a[...,0],a[...,1],a[...,2];mx=a.max(2);s=(mx-a.min(2))/np.maximum(mx,1);L=.3*r+.59*g+.11*b
camisa=(U>.33)&(U<.67)&(V<.79)&(s<.22);calca=(V>.6)&((U<.32)|(U>.68))&((b>r*.9)|((s<.3)&(mx>120)));bota=(V<.31)&(U>.12)&(U<.88)&(r<175)&(s>.25)&~camisa
pele=(r>150)&(s>.2)&(r>g)&(g>b)&~camisa&~calca&~bota
g2=np.where(bota,L*.4,0);
for c in range(3):a[...,c]=np.where(bota,L*(.42,.4,.4)[c],a[...,c])
def salva(m,f):Image.fromarray((np.clip(np.stack(m,2),0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)).save(f,'WEBP',quality=88)
Image.fromarray(a.astype('uint8')).save(O+'/corpo.webp',quality=86);salva([pele,camisa,calca],O+'/m_corpo.webp')
print('pele',[a[...,c][pele].mean().round() for c in range(3)],'camisa',L[camisa].mean().round(),'calça',L[calca].mean().round())
im=ab('head_color').convert('RGB').resize((1024,1024),Image.LANCZOS);a=np.asarray(im).astype(float);L=a@[.3,.59,.11]
rosto=(U>.30)&(U<.665)&(V>.13)&(V<.80);w=sm(L,88,135);boca=((U<.13)&(V>.58))|((U>.19)&(U<.335)&(V>.855));w=np.where(rosto,np.maximum(w,sm(np.minimum(np.minimum(U-.31,.64-U),V-.2),0,.03)),w)
D=np.hypot(U-.265,V-.931);k=(sm(.031-D,0,.006)*sm(D,.0,.001))[...,None];k=k*(D[...,None]>.0085);a=a*(1-k)+(L[...,None]*np.array([.78,.5,.32]))*k
im=Image.fromarray(a.clip(0,255).astype('uint8'));im.save(O+'/cabeca.webp',quality=88);salva([w*~boca,(1-w)*~boca*(L>4),w*0],O+'/m_cabeca.webp');print('cabelo',L[(w<.3)&(L>8)].mean().round(),'rosto',[a[...,c][w>.9].mean().round() for c in range(3)])
im=ab('opacity_color').resize((1024,1024),Image.LANCZOS);im.save(O+'/fios.webp',quality=74,alpha_quality=80)
for q in('body','head'):ab(q+'_normal').convert('RGB').resize((512,512),Image.LANCZOS).save(f'{O}/n_{q}.webp',quality=86)
