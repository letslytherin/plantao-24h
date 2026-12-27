"""Junta tudo em um HTML único e sem internet: python -X utf8 monta.py"""
import os,glob,re
A=os.path.dirname(os.path.abspath(__file__));le=lambda f:open(os.path.join(A,f),encoding='utf-8').read()
js=[le('three.min.js'),le('elenco.js')]+[open(f,encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(A,'questoes*.js')))+[os.path.join(A,'contas.js')]+sorted(glob.glob(os.path.join(A,'plantao*.js')))]+[le('missoes.js'),le('missoes2.js'),le('missoes3.js'),le('parecidos.js'),le('tutores.js'),le('radio.js'),le('midia.js'),le('som.js'),le('capitulos.js'),le('moldes.js'),''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(A,'mundo','*.js')))),le('jogo.js').replace('/*ESTUDO*/',le('estudo.js')+le('temas.js'))]
for j in js: assert '</script' not in j
h=le('pagina.html').replace('/*CSS*/',le('letras.css')+le('estilo.css')+le('pele.css')).replace('<!--JS-->',''.join('<script>%s</script>\n'%j for j in js))
g=set(re.findall(r"'([^']+)':'",le('elenco.js').split('GLOSSARIO')[1]));u=set(re.findall(r'\[\[([A-Za-zÀ-ú][^\]|]+)',''.join(js[2:-7])))
assert all(x in g or x.lower() in g for x in u),u-g
# versão: muda só quando o jogo muda; o jogo aberto compara com versao.txt e oferece a atualização
import hashlib,datetime;H=hashlib.sha1(h.encode()).hexdigest()[:8];VT=os.path.join(A,'..','..','versao.txt')
v=open(VT,encoding='utf-8').read().strip() if os.path.exists(VT) else ''
if not v.endswith(H): v=datetime.datetime.now().strftime('%d/%m/%Y %H:%M ')+H;open(VT,'w',encoding='utf-8',newline='').write(v)
assert h.count('@@VERSAO@@')==1;h=h.replace('@@VERSAO@@',v)
o=os.path.normpath(os.path.join(A,'..','..','plantao-24h.html'));open(o,'w',encoding='utf-8').write(h);print(o,len(h.encode())//1024,'KB')
