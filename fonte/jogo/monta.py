"""Junta tudo em um HTML único e sem internet: python -X utf8 monta.py"""
import os,glob,re
A=os.path.dirname(os.path.abspath(__file__));le=lambda f:open(os.path.join(A,f),encoding='utf-8').read()
js=[le('three.min.js'),le('elenco.js')]+[open(f,encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(A,'questoes*.js')))+[os.path.join(A,'contas.js')]+sorted(glob.glob(os.path.join(A,'plantao*.js')))]+[le('missoes.js'),le('missoes2.js'),le('tutores.js'),le('som.js'),le('moldes.js'),le('mundo.js'),le('jogo.js')]
for j in js: assert '</script' not in j
h=le('pagina.html').replace('/*CSS*/',le('estilo.css')).replace('<!--JS-->',''.join('<script>%s</script>\n'%j for j in js))
g=set(re.findall(r"'([^']+)':'",le('elenco.js').split('GLOSSARIO')[1]));u=set(re.findall(r'\[\[([A-Za-zÀ-ú][^\]|]+)',''.join(js[2:-4])))
assert all(x in g or x.lower() in g for x in u),u-g
o=os.path.normpath(os.path.join(A,'..','..','plantao-24h.html'));open(o,'w',encoding='utf-8').write(h);print(o,len(h.encode())//1024,'KB')
