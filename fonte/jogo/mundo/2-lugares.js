/* ---------- lugares ---------- */
/* prédios altos atrás das casas e faixa pintada na rua */
function horizonte(k,z,o={}){['#c9ccce','#93a9c4','#d6cdbd','#8fb4ad','#d9a46c','#b7c4cf','#e2cb8d'].forEach((c,i)=>MV.predio(k,-30+i*10.4+(i%2)*1.5,z-(i%3)*3,o.ry||0,8.2,5+(i*3)%5,c,{v:i}));}
/* chão até perder de vista e prédios fechando as duas pontas da rua */
function pontas(k,x0=-31,x1=36){const g=k.extra.length;piso(k,-130,-130,130,130,PISO.cimento('#a5a9ab'),7,-.12,.95);[-9,4,17].forEach((z,i)=>{MV.predio(k,x0,z,Math.PI/2,11.5,4+(i*2)%3,['#d6cdbd','#93a9c4','#d9a46c'][i],{v:i});MV.predio(k,x1,z,-Math.PI/2,11.5,4+(i+1)%3,['#8fb4ad','#e2cb8d','#c9ccce'][i],{v:i+1});});}
function faixas(k,x0,x1,z){for(let x=x0;x<x1;x+=3)k.q(1.4,.006,.13,'#e6e4dc',x,-.046,z,{oco:1});}
/* salas da delegacia: nome, cor, limites, porta [x,z,largura,deitada?], ponto de chegada e quem costuma estar lá */
const SALAS=[
 {id:'recepcao',nome:'Recepção',cor:'#0f4a54',b:[0,4.5,6,11],p:[6,5.6,1.7,1],v:[2.7,7.4],q:'caique'},{id:'patio',nome:'Pátio',cor:'#5c6b6e',b:[0,0,6,4.5],p:[3,4.5,1.4],v:[4.9,3.7]},
 {id:'cartorio',nome:'Cartório',cor:'#1f6f72',b:[6,0,12.5,4.5],p:[9.2,4.5,1.3],v:[10.2,3.2],q:'otavio'},{id:'gabinete',nome:'Gabinete',cor:'#7c2f42',b:[12.5,0,18,4.5],p:[15.2,4.5,1.3],v:[16.4,3.3],q:'iracema'},{id:'oitivas',nome:'Oitivas',cor:'#5a4478',b:[18,0,24,4.5],p:[21,4.5,1.3],v:[21,3.9]},
 {id:'equipe',nome:'Equipe',cor:'#a8691c',b:[6,6.5,18,11],v:[14.8,7.2],q:'jurandir'},{id:'entrevista',nome:'Entrevista',cor:'#6b4a86',b:[18,6.5,24,11],p:[21,6.5,1.3],v:[19.4,8]},
 {id:'acolhimento',nome:'Acolhimento',cor:'#b5583f',b:[0,11,6,15],p:[3,11,1.3],v:[3,12]},{id:'copa',nome:'Copa',cor:'#4b7a35',b:[6,11,10,15],p:[8,11,1.3],v:[8.4,11.9]},{id:'descanso',nome:'Descanso',cor:'#6a6f2c',b:[10,11,14,15],p:[12,11,1.3],v:[12,12.2]},{id:'vestigios',nome:'Vestígios',cor:'#9a6a1c',b:[14,11,18,15],p:[16,11,1.3],v:[15.6,12.6],q:'naira'},{id:'custodia',nome:'Custódia',cor:'#3d5566',b:[18,11,24,15],p:[21,11,1.3],v:[19.6,12]}];
/* linhas coloridas no chão, uma por sala, saindo do balcão */
function sinaliza(k){const F=(p,c)=>{const e=.055;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],h=a[1]===b[1],L=Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);k.q(h?L+e:e,.004,h?e:L+e,c,(a[0]+b[0])/2,.003+i*.0004,(a[1]+b[1])/2,{oco:1});}},C=id=>SALAS.find(s=>s.id===id).cor;
 F([[2.3,8.6],[2.3,5.3],[3,5.3],[3,4.4]],C('patio'));F([[4.9,6.9],[4.9,5.1],[9.2,5.1],[9.2,4.4]],C('cartorio'));F([[5.05,6.9],[5.05,5.25],[15.2,5.25],[15.2,4.4]],C('gabinete'));F([[5.2,6.9],[5.2,5.4],[21,5.4],[21,4.4]],C('oitivas'));F([[5.35,6.9],[5.35,5.9],[20.6,5.9],[20.6,6.6]],C('entrevista'));
 F([[5.5,9.8],[5.5,10.5],[3,10.5],[3,11.1]],C('acolhimento'));F([[5.7,9.8],[5.7,10.2],[8,10.2],[8,11.1]],C('copa'));F([[5.7,9.9],[5.7,10.35],[12,10.35],[12,11.1]],C('descanso'));F([[5.7,10],[5.7,10.5],[13,10.5],[13,10.05],[16,10.05],[16,11.1]],C('vestigios'));F([[21,6.6],[20.2,6.6],[20.2,10.6],[21,10.6],[21,11.1]],C('custodia'));
 SALAS.forEach(s=>{if(!s.p||s.id==='recepcao')return;const [x,z,w]=s.p,sul=z>8,W=1.7,H=.34;portico(k,s,x,z,w,0);quadro(k,W,H,x,.012,z+(sul?-.62:.62),(c,a,b)=>{c.clearRect(0,0,a,b);c.fillStyle=s.cor;c.globalAlpha=.85;c.textAlign='center';c.textBaseline='middle';cabe(c,s.nome.toUpperCase(),a*.96,b*.86);c.fillText(s.nome.toUpperCase(),a/2,b*.54);},{rx:-Math.PI/2,tr:1,ry:sul?0:Math.PI,px:130,luz:'#ffffff'});});}
/* placa suspensa no forro, com texto dos dois lados */
function suspensa(k,x,z,w,h,des,o={}){const y=o.y||2.5;k.em(x,z,o.ry||0,()=>{k.q(w+.06,h+.06,.1,o.cor||'#14263a',0,y-h/2-.03,0,{oco:1});[-w*.36,w*.36].forEach(u=>k.q(.02,TETO-y-h/2,.02,'#6b7680',u,y+h/2,0,{oco:1}));quadro(k,w,h,0,y,.054,des,{px:200});quadro(k,w,h,0,y,-.054,des,{ry:Math.PI,px:200});},0,1);}
const cartazes=[['#1d3f63','Direito ao silêncio',['Ninguém é obrigado','a produzir prova','contra si']],['#8a2434','Ligue 180',['Atendimento','à mulher','24 horas']],['#3d6b4a','Disque 100',['Direitos humanos','Ligação gratuita','24 horas']],['#8a6a2b','Avise alguém',['A pessoa presa pode','avisar a família','e ter advogado']]];
function balcao(k){const cx=6.4,cz=8.2,R1=2.55,n=9;for(let i=0;i<n;i++){const a=Math.PI+(i-(n-1)/2)*.088,x=cx+Math.cos(a)*R1,z=cz+Math.sin(a)*R1,L=R1*.088+.03;k.em(x,z,-a+Math.PI/2,()=>{k.q(L,.9,.42,'#eceff1',0,0,0);k.q(L,.1,.44,'#8b97a2',0,0,0,{oco:1});k.q(L+.01,.05,.445,'#1d3f63',0,.76,0,{oco:1});k.q(L+.012,.05,.56,'#fafbfb',0,.9,0,{oco:1});if(i%2)k.q(.012,.62,.43,'#b9c2ca',0,.12,0,{oco:1});},0,1);}
 k.em(4.2,7.42,-Math.PI/2-.3,()=>MV.monitor(k,0,1.16,0),0,.82);k.em(4.2,8.98,-Math.PI/2+.3,()=>MV.monitor(k,0,1.16,0),0,.82);k.b(.16,.05,.2,'#2a3238',3.86,.95,8.2,{oco:1,r:.015});quadro(k,.8,.8,3.62,.47,8.2,(x,w)=>simbolo(x,w/2,w/2,w*.49),{ry:-Math.PI/2,tr:1,px:260});}
const CENAS={
delegacia:{lim:[-3,-3,27,18],casa:[0,0,24,15],esc:.8,ini:{d:17,az:-Math.PI/2+.25},faz(k){
 materiais();bairro(k,0,0,24,15);piso(k,-6,6.4,0,9.6,PISO.calcada('#cfcfca'),3,-.03);piso(k,.4,-6,4.4,0,PISO.calcada('#c3c3bd'),3,-.03);piso(k,-1.4,-1.4,25.4,16.4,PISO.calcada('#c8c8c3'),3,-.028);
 piso(k,0,0,24,15,PISO.porcelana('#d5dadf','#aab3bb'),2.6,0,.3);piso(k,12.5,.05,18,4.45,PISO.madeira('#a98a68','#8f7152'),2,.0015,.5);piso(k,0.05,11.05,5.95,14.95,PISO.madeira('#c2a582','#ab8d69'),2,.0015,.55);piso(k,10.05,11.05,13.95,14.95,PISO.madeira('#a3886a','#8b7054'),2,.0015,.55);piso(k,0.05,.05,5.95,4.45,PISO.cimento('#8e969d'),3,.0015,.6);
 teto(k,0,0,24,15);
 const f=(a,b,c,d,o)=>parede(k,a,b,c,d,o),C=id=>({faixa:SALAS.find(s=>s.id===id).cor}),X=[0,-1];
 f(0,0,6,0,{fora:X,cheia:1,portas:[[2.4,4]]});f(6,0,24,0,{fora:X});f(24,0,24,15,{fora:X});f(0,15,24,15,{fora:X});f(0,4.5,0,15,{fora:X,portas:[[8,1.8]]});f(0,0,0,4.5,{fora:X,cheia:1});
 f(6,0,6,4.5,{cheia:1});f(0,4.5,6,4.5,{portas:[[3,1.4]],...C('patio')});f(6,4.5,12.5,4.5,{portas:[[9.2,1.3]],...C('cartorio')});f(12.5,4.5,18,4.5,{portas:[[15.2,1.3]],...C('gabinete')});f(18,4.5,24,4.5,{portas:[[21,1.3]],...C('oitivas')});f(12.5,0,12.5,4.5,C('cartorio'));f(18,0,18,4.5,C('gabinete'));f(6,11,6,15,C('copa'));
 f(18,6.5,18,11,C('entrevista'));f(18,6.5,24,6.5,{portas:[[21,1.3]],...C('entrevista')});f(0,11,6,11,{portas:[[3,1.3]],...C('acolhimento')});f(6,11,10,11,{portas:[[8,1.3]],...C('copa')});f(10,11,14,11,{portas:[[12,1.3]],...C('descanso')});f(14,11,18,11,{portas:[[16,1.3]],...C('vestigios')});f(18,11,24,11,{portas:[[21,1.3]],...C('custodia')});f(10,11,10,15,C('copa'));f(14,11,14,15,C('descanso'));f(18,11,18,15,{cheia:1});
 // saguão: balcão, espera, placas suspensas, folhagem
 balcao(k);suspensa(k,4.6,8.2,2.6,.56,letreiro('PLANTÃO 24 HORAS','#17304a'),{ry:Math.PI/2,y:2.45});suspensa(k,11,6.7,2.7,.52,placaSala(SALAS.find(s=>s.id==='equipe')),{ry:Math.PI/2,y:2.42,cor:'#6b4413'});
 MV.fila(k,1.25,5.5,0,3);MV.fila(k,1.25,10.35,Math.PI,3);MV.planta(k,.5,6.55,1.05);MV.lixeira(k,2.6,10.6);MV.bicho(k,2.75,6.7,-2.2,'cao');
 k.q(.9,.012,1.7,'#2f3f4f',.75,.004,8,{oco:1});quadro(k,1.9,1.9,2.35,.014,8,(x,w)=>simbolo(x,w/2,w/2,w*.49),{rx:-Math.PI/2,ry:-Math.PI/2,tr:1,px:200});
 MV.mural(k,6.15,9.3,Math.PI/2,1.5);
 // pátio
 MV.carro(k,2.6,2.05,0);[[5.6,.5],[5.6,1.1]].forEach(p=>k.c(.16,.5,'#d2703a',p[0],0,p[1],{r2:.03,oco:1,s:14}));k.q(1.4,1.9,.35,'#76838f',5.1,0,.28,{oco:1});
 // cartório
 MV.mesa(k,9,1.8,0,0,{luminaria:1});MV.cadeira(k,9,1,0);MV.cadeira(k,8.6,2.9,Math.PI);MV.estante(k,7,.4,0,1.9);[2.1,2.75].forEach(z=>MV.arquivo(k,12.1,z,-Math.PI/2));MV.arquivo(k,12.1,3.4,-Math.PI/2);MV.mural(k,6.12,3.2,Math.PI/2,1.3,0);
 k.b(.9,.62,.5,'#74502f',11.6,0,.5,{r:.01});k.b(.52,.16,.36,'#29333b',11.6,.62,.5,{oco:1,r:.02});[-.12,.12].forEach(s=>{k.c(.09,.025,'#c9bda2',11.6+s,.78,.48,{oco:1});k.c(.034,.04,'#8a3f2b',11.6+s,.78,.48,{oco:1});});k.q(.05,.02,.04,'#ff6a4a',11.8,.78,.62,{luz:1,oco:1});
 [[6.55,1.5,6],[6.55,2.05,9],[6.6,2.5,4]].forEach(p=>{for(let i=0;i<p[2];i++)k.q(.34,.05,.26,i%3?'#d9c39a':'#c7a56b',p[0],i*.052,p[1],{oco:1,ry:(i%4-1.5)*.07});});
 // gabinete
 MV.tapete(k,15.2,2.6,2.9,2,'#22384f','#2f4a66');MV.mesa(k,15.2,1.8,0,0,{luminaria:1,madeira:1,caneca:'#c7a65a'});MV.cadeira(k,15.2,1,0,'#2a2f36');MV.cadeira(k,14.6,3,Math.PI,'#3a4c5e');MV.cadeira(k,15.8,3,Math.PI,'#3a4c5e');MV.estante(k,17.1,.4,0,1.4);MV.planta(k,13,.6,1.1);MV.planta(k,17.5,3.9,1.1);MV.sofa(k,13.05,2.9,Math.PI/2,'#3a4c5e',1.5);
 quadro(k,.9,.9,15.2,2.02,.12,(x,w)=>simbolo(x,w/2,w/2,w*.49),{tr:1,px:240});[[14.1,'#1d3f63'],[16.2,'#c7a65a']].forEach(p=>{k.c(.016,1.9,'#c9a24a',p[0],0,.35,{oco:1,s:8});k.e(.035,'#d9b25a',p[0],1.92,.35);for(let n=0;n<5;n++)k.b(.07,.95-n*.05,.04,n%2?mix(p[1],'#000000',.14):p[1],p[0]+.04+n*.058,.92-n*.02,.35+(n%2)*.025,{oco:1,r:.015});});
 // oitivas
 pousa(k,21,2.2,1.4,1.4);k.c(.68,.04,'#eef0f1',21,.58,2.2,{s:40});k.c(.06,.56,'#343f49',21,0,2.2,{oco:1});k.c(.36,.03,'#343f49',21,0,2.2,{oco:1,s:28});k.q(.21,.01,.28,'#fbfbf8',20.85,.62,2.45,{oco:1,ry:.2});[[21.3,1.95],[20.75,1.85]].forEach(p=>k.c(.03,.09,'#cfe6ee',p[0],.62,p[1],{oco:1,espelho:1}));MV.cadeira(k,21,1.05,0);MV.cadeira(k,22.3,2.2,-Math.PI/2);MV.cadeira(k,19.7,2.2,Math.PI/2);MV.cadeira(k,21,3.4,Math.PI);
 [0,1,2].forEach(i=>k.c(.01,1.2,'#2a3238',23.4+Math.cos(i*2.1)*.12,0,.7+Math.sin(i*2.1)*.12,{oco:1,s:6,rz:-Math.cos(i*2.1)*.2,rx:Math.sin(i*2.1)*.2}));k.b(.2,.12,.14,'#20272c',23.4,1.18,.7,{oco:1,ry:-.8,r:.02});k.e(.02,'#ff5a4a',23.31,1.27,.8,{luz:1});MV.planta(k,18.6,.6,1);k.b(.3,.13,.22,'#29333b',20.72,.62,2.05,{oco:1,r:.02});
 // equipe
 MV.mesa(k,9,8.7,0,0,{luminaria:1});MV.cadeira(k,9,7.9,0);MV.mesa(k,13,8.7,0,0,{caneca:'#c7a65a'});MV.cadeira(k,13,7.9,0);MV.planta(k,11,10.5,1.05);MV.canteiro(k,17.62,7.05,Math.PI/2,1);
 k.em(17.86,8.8,-Math.PI/2,()=>{k.q(2.5,1.35,.05,'#dfe3e6',0,.85,0,{oco:1});k.q(2.4,1.25,.055,'#fafbfb',0,.9,0,{oco:1});},0,1);[['#fbfbf8',8,1.4],['#f4e3a0',8.7,1.45],['#fbfbf8',9.4,1.35],['#c9e0ea',8.3,.95],['#f1c7bb',9.2,.92]].forEach(p=>{k.q(.012,.3,.36,p[0],17.82,p[2],p[1],{oco:1});k.e(.02,'#b03a3a',17.81,p[2]+.27,p[1]);});[[8.15,1.62,8.85,1.65],[8.85,1.65,9.55,1.5],[8.45,1.1,8.85,1.65],[9.35,1.1,8.85,1.65]].forEach(q=>{const dz=q[2]-q[0],dy=q[3]-q[1],L=Math.hypot(dz,dy);k.q(.008,.008,L,'#b03a3a',17.8,(q[1]+q[3])/2,(q[0]+q[2])/2,{oco:1,rx:-Math.atan2(dy,dz)});});
 MV.escaninho(k,14,10.72,Math.PI,4);MV.bebedouro(k,17.4,10.6,Math.PI);MV.lixeira(k,15.2,10.7);MV.arquivo(k,7.05,10.65,Math.PI);
 // entrevista
 MV.mesa(k,21,9,0,0,{semPc:1});MV.cadeira(k,21,9.8,Math.PI);MV.cadeira(k,21,8.1,0);MV.planta(k,23.5,10.5,1);MV.sofa(k,23.35,8.2,-Math.PI/2,'#6d7f92',1.5);
 // acolhimento
 MV.tapete(k,2.8,13,2.8,2,'#9db0bf','#c9d5de');MV.sofa(k,.8,13,Math.PI/2,'#7d97ae');MV.sofa(k,4.9,13,-Math.PI/2,'#7d97ae',1.1);pousa(k,2.9,13,.7,.7);k.c(.34,.03,'#c79a68',2.9,.34,13,{s:32});[0,1,2].forEach(i=>k.c(.02,.34,'#8a6242',2.9+Math.cos(i*2.1)*.22,0,13+Math.sin(i*2.1)*.22,{oco:1,s:8}));k.b(.18,.07,.11,'#fbfbf8',2.95,.37,13.08,{oco:1,r:.01});k.c(.03,.09,'#cfe6ee',2.76,.37,12.9,{oco:1,espelho:1});MV.planta(k,.55,14.5,1.15);MV.planta(k,.5,11.55,.8);
 k.c(.016,1.2,'#8a6242',5.5,0,14.5);k.c(.19,.24,'#ffe4b0',5.5,1.15,14.5,{r2:.13,luz:1,oco:1});k.b(.6,.24,.34,'#c79a68',5.45,0,12.1,{oco:1,r:.02});[['#b0564a',5.35,.3,12.1],['#3f7fae',5.52,.3,12.15],['#d9b25a',5.44,.4,12.08]].forEach(p=>k.e(.075,...p));quadro(k,1.3,.85,3,1.7,14.9,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#a9c9de');g.addColorStop(.55,'#f1dcb4');g.addColorStop(.56,'#3f7a9a');g.addColorStop(1,'#1f4c68');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff3cf';x.beginPath();x.arc(w*.62,h*.55,h*.13,Math.PI,0);x.fill();grao(x,w,h,.3);x.strokeStyle='#8a6242';x.lineWidth=12;x.strokeRect(0,0,w,h);},{ry:Math.PI});
 // copa
 k.b(3.5,.72,.5,'#f0f2f3',8,0,14.6,{r:.01});for(let i=0;i<6;i++)k.q(.54,.6,.02,'#dfe4e8',6.55+i*.58,.07,14.34,{oco:1});k.q(3.56,.04,.56,'#4a5661',8,.72,14.58,{oco:1});k.b(3.4,.5,.3,'#f0f2f3',8,1.5,14.78,{oco:1,r:.01});k.b(.62,1.5,.58,'#e4e8ea',9.55,0,13.8,{r:.03});k.q(.02,.4,.03,'#9aa5ae',9.23,.8,13.62,{oco:1});k.b(.36,.4,.3,'#20272c',6.75,.76,14.55,{oco:1,r:.03});k.c(.04,.08,'#fbfbf8',6.75,.8,14.38,{oco:1});k.e(.015,'#8fe0a0',6.86,1.05,14.39,{luz:1});k.b(.4,.24,.3,'#2a3238',8.7,.76,14.55,{oco:1,r:.02,espelho:1});k.c(.1,.03,'#aab4bb',7.6,.75,14.55,{oco:1,espelho:1});
 pousa(k,7.6,12.7,.9,.9);k.c(.42,.035,'#eef0f1',7.6,.56,12.7,{s:32});k.c(.04,.56,'#343f49',7.6,0,12.7,{oco:1});k.c(.24,.02,'#343f49',7.6,0,12.7,{oco:1,s:24});k.e(.12,'#c79a68',7.6,.62,12.7,{sy:.4});[[-.04,.02,'#b03a3a'],[.05,-.03,'#d9b25a'],[0,.05,'#6c9a4b']].forEach(p=>k.e(.045,p[2],7.6+p[0],.67,12.7+p[1]));MV.cadeira(k,6.8,12.7,Math.PI/2,'#3a4c5e');MV.cadeira(k,8.45,12.7,-Math.PI/2,'#3a4c5e');MV.planta(k,6.45,11.5,.8);
 // descanso
 pousa(k,10.75,13.7,1,1.9);k.b(.95,.26,1.9,'#74502f',10.75,0,13.7,{r:.02});k.b(.9,.16,1.82,'#f3f5f6',10.75,.26,13.7,{r:.05,oco:1});k.b(.93,.1,1.15,'#3f6380',10.75,.36,13.35,{r:.04,oco:1});k.b(.6,.12,.34,'#ffffff',10.75,.4,14.35,{r:.05,oco:1});MV.sofa(k,13.4,13.6,-Math.PI/2,'#5d7185',1.5);MV.tapete(k,12.1,13.4,1.2,1.7,'#5d7185','#8fa1b2');MV.planta(k,13.5,11.6,.85);
 k.em(13.62,12.35,-1.2,()=>{k.e(.16,'#b9793f',0,.24,0,{sz:.35});k.e(.12,'#b9793f',0,.43,-.02,{sz:.4});k.c(.045,.02,'#2a180a',0,.27,.05,{rx:Math.PI/2,oco:1});k.b(.04,.5,.025,'#4a2c18',0,.48,-.05,{oco:1,rx:-.12,r:.008});},0,1);
 // vestígios
 [14.65,15.75,16.85].forEach(x=>{k.q(1.02,1.9,.42,'#7b8894',x,0,14.65);for(let i=0;i<4;i++)for(let j=0;j<2;j++){k.b(.45,.4,.02,'#aab6c0',x-.25+j*.5,.08+i*.45,14.43,{oco:1,r:.006});k.q(.12,.07,.01,'#fbfbf8',x-.25+j*.5,.32+i*.45,14.415,{oco:1});k.q(.07,.02,.025,'#39444d',x-.25+j*.5,.22+i*.45,14.415,{oco:1});}});
 pousa(k,16.9,12.1,1.4,.6);k.b(1.3,.05,.6,'#eef0f1',16.9,.66,12.1,{r:.01});[-.6,.6].forEach(u=>k.q(.05,.66,.54,'#343f49',16.9+u,0,12.1,{oco:1}));k.em(16.6,12.12,-.4,()=>{k.b(.2,.03,.24,'#29333b',0,.71,0,{oco:1,r:.01});k.b(.05,.3,.06,'#eef0f1',0,.74,-.07,{oco:1,rx:.12,r:.015});k.c(.032,.22,'#29333b',0,.87,.03,{oco:1,rx:.3});k.q(.13,.015,.11,'#20272c',0,.82,.04,{oco:1});},0,1);[17.2,17.34,17.46].forEach((x,i)=>k.b(.1,.12,.02,'#e6b93a',x,.71,12.2-i*.09,{oco:1,rx:-.3,r:.005}));
 // custódia: grade, banco e aviso de direitos
 for(let x=18.35;x<23.95;x+=.14){if(x>20.4&&x<21.6)continue;k.c(.014,2.3,'#4a5661',x,0,12.9,{s:8,oco:1});}[[18.1,20.4],[21.6,23.95]].forEach(p=>{const m=(p[0]+p[1])/2,L=p[1]-p[0];k.q(L,.05,.05,'#4a5661',m,0,12.9);k.q(L,2.3,.02,'#000',m,-9,12.9,{oco:1});});[.02,1.1,2.28].forEach(y=>[[18.1,20.4],[21.6,23.95]].forEach(p=>k.q(p[1]-p[0],.05,.05,'#3d4852',(p[0]+p[1])/2,y,12.9,{oco:1})));k.sol.push([18,20.4,12.85,12.95],[21.6,24,12.85,12.95]);
 k.b(3,.08,.5,'#a9b4bd',22,.36,14.5,{r:.02});k.q(2.8,.36,.4,'#8b97a2',22,0,14.55);k.b(.16,.1,.14,'#20272c',18.3,2.2,11.4,{oco:1,r:.02});k.e(.02,'#ff5a4a',18.4,2.24,11.45,{luz:1});quadro(k,1.2,.8,23.9,1.65,12,cartaz('#1d3f63','Seus direitos',['Ficar em silêncio','Ter advogado','Avisar a família']),{ry:-Math.PI/2,px:220});
 // cartazes presos nos vidros
 [[7.3,4.44,0,0],[17.2,4.57,3,0],[19.4,4.57,0,0],[1.1,10.93,1,1],[4.9,10.93,2,1],[10.7,10.93,3,1],[18.07,9.9,1,2]].forEach(p=>{const c=cartazes[p[2]];quadro(k,.42,.62,p[0]+(p[3]===2?.0:0),1.72,p[1]+(p[3]===0&&p[1]<4.5?.13:0),cartaz(c[0],c[1],c[2]),{ry:p[3]===1?Math.PI:p[3]===2?Math.PI/2:0,px:260});});
 sinaliza(k);}},
loja:{lim:[-1,-1,12,10],casa:[0,0,11,8.5],ini:{d:12,az:.5},faz(k){
 piso(k,-22,-20,34,32,PISO.asfalto(),6,-.03,.85);piso(k,-1,-1,12,10.2,PISO.cimento('#a9a899'),1.2,-.012);piso(k,0,0,11,8.5,PISO.hidraulico('#e9e6dc','#8fa9b5','#b9a27c'),.6,0,.45);teto(k,0,0,11,8.5);
 const p='#f0d9b5';parede(k,0,0,11,0,{fora:[0,-1],cor:p});parede(k,11,0,11,8.5,{fora:[1,0],cor:p});parede(k,0,0,0,8.5,{fora:[-1,0],cor:p});parede(k,0,8.5,11,8.5,{fora:[0,1],cor:p,janelas:1,portas:[[5.5,2]]});
 k.b(3.6,.95,.75,'#6b4b36',7.6,0,2.6);k.b(3.8,.07,.9,'#f0dfbf',7.6,.95,2.6,{oco:1});k.b(.6,.28,.5,'#33413f',8.4,1.02,2.6,{oco:1});k.b(.46,.2,.05,'#8fd0b0',8.4,1.3,2.44,{oco:1,luz:1,rx:-.3});k.b(.56,.04,.4,'#c9bda2',8.4,1.02,2.98,{oco:1});k.b(.42,.05,.32,'#8a3f2b',7,1.02,2.6,{oco:1,ry:.2});
 k.b(.9,.5,.06,'#8d6a4c',4.6,1.3,.12,{oco:1});[-.25,0,.25].forEach((s,i)=>{k.c(.02,.05,'#e2a84b',4.6+s,1.62,.17,{oco:1});if(i<2)k.b(.05,.2,.03,'#d8b04a',4.6+s,1.4,.18,{oco:1});});
 k.b(.16,.14,.3,'#e9ecea',10.75,2.1,.5,{oco:1,ry:-2.4});
 const cs=['#c8553d','#e2a84b','#4f8a8b','#38546b','#8f6aa3','#d98a9b','#6c9a5b'];const rolo=(x,z,ry)=>k.em(x,z,ry,()=>{k.b(2.6,1.7,.5,'#8d6a4c');for(let l=0;l<3;l++)for(let i=0;i<8;i++)k.c(.12,.46,cs[(i*3+l*2)%7],-1.1+i*.31,.12+l*.53,.2,{oco:1,s:12});});rolo(1.9,.4,0);rolo(.4,3.2,Math.PI/2);rolo(.4,6.2,Math.PI/2);rolo(10.6,5.6,-Math.PI/2);
 k.b(2,.75,1.1,'#a08060',4,0,5.2);cs.forEach((c,i)=>k.b(.24,.12,.7,c,3.2+i*.27,.75,5.2,{oco:1}));MV.planta(k,1,7.8,1);MV.planta(k,10.2,7.8,1.1);bairro(k,0,0,11,8.5);MV.carro(k,10,11.2,Math.PI);}},
rua:{lim:[-7,-1.4,10,7],casa:null,luz:[[-3.6,3.5,2.2],[8.3,3.5,2.2]],ini:{d:12,az:.25},faz(k){
 piso(k,-26,2.6,30,30,PISO.asfalto(),6,-.05,.85);piso(k,-26,-.4,30,2.6,PISO.hidraulico('#c9c3b2','#8a8f8a','#6e7b7c'),.9,0,.5);
 const cs=['#e8cf8b','#7fb0a5','#d98a7b','#8fa9c9','#e0a15e','#c5b0d6'];for(let i=0;i<9;i++)MV.casa(k,-16+i*4.3,-.5,0,cs[i%6],4.1,2.7+((i*37)%10)/9,i===4?{porta:1,cporta:'#3f7a6c',acesa:true}:{});
 // casa de Josué: varanda e vasos
 k.b(1.6,.12,.8,'#c8765a',.1,0,.1,{oco:1});MV.planta(k,1.2,.1,.8);MV.planta(k,2.4,.05,1);k.b(1.4,.08,.4,'#8d6a4c',2,.42,.35);k.b(.08,.42,.35,'#6b4b36',1.45,0,.35,{oco:1});k.b(.08,.42,.35,'#6b4b36',2.55,0,.35,{oco:1});
 horizonte(k,-12);pontas(k);faixas(k,-24,28,6.6);MV.coqueiro(k,-10.5,2.1,1.1);MV.carro(k,5,4.1,0);MV.poste(k,-4.4,2.2);MV.poste(k,7.6,2.2);MV.arvore(k,-6.6,2.1,1);MV.arvore(k,10.4,2,1.2);
 for(let i=0;i<9;i++)MV.casa(k,-18+i*4.5,14,Math.PI,cs[(i+2)%6],4.2,2.8+((i*53)%10)/9);
 k.b(60,.14,.25,'#9a988b',2,-.04,2.65,{oco:1});}},
farol:{lim:[-9,-1.2,12,7],casa:null,luz:[[1.8,3.5,2.2],[-8.6,3.5,2.2]],ini:{d:14,az:.2},faz(k){
 piso(k,-28,2.6,32,30,PISO.asfalto(),6,-.05,.85);piso(k,-28,-.4,32,2.6,PISO.cimento('#a39e92'),1.1,0,.5);k.b(62,.14,.25,'#9a988b',2,-.04,2.65,{oco:1});
 // galpão
 k.b(9,4.4,5,'#7d8b90',-4,0,-3.1,{r:.05});for(let i=0;i<15;i++)k.b(.08,4.2,.08,'#6c7a80',-8.3+i*.62,.1,-.58,{oco:1});k.b(9.4,.3,5.4,'#59666c',-4,4.4,-3.1,{oco:1});k.b(4,3.1,.12,'#c7b06a',-4.6,0,-.55,{oco:1});for(let i=0;i<7;i++)k.b(3.9,.05,.16,'#a08c4e',-4.6,.3+i*.42,-.54,{oco:1});quadro(k,2.6,.5,-1.6,3.62,-.5,letreiro('DEPÓSITO','#3c4a55','#ffffff'),{px:180});k.q(2.7,.6,.06,'#3c4a55',-1.6,3.32,-.55,{oco:1});k.b(.9,1.95,.12,'#3f4b52',-1.1,0,-.55,{oco:1});
 [[-7.6,.4,.7],[-7.1,.9,.5],[-7.9,1.1,.45]].forEach(p=>k.b(p[2],p[2],p[2],'#b88a55',p[0],0,p[1]));
 // oficina
 k.b(6,3.2,4,'#c98f5a',4.6,0,-2.6,{r:.05});k.b(6.2,.25,4.2,'#fff3dd',4.6,3.2,-2.6,{oco:1});k.b(2.8,2.5,.12,'#4f6f86',3.6,0,-.56,{oco:1});for(let i=0;i<6;i++)k.b(2.7,.05,.16,'#3f5a6e',3.6,.25+i*.4,-.55,{oco:1});k.b(.09,.09,.04,'#1c2429',4.2,1.25,-.47,{oco:1});quadro(k,2.6,.44,4.6,2.88,-.5,letreiro('OFICINA','#8a5a1c','#ffffff'),{px:180});k.q(2.7,.52,.06,'#8a5a1c',4.6,2.62,-.55,{oco:1});k.b(.9,1.95,.12,'#6c4630',6.4,0,-.56,{oco:1});[[7.2,.2],[7.2,.75],[7.75,.35]].forEach((p,i)=>k.c(.34,.22,'#22292e',p[0],i===1?0:0,p[1]));
 MV.casa(k,10,-.5,0,'#8fa9c9',4.1,3,{porta:1,cporta:'#7a3f5a',acesa:true});MV.casa(k,-10.8,-.5,0,'#e8cf8b',4.1,2.9,{acesa:true});MV.casa(k,-15,-.5,0,'#d98a7b',4.1,3.3);MV.casa(k,14.4,-.5,0,'#7fb0a5',4.1,3.5);
 MV.poste(k,1,2.2);MV.poste(k,-9.4,2.2);MV.arvore(k,11.6,2.1,1);k.b(1.5,.08,.4,'#8d6a4c',9.4,.42,.3);k.b(.08,.42,.35,'#6b4b36',8.8,0,.3,{oco:1});k.b(.08,.42,.35,'#6b4b36',10,0,.3,{oco:1});
 horizonte(k,-13);pontas(k);faixas(k,-26,30,6.6);MV.coqueiro(k,-12.6,2,1.1);MV.carro(k,17,4.6,Math.PI,{cor:'#a9483f'});for(let i=0;i<9;i++)MV.casa(k,-18+i*4.5,14,Math.PI,['#e8cf8b','#7fb0a5','#d98a7b','#8fa9c9','#e0a15e','#c5b0d6'][i%6],4.2,2.8+((i*53)%10)/9);}},
feira:{lim:[-8,-3,10,7],casa:null,ini:{d:13,az:.3},faz(k){
 piso(k,-28,-12,32,30,PISO.cimento('#7d8582'),2.2,-.02,.35);piso(k,-9,-3.5,11,7.5,PISO.cimento('#a8a292'),1,0,.5);
 horizonte(k,-16);pontas(k);MV.coqueiro(k,8.7,-3.6,1.1);MV.coqueiro(k,-9.6,5.6,1);const fr=[['#d8483a','#e2a84b','#f0c23f'],['#5f9a4c','#8fbb5a','#d8643f'],['#e0873a','#c8553d','#f0d27a'],['#7a5a9a','#5f9a4c','#e2a84b']];
 const banca=(x,z,ry,a,b,i,cel)=>k.em(x,z,ry,()=>{k.b(2.6,.8,1.1,'#8d6a4c');k.b(2.7,.07,1.2,'#d9b98a',0,.8,0,{oco:1});[-1.25,1.25].forEach(u=>[-.55,.65].forEach(w=>k.c(.035,2.2,'#e8dfc6',u,0,w,{oco:1,s:8})));for(let n=0;n<6;n++)k.b(.47,.06,1.7,n%2?a:b,-1.18+n*.47,2.2,.05,{oco:1,rx:.16});
  if(cel)for(let n=0;n<8;n++)k.b(.13,.03,.24,'#22292e',-1+n*.28,.88,.1,{oco:1,ry:.1*(n%3)});else for(let u=0;u<3;u++){k.b(.75,.16,.8,'#c79a62',-.85+u*.85,.87,0,{oco:1});for(let n=0;n<8;n++)k.e(.1,fr[i%4][u],-1.1+u*.85+(n%4)*.17,1.08,-.18+Math.floor(n/4)*.3);}});
 banca(-5.5,-.6,0,'#c8553d','#fff3dd',0);banca(-1.8,-.6,0,'#4f8a8b','#fff3dd',1);banca(1.9,-.6,0,'#e2a84b','#fff3dd',2);banca(6.4,-.4,-.25,'#5a74a8','#fff3dd',3,1);banca(-5,4.8,Math.PI,'#6c9a5b','#fff3dd',3);banca(-1,5,Math.PI,'#c8553d','#fff3dd',2);
 [[3.6,5.2],[4.2,4.7],[-7.4,2]].forEach(p=>k.b(.55,.4,.55,'#c79a62',p[0],0,p[1]));MV.arvore(k,9.6,4.6,1.2);MV.arvore(k,-8.6,-2.4,1.1);MV.poste(k,3.9,-2.4);
 const cs=['#e8cf8b','#7fb0a5','#d98a7b','#8fa9c9','#e0a15e','#c5b0d6'];for(let i=0;i<9;i++)MV.casa(k,-17+i*4.4,-5,0,cs[i%6],4.1,2.8+((i*37)%10)/8);for(let i=0;i<9;i++)MV.casa(k,-18+i*4.5,15,Math.PI,cs[(i+2)%6],4.2,3);}},
praca:{lim:[-8,-5,9,7],casa:null,luz:[[3.4,3.5,-1.4],[-1.2,3.5,2.4],[7.4,3.5,2.4]],ini:{d:13,az:.45},faz(k){
 piso(k,-28,-26,32,30,PISO.asfalto(),6,-.05,.85);piso(k,-8.6,-5.6,9.6,7.6,PISO.cimento('#5f8a5c'),.8,-.02,.95);piso(k,-8.6,-.9,9.6,1.9,PISO.hidraulico('#d9cfb8','#a8a08c','#7f8f86'),.9,0,.5);piso(k,-.9,-5.6,1.9,7.6,PISO.hidraulico('#d9cfb8','#a8a08c','#7f8f86'),.9,.004,.5);
 horizonte(k,-21);pontas(k);faixas(k,-26,30,-7.8);MV.coqueiro(k,-5,-4.6,1.2);MV.coqueiro(k,5.4,-4.8,1.1);k.c(1.5,.4,'#cfc6b2',.5,0,.5,{s:28});k.c(1.3,.06,'#5f9fb0',.5,.38,.5,{oco:1,s:28});k.c(.16,1,'#cfc6b2',.5,.4,.5,{oco:1});k.e(.24,'#cfc6b2',.5,1.5,.5);
 const banco=(x,z,ry)=>k.em(x,z,ry,()=>{k.b(1.7,.09,.48,'#8d6a4c',0,.42,0);k.b(1.7,.42,.07,'#8d6a4c',0,.56,-.22,{oco:1});[-.7,.7].forEach(u=>k.b(.08,.42,.4,'#33413f',u,0,0,{oco:1}));});banco(4.2,-1.5,0);banco(-4,-1.5,0);banco(4.2,2.5,Math.PI);banco(-4,2.5,Math.PI);
 [[-6.4,-3.8,1.4],[-2.6,-3.9,1.1],[3.2,-4,1.3],[7.4,-3.6,1.1],[-6.8,5.2,1.2],[-2.4,5.6,1],[3.4,5.4,1.3],[7.8,4.8,1.2]].forEach(p=>MV.arvore(k,...p));MV.poste(k,2.6,-1.4);MV.poste(k,-2,2.4);MV.poste(k,6.6,2.4);
 const cs=['#e8cf8b','#7fb0a5','#d98a7b','#8fa9c9','#e0a15e','#c5b0d6'];for(let i=0;i<9;i++)MV.casa(k,-17+i*4.4,-10,0,cs[i%6],4.1,2.8+((i*37)%10)/8,{acesa:i%2===0});for(let i=0;i<9;i++)MV.casa(k,-18+i*4.5,15,Math.PI,cs[(i+3)%6],4.2,3);}},
travessa:{lim:[-6,-1.2,8,5],casa:null,luz:[[3.4,3.5,4.6],[-4.2,3.5,4.6]],ini:{d:11,az:.3},faz(k){
 piso(k,-28,-.4,32,5.4,PISO.hidraulico('#a9a594','#8a8778','#77766a'),.7,0,.4);piso(k,-28,5.4,32,30,PISO.asfalto(),6,-.05,.85);
 const cs=['#8fa9c9','#e0a15e','#7fb0a5','#c5b0d6','#e8cf8b','#d98a7b'];for(let i=0;i<9;i++)MV.casa(k,-15.5+i*4,-.5,0,cs[i%6],3.9,2.9+((i*41)%10)/7,i===4?{porta:1,cporta:'#2f7a7a',acesa:true}:{});
 horizonte(k,-11);pontas(k);faixas(k,-26,30,8.6);k.b(1.4,.12,.7,'#8d6a4c',-.55,0,.05,{oco:1});MV.planta(k,.7,.1,.9);MV.planta(k,1.4,.05,.7,'#4f8a8b');MV.planta(k,-2.1,.1,.8);k.b(.5,.75,.5,'#6c7a80',3.4,0,.1);k.b(.4,.6,.4,'#b88a55',4,0,.2);
 for(let i=0;i<14;i++)k.b(.24,.28,.02,cs[i%6],-5.5+i*1,2.95-Math.abs(6.5-i)*.03+.0,1.9,{oco:1});k.b(15,.02,.02,'#e8dfc6',1,3.22,1.9,{oco:1});MV.poste(k,2.6,4.6);MV.poste(k,-5,4.6);
 for(let i=0;i<8;i++)MV.casa(k,-15+i*4.4,12,Math.PI,cs[(i+2)%6],4.2,2.8);}}
};
const capsula=k=>{k.c(.05,.17,'#e2b04b',4.75,.05,1.55,{oco:1,rz:Math.PI/2,ry:.5});k.c(.055,.03,'#b8842e',4.75,.03,1.55,{oco:1});};
CENAS.farol3={...CENAS.farol,faz(k){CENAS.farol.faz(k);capsula(k);}};
CENAS.farol4={...CENAS.farol,faz(k){CENAS.farol.faz(k);capsula(k);
 k.b(.3,.3,.03,'#f0c23f',4.35,.02,1.35,{oco:1,rx:-.35});k.b(2.6,.03,1.9,'#4f8a8b',4.8,2.35,.75,{oco:1,rx:.12});[[3.55,1.65],[6.05,1.65]].forEach(p=>k.c(.03,2.3,'#e8dfc6',p[0],0,p[1],{s:8,oco:1}));
 [[2.6,.2,2.6,3.1],[2.6,3.1,7,3.1],[7,3.1,7,.2]].forEach(f=>{const dx=f[2]-f[0],dz=f[3]-f[1],L=Math.hypot(dx,dz),n=Math.round(L/.4);for(let i=0;i<n;i++)k.b(L/n,.09,.02,i%2?'#22292e':'#f0c23f',f[0]+dx*(i+.5)/n,.85,f[1]+dz*(i+.5)/n,{oco:1,ry:-Math.atan2(dz,dx)});});[[2.6,3.1],[7,3.1]].forEach(p=>k.c(.04,1,'#e8dfc6',p[0],0,p[1],{s:8,oco:1}));}};
CENAS.forum={lim:[-8,.6,9,8],casa:null,ini:{d:19,az:.3},faz(k){
 piso(k,-28,-12,32,30,PISO.cimento('#7d8582'),2.4,-.05,.3);piso(k,-9,-.2,10,8.6,PISO.hidraulico('#e6dcc4','#b9a98c','#cdbf9f'),.55,0,.5);
 horizonte(k,-15);pontas(k);MV.coqueiro(k,-9.4,3.6,1.25);MV.coqueiro(k,9.8,1.2,1.2);k.b(15,6,5,'#efe6d2',0,.6,-4.4,{r:.05});k.b(15.6,.45,5.6,'#d9cbaa',0,6.6,-4.4,{oco:1});k.b(11.4,.55,2,'#d9cbaa',0,5.2,-1.5,{oco:1});k.b(12,.28,2.6,'#cfc2a4',0,0,-1.2);k.b(12.6,.14,3.1,'#d9cdb2',0,0,-1.1,{oco:1});
 [-5,-3,-1,1,3,5].forEach(x=>{k.c(.24,4.7,'#fffaf0',x,.4,-.75,{oco:1,s:20});k.b(.62,.16,.62,'#e0d3b5',x,.28,-.75,{oco:1});k.b(.6,.16,.6,'#e0d3b5',x,5.05,-.75,{oco:1});});
 k.b(1.7,3,.12,'#6b4b36',0,.6,-1.86,{oco:1});[-4,-2,2,4].forEach(x=>k.b(1,2,.1,'#5f7f92',x,1.7,-1.86,{oco:1}));quadro(k,2.7,.44,0,5.48,-.38,letreiro('FÓRUM','#17324f','#ffffff'),{px:180});k.q(2.8,.54,.08,'#17324f',0,5.21,-.45,{oco:1});
 // banca de café na calçada
 k.b(2.2,.9,.8,'#c8553d',6.6,0,1.6);k.b(2.4,.07,1,'#fff3dd',6.6,.9,1.6,{oco:1});[-1.05,1.05].forEach(u=>k.c(.035,2.2,'#e8dfc6',6.6+u,0,1.95,{oco:1,s:8}));for(let n=0;n<5;n++)k.b(.48,.06,1.6,n%2?'#e2a84b':'#fff3dd',5.64+n*.48,2.2,1.7,{oco:1,rx:.16});k.c(.13,.34,'#9aa4a8',6.1,.97,1.6,{oco:1});[0,.2,.4].forEach(u=>k.c(.045,.09,'#fffaf0',6.7+u,.97,1.7,{oco:1}));
 k.c(.55,.06,'#8d6a4c',3.6,.72,5.9,{s:24});k.c(.05,.72,'#33413f',3.6,0,5.9,{oco:1});[[2.6,5.9],[4.6,5.9],[3.6,6.9]].forEach(p=>k.c(.2,.45,'#4f8a8b',p[0],0,p[1],{s:16}));[[3.4,5.8],[3.8,6],[3.6,5.65]].forEach(p=>k.c(.045,.09,'#fffaf0',p[0],.78,p[1],{oco:1}));
 MV.arvore(k,-6.8,2.4,1.4);MV.arvore(k,8.6,4.6,1.2);MV.planta(k,-4.6,1,1.1);MV.planta(k,4.4,1,1.1);MV.poste(k,-4.4,6.6);MV.carro(k,-3.5,10.8,0);
 const cs=['#e8cf8b','#7fb0a5','#d98a7b','#8fa9c9','#e0a15e','#c5b0d6'];for(let i=0;i<9;i++)if(Math.abs(-18+i*4.5)>9)MV.casa(k,-18+i*4.5,-3,0,cs[i%6],4.1,3.2);for(let i=0;i<9;i++)MV.casa(k,-18+i*4.5,16,Math.PI,cs[(i+3)%6],4.2,3);}};
CENAS.fachada={lim:[-9,2,9,9],casa:null,ini:{livre:1,d:12.5,az:.42,po:1.4,c:[-1.2,2.75,0]},luz:[[-3.6,2.7,2.6],[3.6,2.7,2.6],[0,2.6,2.6]],faz(k){
 materiais();piso(k,-40,5.4,40,11.4,PISO.asfalto(),6,-.05,.55);piso(k,-40,11.4,40,40,PISO.calcada('#b3b0a8'),3,-.04,.8);piso(k,-40,-16,40,5.4,PISO.calcada('#b9bcbe'),2.6,-.02,.5);piso(k,-9.4,1.4,-2.2,4.3,PISO.grama('#5f8a4a'),2,0,.95);piso(k,2.2,1.4,9.4,4.3,PISO.grama('#5f8a4a'),2,0,.95);k.q(80,.14,.25,'#c9ccce',0,-.06,5.4,{oco:1});for(let i=0;i<9;i++)k.q(.5,.006,2.8,'#eceae2',-3.2+i*.8,-.046,8.2,{oco:1});for(let x=-38;x<38;x+=3)if(Math.abs(x)>4.6)k.q(1.4,.006,.13,'#eceae2',x,-.046,8.4,{oco:1});
 const P='#dfe5ea',P2='#c3ccd4',V='#1f4164',O='#d9b25a',W='#f7f9fa',G='#27394a';
 // corpo: dois andares, faixa de vidro, lajes claras
 k.b(17,6.1,6,P,0,0,-3.2,{r:.04});k.q(17.1,.62,6.1,V,0,0,-3.2,{oco:1});[3.12,6.05].forEach(y=>{k.q(17.5,.24,6.6,W,0,y,-3.2,{oco:1});k.q(17.54,.05,6.64,O,0,y-.05,-3.2,{oco:1});});
 [-1,1].forEach(s=>{[.95,3.75].forEach((y,j)=>{const cx=s*5.55;k.q(5.3,1.92,.08,V,cx,y-.06,-.19,{oco:1});for(let i=0;i<5;i++){const ac=(i*3+j*2+(s>0?1:0))%4!==0;k.q(.94,1.78,.05,ac?(i%2?'#ffdc9a':'#f6cf86'):G,cx-2.08+i*1.04,y+.01,-.15,ac?{oco:1,luz:1}:{oco:1,espelho:1});if(ac){k.q(.94,.3+rnd()*.5,.02,'#d8b06a',cx-2.08+i*1.04,y+1.2,-.12,{oco:1,luz:1});}}for(let i=0;i<6;i++)k.q(.07,1.9,.1,W,cx-2.6+i*1.04,y-.05,-.13,{oco:1});k.q(5.3,.05,.1,W,cx,y+.55,-.12,{oco:1});k.q(5.5,.09,.3,W,cx,y-.12,-.08,{oco:1});});for(let i=0;i<7;i++)k.q(.05,2.2,.34,P2,s*(8.25-i*.02)-s*0,3.55,-.1,{oco:1});});
 // torre do símbolo
 k.q(4.9,8,6.4,V,0,0,-2.95,{oco:1});k.q(5.1,.22,6.6,O,0,8,-2.95,{oco:1});[-2.3,2.3].forEach(x=>k.q(.1,4.4,.04,O,x,3.5,.27,{oco:1}));k.c(1.32,.12,O,0,5.95,.27,{oco:1,rx:Math.PI/2,s:48});quadro(k,2.42,2.42,0,5.95,.42,(x,w)=>simbolo(x,w/2,w/2,w*.49),{tr:1,luz:'#ffffff',px:240});
 k.c(.8,.4,W,0,8.2,-2.6,{oco:1,s:32});k.c(.56,.95,'#ffe2a0',0,8.6,-2.6,{oco:1,luz:1,s:28});for(let i=0;i<8;i++){const a=i*Math.PI/4;k.c(.035,.95,V,Math.cos(a)*.6,8.6,-2.6+Math.sin(a)*.6,{oco:1,s:6});}k.c(.82,.6,'#9c3a30',0,9.55,-2.6,{oco:1,r2:.05,s:32});k.e(.1,O,0,10.2,-2.6);
 // entrada de vidro iluminada, marquise e letreiro
 piso(k,-2.1,.3,2.1,3.2,PISO.porcelana('#cdd3d9','#a4adb6'),2.4,.17,.3);k.q(4.2,.16,2.9,W,0,0,1.75,{oco:1});k.q(4.9,.08,3.6,P2,0,0,1.95,{oco:1});
 k.q(3.5,2.72,.05,'#ffe6b4',0,.17,.27,{oco:1,luz:1});[[-1.2,.9,'#c99a5a'],[.95,1.3,'#b9c4cc'],[1.45,.7,'#7f96aa']].forEach(q=>k.q(.5,q[1],.02,q[2],q[0],.17,.31,{oco:1,luz:1}));[-1.75,-.9,0,.9,1.75].forEach(x=>k.q(.08,2.75,.12,G,x,.17,.33,{oco:1}));k.q(3.56,.08,.12,G,0,2.32,.33,{oco:1});[-.12,.12].forEach(x=>k.c(.018,.7,O,x,.95,.44,{oco:1,s:10}));
 k.q(4.7,.36,2.9,W,0,2.96,1.62,{oco:1});k.q(4.74,.06,2.94,O,0,2.94,1.62,{oco:1});[-1.4,0,1.4].forEach(x=>k.q(.6,.02,.3,'#fff3d2',x,2.925,1.9,{luz:1,oco:1}));[-2.05,2.05].forEach(x=>k.c(.075,2.8,'#aeb7bf',x,.16,2.8,{oco:1,s:20,espelho:1}));
 quadro(k,4.5,.62,0,3.66,2.98,letreiro('DELEGACIA DA MARÉ ALTA',V,'#ffffff'),{luz:'#ffffff',px:240});k.q(4.6,.72,.1,V,0,3.3,2.9,{oco:1});
 // jardim, luminárias e folhagem
 [-1,1].forEach(s=>{MV.canteiro(k,s*3.6,3.9,0,2.6);MV.canteiro(k,s*6.7,3.9,0,2.6);MV.planta(k,s*2.75,2.6,1.35);MV.coqueiro(k,s*9.6,2.6,1.15);MV.arvore(k,s*7.6,2.3,1);k.c(.045,2.9,'#39444c',s*4.6,0,2.7,{s:12});k.c(.16,.34,'#fff0c9',s*4.6,2.85,2.7,{luz:1,oco:1,s:20});k.c(.2,.05,'#39444c',s*4.6,3.19,2.7,{oco:1,s:20});});
 MV.carro(k,-5.6,6.55,0);MV.carro(k,6.6,6.55,Math.PI,{cor:'#56728c'});
 [[-17,4,'#93a9c4'],[-27,6,'#d9a46c'],[17,5,'#e2cb8d'],[27,7,'#8fb4ad']].forEach((q,i)=>MV.predio(k,q[0],-1.5,0,8.4,q[1],q[2],{v:i}));[-22,-12.4,12.4,22].forEach((x,i)=>MV.predio(k,x,-15,0,9,8+i%2*2,['#c9ccce','#b7c4cf','#d6cdbd','#a9b7c3'][i],{v:i}));
 const cs=['#e8cf8b','#7fb0a5','#d98a7b','#8fa9c9','#e0a15e','#c5b0d6'];for(let i=0;i<12;i++)MV.casa(k,-25+i*4.5,17,Math.PI,cs[(i+2)%6],4.2,3+(i%3)*.5);}};
