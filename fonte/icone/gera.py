"""Desenha os ícones a partir de icone.svg, usando o Edge: python -X utf8 gera.py"""
import os,subprocess,tempfile
from PIL import Image
A=os.path.dirname(os.path.abspath(__file__));R=os.path.normpath(os.path.join(A,'..','..'));E=r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
svg=open(os.path.join(A,'icone.svg'),encoding='utf-8').read()
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as T:
    def foto(raio):
        h=os.path.join(T,f'{raio}.html');p=os.path.join(T,f'{raio}.png')
        open(h,'w',encoding='utf-8').write('<style>html,body{margin:0;background:transparent;overflow:hidden}svg{display:block;width:1024px;height:1024px}</style>'+svg.replace('RAIO',str(raio)))
        subprocess.run([E,'--headless=new','--disable-gpu','--hide-scrollbars','--default-background-color=00000000','--user-data-dir='+os.path.join(T,'perfil'),'--window-size=1024,1024','--screenshot='+p,'file:///'+h.replace('\\','/')],check=True,capture_output=True,timeout=60)
        return Image.open(p).convert('RGBA')
    red,ch=foto(112),foto(0)
    for img,n,t in [(red,'icon-512.png',512),(red,'icon-192.png',192),(ch,'icon-maskable-512.png',512),(ch,'icon-180.png',180)]:
        i=img.resize((t,t),Image.LANCZOS);(i.convert('RGB') if img is ch else i).save(os.path.join(R,n),optimize=True);print(n)
