"""Gera o arquivo particular de questões reais (fica FORA do repositório): python -X utf8 fonte/reais.py"""
import json,os,re
B=os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'));C,P,X,L,E='Direito Constitucional','Processo Penal','Direito Penal','Legislação Especial','Legislação Estadual'
M={}
for caps,mat,ass,pl in [('w1-0 w1-1 w3-0 w3-1 w4-0 w5-0 w5-1 w8-0',C,'Direitos e garantias na Constituição',1),('w11-0 w9-0',C,'Segurança pública na Constituição',1),('w1-4 w1-5',X,'Lei penal no tempo e no espaço',1),('w2-2',X,'Teoria do crime e legítima defesa',8),('w3-4 w3-5',X,'Crimes contra a pessoa',8),('w4-3 w5-4 w8-3',X,'Crimes contra o patrimônio',4),('w8-4 w9-3',X,'Crimes contra a Administração',9),('w2-3',P,'Lei processual e direitos do preso',1),('w2-4 w3-6',P,'Inquérito policial',2),('w4-4 w5-5',P,'Provas e perícia',3),('w5-6 w9-5 w10-4 w10-5',P,'Prisões cautelares e fiança',11),('w8-5',P,'Flagrante',5),('w9-4',L,'Abuso, tortura e hediondos',9),('w10-3',L,'Crime organizado e drogas',10),('w11-3',L,'Violência doméstica',7),('w11-4 w11-5',L,'ECA, armas, trânsito e Juizado',12),('w5-7 w9-6 w11-6',E,'Legislação de Pernambuco',0)]:
    for c in caps.split(): M[c]=(mat,ass,pl)
# fora: crimes sexuais, e automutilação ou suicídio de pessoa jovem
FORA={'pba28','pba30','pba25','rd177','goa63','ma00140','pea48','pee47','pcd41','pce34','rd176'}
R={}
for f in ['questoes-pcpe-2024.json','questoes-lote2.json','questoes-lote3.json','questoes-lote4.json']:
    for x in json.load(open(os.path.join(B,'provas-oficiais',f),encoding='utf-8'))['q']:
        if x.get('ined') or x['cap'] not in M or x['id'] in FORA or x.get('tx') or x.get('img'): continue
        mat,ass,pl=M[x['cap']]
        if x['cap']=='w11-3' and re.search('drog|maconha|tráfico|plant',' '.join(x['s'])+x['t'],re.I): ass,pl='Crime organizado e drogas',10
        if x['id']=='gogb32': ass,pl='ECA, armas, trânsito e Juizado',12
        if x['id']=='pbe28': ass,pl='Teoria do crime e legítima defesa',8
        org,cargo=x['p'].split(' · ');m=re.match(r'(.*) (\d{4})$',org)
        w=x.get('w') or {};p=[w.get('ABCDE'[i]) or 'Compare com a explicação da certa.' for i in range(5)];p[x['g']]=x['c']
        R['r_'+x['id']]=dict(mat=mat,ass=ass,pl=pl,tema=x['t'],selo='real',prova=f"Cebraspe, {m[1]}, {m[2]}, {cargo}, nº {x['n']}",art=x.get('base') or '',link='',e='\n'.join(x['s']),o=x['o'],g=x['g'],p=p,f=x['k'],pg=x.get('nota') or '')
t=json.dumps(dict(app='plantao24h-reais',v=1,q=R),ensure_ascii=False)
print('html/chaves:',len(re.findall(r'</?[a-z]+>|\{[^}]*\||&[a-z]+;',t)));o=os.path.join(B,'plantao24h-questoes-reais.json');open(o,'w',encoding='utf-8').write(t);print(o,len(R),len(t)//1024,'KB')
assert all(len(q['o'])==5 for q in R.values())
