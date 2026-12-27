"""Junta malhas, movimentos e texturas em um arquivo: python empacota.py <json> <texturas> <saida>"""
import sys,json,base64,struct
J,T,O=sys.argv[1:4];d=json.load(open(J));b=bytearray()
def poe(x):
    while len(b)%4:b.append(0)
    o=len(b);b.extend(x);return[o,len(x)]
for m in d['S']:
    for k in('p','nr','u','si','sw','i'):m[k]=poe(base64.b64decode(m[k]))
for c in d['clips']:
    for t in c['tr']:t['v']=poe(base64.b64decode(t['v']))
d['tex']={n:poe(open(f'{T}/{n}.webp','rb').read()) for n in('corpo','m_corpo','cabeca','m_cabeca','fios','n_body','n_head')}
h=json.dumps(d,separators=(',',':')).encode();h+=b' '*(-len(h)%4)
open(O,'wb').write(struct.pack('<I',len(h))+h+b);print(O,(4+len(h)+len(b))//1024,'KB',[(m['nome'],m['n'],m['i'][1]//6) for m in d['S']],[(c['n'],round(c['d'],2),len(c['tr'])) for c in d['clips']])
