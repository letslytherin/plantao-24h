/* Mundo 3D do Plantão 24h: cenários, bonecos, câmera e caminho. Não conhece história nem questões. */
(function(){
'use strict';
const T=THREE,V3=T.Vector3;
if(T.ColorManagement){T.ColorManagement.enabled=true;T.ColorManagement.legacyMode=false;}
let R,cv,cena,cam,W=1,H=1,nome='',hora='manha',leve=false,rapido=false,K=null,lab,aoChao=null,aoAlvo=null;
const atores={},rot=[];let paredes=[],portais=[],emFoco=[],alvos=[],chuva=null,anel,luzes={},t0=0,quadros=0,lento=0;
const orb={az:.55,po:.86,d:17,c:new V3(12,0,8),alvo:{d:17,c:new V3(12,0,8),az:null,po:null},ox:0,oy:0,tox:0,toy:0,zz:1,tz:1};

/* ---------- geometria junta: quase tudo vira uma malha só ---------- */
const cor=new T.Color(),v=new V3(),cache={};
function rbox(w,h,d,r){r=Math.min(r,w/2,h/2,d/2);const k=[w,h,d,r].map(n=>n.toFixed(3)).join();if(cache[k])return cache[k];
 const g=new T.BoxGeometry(1,1,1,3,3,3),P=g.attributes.position,N=g.attributes.normal,q=[w/2-r,h/2-r,d/2-r];
 for(let i=0;i<P.count;i++){const a=[P.getX(i),P.getY(i),P.getZ(i)],n=a.map(x=>Math.abs(x)>.49?Math.sign(x):0),l=Math.hypot(...n)||1;const s=a.map(x=>Math.sign(x));
  P.setXYZ(i,...s.map((x,j)=>x*q[j]+n[j]/l*r));N.setXYZ(i,n[0]/l,n[1]/l,n[2]/l);}
 return cache[k]=g;}
const cil=(a,b,h,s=18)=>cache['c'+[a,b,h,s]]||(cache['c'+[a,b,h,s]]=new T.CylinderGeometry(a,b,h,s));
const esf=cache.e=new T.SphereGeometry(1,20,14);
class Lote{constructor(){this.p=[];this.n=[];this.c=[];this.i=[];}
 add(g,c,m){const P=g.attributes.position,N=g.attributes.normal,b=this.p.length/3,nm=new T.Matrix3().getNormalMatrix(m);cor.set(c);
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);this.c.push(cor.r,cor.g,cor.b);}
  if(g.index)for(let i=0;i<g.index.count;i++)this.i.push(b+g.index.getX(i));else for(let i=0;i<P.count;i++)this.i.push(b+i);return this;}
 malha(m){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.i);const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;return o;}}
const MT={liso:new T.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:.02}),luz:new T.MeshBasicMaterial({vertexColors:true}),vidro:new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.34,roughness:.08,metalness:.1,depthWrite:false})};
/* cenário: abre um buraco pontilhado no que fica entre a câmera e quem joga */
const FURO={uP:{value:new V3()},uR:{value:0}};MT.cen=MT.liso.clone();
MT.cen.onBeforeCompile=q=>{Object.assign(q.uniforms,FURO);q.vertexShader='varying vec3 vMu;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMu=(modelMatrix*vec4(position,1.)).xyz;');
 q.fragmentShader='varying vec3 vMu;uniform vec3 uP;uniform float uR;\n'+q.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(uR>0.&&vMu.y>1.15){vec3 e=uP-cameraPosition;float L=length(e);e/=L;float h=dot(vMu-cameraPosition,e);if(h<L-.5){float d=length(vMu-cameraPosition-e*h);float t=fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))));if(d<uR&&smoothstep(uR*.6,uR,d)<t)discard;}}');};
const mtx=(x,y,z,o={},w=1,h=1,d=1)=>new T.Matrix4().compose(new V3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0)),new V3(w,h,d));

/* construtor de cena: k.b caixa, k.c cilindro, k.e esfera, k.em móvel girado */
function construtor(){const L={liso:new Lote(),luz:new Lote(),vidro:new Lote()},sol=[];let M=new T.Matrix4(),alvoL=null;
 const k={L,sol,extra:[],
 poe(g,c,m,o){const f=M.clone().multiply(m);(alvoL||(o.luz?L.luz:o.vidro?L.vidro:L.liso)).add(g,c,f);return f;},
 solido(f,w,h,d){const a=[9e9,-9e9,9e9,-9e9];let y0=9e9,y1=-9e9;for(let i=0;i<8;i++){v.set((i&1?.5:-.5)*w,(i&2?.5:-.5)*h,(i&4?.5:-.5)*d).applyMatrix4(f);a[0]=Math.min(a[0],v.x);a[1]=Math.max(a[1],v.x);a[2]=Math.min(a[2],v.z);a[3]=Math.max(a[3],v.z);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);}if(y0<1&&y1>.18)sol.push(a);},
 b(w,h,d,c,x=0,y=0,z=0,o={}){const f=k.poe(rbox(w,h,d,o.r??.035),c,mtx(x,y+h/2,z,o),o);if(!o.oco)k.solido(f,w,h,d);return k;},
 c(r,h,c,x=0,y=0,z=0,o={}){const f=k.poe(cil(o.r2??r,r,h,o.s||18),c,mtx(x,y+h/2,z,o),o);if(!o.oco)k.solido(f,r*2,h,r*2);return k;},
 e(r,c,x,y,z,o={}){k.poe(esf,c,mtx(x,y,z,o,r*(o.sx||1),r*(o.sy||1),r*(o.sz||1)),o);return k;},
 em(x,z,ry,fn,y=0){const a=M;M=M.clone().multiply(mtx(x,y,z,{ry}));fn();M=a;return k;},
 noLote(l,fn){const a=alvoL;alvoL=l;fn();alvoL=a;}};
 return k;}
function tela(w,h,fn,rx=1,rz=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,rz);t.anisotropy=4;return t;}
let sem=7;const rnd=()=>(sem=(sem*16807)%2147483647)/2147483647;
const PISO={
 placa:a=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let i=0;i<150;i++){x.fillStyle=i%2?'#ffffff0d':'#0000000f';x.fillRect(rnd()*w,rnd()*h,4,3);}x.fillStyle='#1b272f8c';x.fillRect(0,0,w,3);x.fillRect(0,0,3,h);x.fillStyle='#ffffff1f';x.fillRect(3,3,w,2);x.fillRect(3,3,2,h);},
 ladrilho:(a,b)=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);x.fillStyle=b;x.fillRect(0,0,w/2,h/2);x.fillRect(w/2,h/2,w/2,h/2);x.strokeStyle='#0002';x.lineWidth=2;x.strokeRect(0,0,w/2,h/2);x.strokeRect(w/2,h/2,w/2,h/2);},
 hidraulico:(a,b,c)=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);const m=w/2;x.fillStyle=b;x.beginPath();x.moveTo(m,8);x.quadraticCurveTo(m+12,m-12,w-8,m);x.quadraticCurveTo(m+12,m+12,m,h-8);x.quadraticCurveTo(m-12,m+12,8,m);x.quadraticCurveTo(m-12,m-12,m,8);x.fill();x.fillStyle=c;[[0,0],[w,0],[0,h],[w,h]].forEach(p=>{x.beginPath();x.arc(p[0],p[1],w*.2,0,7);x.fill();});x.beginPath();x.arc(m,m,w*.07,0,7);x.fill();x.strokeStyle='#0002';x.strokeRect(0,0,w,h);},
 madeira:(a,b)=>(x,w,h)=>{for(let i=0;i<4;i++){x.fillStyle=i%2?a:b;x.fillRect(0,i*h/4,w,h/4);x.fillStyle='#0003';x.fillRect(0,i*h/4,w,2);x.fillRect((i*.37%1)*w,i*h/4,2,h/4);x.fillStyle='#0000000d';for(let j=0;j<4;j++)x.fillRect(rnd()*w,i*h/4+6+rnd()*20,w*.4,2);}},
 grama:a=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let i=0;i<420;i++){x.fillStyle=['#ffffff14','#1f4a2c26','#e8e07a1c'][i%3];x.fillRect(rnd()*w,rnd()*h,2,5);}},
 cimento:(a)=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let i=0;i<260;i++){x.fillStyle=rnd()>.5?'#ffffff12':'#00000012';x.fillRect(rnd()*w,rnd()*h,3,3);}x.strokeStyle='#0002';x.strokeRect(0,0,w,h);}
};
function piso(k,x0,z0,x1,z1,des,esc=1,y=0,rug=.75){const w=x1-x0,d=z1-z0,g=new T.PlaneGeometry(w,d);g.rotateX(-Math.PI/2);const m=new T.Mesh(g,new T.MeshStandardMaterial({map:tela(128,128,des,w/esc,d/esc),roughness:rug}));m.position.set(x0+w/2,y,z0+d/2);m.receiveShadow=true;k.extra.push(m);}
/* parede com vãos. lado: normal para fora (só externas) */
function parede(k,x1,z1,x2,z2,o={}){const hz=z1===z2,len=hz?x2-x1:z2-z1,a=hz?x1:z1,vaos=(o.portas||[]).map(p=>[p[0]-p[1]/2,p[0]+p[1]/2]).sort((p,q)=>p[0]-q[0]);
 const seg=[];let p=a;vaos.forEach(q=>{if(q[0]>p)seg.push([p,q[0]]);p=q[1];});if(p<a+len)seg.push([p,a+len]);
 const faz=(alto,l)=>k.noLote(l&&l.liso,()=>seg.forEach(s=>{const m=(s[0]+s[1])/2,L=s[1]-s[0]+.14,X=hz?m:x1,Z=hz?z1:m,g=(w,h,y,c,op={},e=.14)=>k.b(hz?w:e,h,hz?e:w,c,X,y,Z,{r:.02,...op});
  const jan=alto>2&&o.janelas&&L>2.2;
  if(!jan){g(L,alto,0,o.cor||'#efe3cd');g(L+.02,.16,0,o.rodape||'#8a5a3c',{oco:1},.18);}
  else{g(L,.95,0,o.cor||'#efe3cd');g(L+.02,.16,0,o.rodape||'#8a5a3c',{oco:1},.18);g(L,.5,alto-.5,o.cor||'#efe3cd',{oco:1});const n=Math.max(1,Math.round(L/2.6)),pw=L/n;for(let i=0;i<=n;i++){const u=s[0]-.07+i*pw,q=hz?[u,z1]:[x1,u];k.b(hz?.34:.14,alto-1.4,hz?.14:.34,o.cor||'#efe3cd',q[0],.92,q[1],{oco:1,r:.02});}
   const u=(s[0]+s[1])/2;k.b(hz?L:.07,.07,hz?.07:L,'#fff8ea',hz?u:x1,(alto+.45)/2+.0,hz?z1:u,{oco:1});l.vidro.add(rbox(hz?L:.03,alto-1.4,hz?.03:L,.01),'#a9cfe0',mtx(hz?u:x1,.92+(alto-1.4)/2,hz?z1:u));}
  g(L+.03,.07,alto,o.topo||'#fff6e4',{oco:1},.2);}));
 if(!o.fora){faz(o.alt||1.15,null);return;}
 const A={liso:new Lote(),vidro:new Lote()},B={liso:new Lote(),vidro:new Lote()};faz(2.6,A);faz(.3,B);paredes.push({A,B,n:new V3(o.fora[0],0,o.fora[1]),m:new V3((x1+x2)/2,0,(z1+z2)/2)});}

/* ---------- móveis ---------- */
const MV={
mesa(k,x,z,ry,c='#a8693f',o={}){k.em(x,z,ry,()=>{k.b(1.9,.08,.9,c,0,.7,0);k.b(.5,.62,.75,MV.pe||'#7d4c2c',-.62,.06,0);k.b(.08,.7,.75,MV.pe||'#7d4c2c',.85,0,0);
  if(!o.semPc){k.b(.62,.4,.05,'#26323a',.25,.92,-.18,{oco:1});k.b(.54,.32,.02,o.tela||'#7fc4d8',.25,.96,-.215,{luz:1,oco:1});k.b(.08,.16,.08,'#26323a',.25,.78,-.18,{oco:1});k.b(.5,.03,.18,'#39474f',.25,.78,-.38,{oco:1});}
  k.b(.34,.03,.44,'#fffaf0',-.4,.78,-.1,{oco:1,ry:.2});k.b(.34,.03,.44,'#f3e6c8',-.42,.81,-.08,{oco:1,ry:-.1});k.c(.055,.11,o.caneca||'#c8553d',-.78,.78,.18,{oco:1});if(o.luminaria)MV.lumin(k,.78,-.28);});},
lumin(k,x,z){k.c(.1,.03,'#33413f',x,.78,z,{oco:1});k.c(.02,.4,'#33413f',x,.8,z,{oco:1});k.c(.15,.15,'#ffd98a',x,1.17,z,{oco:1,r2:.08,luz:1});},
cadeira(k,x,z,ry,c='#3f6f73'){k.em(x,z,ry,()=>{k.b(.5,.1,.5,c,0,.42,0,{r:.05,oco:1});k.b(.5,.5,.09,c,0,.52,-.24,{r:.05,oco:1});k.c(.04,.36,'#38424a',0,.08,0,{oco:1});k.b(.46,.06,.08,'#38424a',0,.03,0,{oco:1});k.b(.08,.06,.46,'#38424a',0,.03,0,{oco:1});});},
sofa(k,x,z,ry,c,w=2){k.em(x,z,ry,()=>{k.b(w,.34,.85,c,0,.1,0,{r:.1});k.b(w,.55,.24,c,0,.34,-.34,{r:.1,oco:1});[-1,1].forEach(s=>k.b(.22,.5,.85,c,s*(w/2-.08),.12,0,{r:.1,oco:1}));k.b(w*.42,.13,.6,'#fff3dc',-w*.22,.42,.06,{r:.06,oco:1});k.b(w*.42,.13,.6,'#fff3dc',w*.22,.42,.06,{r:.06,oco:1});});},
planta(k,x,z,e=1,vaso='#c06a45'){k.c(.2*e,.36*e,vaso,x,0,z,{r2:.26*e});for(let i=0;i<9;i++){const a=i*2.4,r=.1+.04*(i%3);k.e(.17*e,i%2?'#3f8a5b':'#5aa66c',x+Math.cos(a)*r*e*1.6,(.5+i*.07)*e,z+Math.sin(a)*r*e*1.6,{sx:.55,sy:1.5,rz:Math.cos(a)*.7,rx:Math.sin(a)*.7});}},
estante(k,x,z,ry,w=1.8,h=1.7){k.em(x,z,ry,()=>{k.b(w,h,.36,'#7d4c2c',0,0,0);const cs=['#c8553d','#e2a84b','#4f8a8b','#38546b','#8f6aa3','#d9cbb0'];for(let l=0;l<Math.floor(h/.5);l++){k.b(w-.1,.4,.06,'#3c2417',0,.08+l*.52,.17,{oco:1,r:.01});for(let i=0;i<w/.13-2;i++){const a=.24+rnd()*.12;k.b(.09,a,.2,cs[Math.floor(rnd()*6)],-w/2+.16+i*.13,.09+l*.52,.12,{oco:1,r:.015});}}});},
bebedouro(k,x,z,ry){k.em(x,z,ry,()=>{k.b(.42,.95,.42,'#4a5963',0,0,0,{r:.04});k.b(.3,.26,.04,'#232d34',0,.55,.2,{oco:1});k.b(.05,.05,.05,'#6fa6d6',-.07,.72,.24,{oco:1});k.b(.05,.05,.05,'#d2553f',.07,.72,.24,{oco:1});k.c(.17,.36,'#a9cfe6',0,.98,0,{oco:1});k.c(.1,.05,'#7fb0d0',0,.94,0,{oco:1});});},
escaninho(k,x,z,ry,n=3){k.em(x,z,ry,()=>{k.b(n*.46,1.75,.45,'#5f7da3');for(let i=0;i<n;i++)for(let j=0;j<2;j++){const u=(i-(n-1)/2)*.46;k.b(.41,.8,.03,'#7f9cc0',u,.06+j*.85,.23,{oco:1,r:.015});k.b(.18,.05,.02,'#eef3f8',u,.66+j*.85,.25,{oco:1,r:.005});k.b(.03,.1,.03,'#33475f',u+.14,.4+j*.85,.25,{oco:1,r:.005});}});},
arquivo(k,x,z,ry,c='#7f959a'){k.em(x,z,ry,()=>{k.b(.55,1.25,.55,c);for(let i=0;i<3;i++){k.b(.47,.34,.03,'#a9bcbf',0,.08+i*.39,.28,{oco:1});k.b(.16,.04,.04,'#3b4a50',0,.24+i*.39,.3,{oco:1});}});},
luz(k,x,z,y=2.5){k.c(.24,.06,'#fff0c4',x,y,z,{oco:1,luz:1});},
tapete(k,x,z,w,d,a,b,ry=0){k.b(w,.025,d,a,x,.004,z,{oco:1,r:.01,ry});k.b(w-.3,.03,d-.3,b,x,.006,z,{oco:1,r:.01,ry});},
carro(k,x,z,ry){k.em(x,z,ry,()=>{k.b(3.6,.55,1.65,'#f1efe8',0,.32,0,{r:.18});k.b(2,.62,1.5,'#f1efe8',-.2,.78,0,{r:.22,oco:1});k.b(2.04,.36,1.3,'#22313a',-.2,.9,0,{r:.12,oco:1});k.b(1.5,.36,1.53,'#22313a',-.2,.9,0,{r:.1,oco:1});k.b(3.62,.13,1.67,'#2f6b78',0,.55,0,{r:.05,oco:1});[[-1.15,.76],[1.15,.76],[-1.15,-.76],[1.15,-.76]].forEach(p=>{k.c(.31,.2,'#1c2429',p[0],.2,p[1],{rx:Math.PI/2,oco:1});k.c(.15,.22,'#aeb9bd',p[0],.19,p[1],{rx:Math.PI/2,oco:1});});[-.5,.5].forEach(s=>{k.b(.05,.16,.32,'#fff2c0',1.79,.5,s,{luz:1,oco:1});k.b(.05,.14,.3,'#d2412f',-1.79,.52,s,{luz:1,oco:1});});k.b(.28,.12,.45,'#d8483a',-.2,1.4,-.32,{luz:1,oco:1});k.b(.28,.12,.45,'#3f86d8',-.2,1.4,.32,{luz:1,oco:1});});},
casa(k,x,z,ry,c,w=4,h=3.2,o={}){k.em(x,z,ry,()=>{k.b(w,h,3,c,0,0,-1.5,{r:.04});k.b(w+.2,.2,3.2,'#fff3dd',0,h,-1.5,{r:.04,oco:1});k.b(w+.1,.35,.1,o.det||'#fff3dd',0,0,.02,{oco:1});const ac=o.acesa??rnd()>.4;[-w*.27,w*.27].forEach((u,i)=>{if(o.porta&&i===0)return;k.b(1.05,1.25,.08,'#fff3dd',u,1,.02,{oco:1});k.b(.85,1.05,.06,ac?'#ffcf7a':'#38505c',u,1.1,.05,{oco:1,luz:ac});k.b(.05,1.05,.08,'#fff3dd',u,1.1,.07,{oco:1});k.b(1.15,.08,.25,'#fff3dd',u,.94,.1,{oco:1});});k.b(.95,2.05,.08,'#fff3dd',o.porta?-w*.27:0,0,.03,{oco:1});k.b(.78,1.92,.08,o.cporta||'#6c4630',o.porta?-w*.27:0,0,.06,{oco:1});});},
arvore(k,x,z,e=1){k.c(.12*e,1.5*e,'#6e4a30',x,0,z,{r2:.09*e});[[0,2,0,.85],[.5,1.8,.2,.6],[-.45,1.75,-.2,.62],[.1,2.5,-.1,.6]].forEach((p,i)=>k.e(p[3]*e,i%2?'#3c7d5a':'#2f6c4d',x+p[0]*e,p[1]*e,z+p[2]*e,{sy:.85}));},
poste(k,x,z){k.c(.06,3.3,'#33413f',x,0,z);k.b(.6,.06,.06,'#33413f',x+.25,3.25,z,{oco:1});k.e(.14,'#ffd98a',x+.52,3.16,z,{luz:1});}
};
function bairro(k,x0,z0,x1,z1){ // rua e casas em volta
 const cs=['#e0a15e','#7fb0a5','#d98a7b','#e8cf8b','#8fa9c9','#c5b0d6'];
 for(let i=0,x=x0-4;x<x1+6;x+=4.6,i++){MV.casa(k,x,z0-6.5,0,cs[i%6],4.2,2.6+rnd()*1.6);}
 for(let i=0,z=z0-1;z<z1+3;z+=4.6,i++)MV.casa(k,x1+7,z,-Math.PI/2,cs[(i+3)%6],4.2,2.6+rnd()*1.6);
 [[x0-2.6,z0-3],[x1+3.6,z1+1.5],[x0-3,z1+2.4],[x1+3.4,z0-2.5]].forEach((p,i)=>MV.arvore(k,p[0],p[1],1+.15*i));
 MV.poste(k,x0-1.6,z1+1.6);MV.poste(k,x1+1.7,z0-1.6);}

/* ---------- identidade: farol sobre a maré ---------- */
function simbolo(x,cx,cy,r){x.save();x.translate(cx,cy);x.scale(r/50,r/50);const p=(c,f)=>{x.fillStyle=c;x.beginPath();f();x.fill();};p('#e2b04b',()=>x.arc(0,0,50,0,7));p('#0f4a54',()=>x.arc(0,0,44,0,7));x.beginPath();x.arc(0,0,44,0,7);x.clip();
 p('#e2b04b55',()=>{x.moveTo(0,-20);x.lineTo(-50,-36);x.lineTo(-50,-6);x.closePath();x.moveTo(0,-20);x.lineTo(50,-36);x.lineTo(50,-6);x.closePath();});p('#fbf4e4',()=>{x.moveTo(-7,-12);x.lineTo(7,-12);x.lineTo(12,28);x.lineTo(-12,28);x.closePath();});p('#b5482a',()=>{x.moveTo(-8.6,0);x.lineTo(8.6,0);x.lineTo(10,11);x.lineTo(-10,11);x.closePath();});p('#ffd978',()=>x.rect(-6,-25,12,11));p('#fbf4e4',()=>{x.rect(-10,-14,20,3);x.moveTo(-9,-25);x.lineTo(0,-34);x.lineTo(9,-25);x.closePath();});
 ['#3f9aa0','#fbf4e4','#1c6873'].forEach((c,i)=>p(c,()=>{const y=21+i*(i===1?6:7);x.moveTo(-50,y+6);for(let u=-50;u<50;u+=20){x.quadraticCurveTo(u+5,y-3,u+10,y+3);x.quadraticCurveTo(u+15,y+8,u+20,y+3);}if(i===1){for(let u=50;u>-50;u-=20){x.quadraticCurveTo(u-5,y+11,u-10,y+6);x.quadraticCurveTo(u-15,y,u-20,y+6);}}else{x.lineTo(50,50);x.lineTo(-50,50);}x.closePath();}));x.restore();}
function quadro(k,w,h,X,Y,Z,des,o={}){const px=o.px||170,t=tela(Math.round(w*px),Math.round(h*px),des);t.wrapS=t.wrapT=T.ClampToEdgeWrapping;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:!!o.tr,toneMapped:false,color:o.luz||'#e6e0d4',depthWrite:!o.tr}));m.rotation.set(o.rx||0,o.ry||0,0,'YXZ');m.position.set(X,Y,Z);k.extra.push(m);return m;}
const letreiro=(t,c,f='#fff6e0')=>(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.strokeStyle='#e2b04b';x.lineWidth=h*.055;x.strokeRect(h*.08,h*.08,w-h*.16,h-h*.16);let s=h*.56;x.textAlign='center';x.textBaseline='middle';do{x.font=`700 ${s}px Georgia,"Noto Serif",serif`;s-=1;}while(x.measureText(t).width>w-h*.5&&s>8);x.fillStyle=f;x.fillText(t,w/2,h*.53);};
/* salas da delegacia: nome, cor, limites, porta [x,z,largura,deitada?], ponto de chegada e quem costuma estar lá */
const SALAS=[
 {id:'recepcao',nome:'Recepção',cor:'#0f4a54',b:[0,4.5,6,11],p:[6,5.6,1.7,1],v:[2.7,7.4],q:'caique'},{id:'patio',nome:'Pátio',cor:'#5c6b6e',b:[0,0,6,4.5],p:[3,4.5,1.4],v:[4.9,3.7]},
 {id:'cartorio',nome:'Cartório',cor:'#1f6f72',b:[6,0,12.5,4.5],p:[9.2,4.5,1.3],v:[10.2,3.2],q:'otavio'},{id:'gabinete',nome:'Gabinete',cor:'#7c2f42',b:[12.5,0,18,4.5],p:[15.2,4.5,1.3],v:[16.4,3.3],q:'iracema'},{id:'oitivas',nome:'Oitivas',cor:'#5a4478',b:[18,0,24,4.5],p:[21,4.5,1.3],v:[21,3.9]},
 {id:'equipe',nome:'Equipe',cor:'#a8691c',b:[6,6.5,18,11],v:[14.8,7.2],q:'jurandir'},{id:'entrevista',nome:'Entrevista',cor:'#6b4a86',b:[18,6.5,24,11],p:[21,6.5,1.3],v:[19.4,8]},
 {id:'acolhimento',nome:'Acolhimento',cor:'#b5583f',b:[0,11,6,15],p:[3,11,1.3],v:[3,12]},{id:'copa',nome:'Copa',cor:'#4b7a35',b:[6,11,10,15],p:[8,11,1.3],v:[8.4,11.9]},{id:'descanso',nome:'Descanso',cor:'#6a6f2c',b:[10,11,14,15],p:[12,11,1.3],v:[12,12.2]},{id:'vestigios',nome:'Vestígios',cor:'#9a6a1c',b:[14,11,18,15],p:[16,11,1.3],v:[15.6,12.6],q:'naira'},{id:'custodia',nome:'Custódia',cor:'#3d5566',b:[18,11,24,15],p:[21,11,1.3],v:[19.6,12]}];
function sinaliza(k){const f='#1f3f63',o='#e2b04b',faixa=(x0,z0,x1,z1)=>{const h=z0===z1,c=[(x0+x1)/2,(z0+z1)/2],L=Math.abs(x1-x0)+Math.abs(z1-z0);k.b(h?L+.3:.3,.012,h?.3:L+.3,f,c[0],.004,c[1],{oco:1,r:.004});k.b(h?L:.05,.014,h?.05:L,o,c[0],.005,c[1],{oco:1,r:.004});};
 faixa(3,5.5,21,5.5);faixa(3,4.9,3,10.6);[9.2,15.2,21].forEach(x=>faixa(x,4.9,x,5.5));faixa(21,5.5,21,6.1);faixa(16.3,5.5,16.3,10.2);faixa(8,10.2,16.3,10.2);[8,12,16].forEach(x=>faixa(x,10.2,x,10.6));
 SALAS.forEach(s=>{if(!s.p)return;const LP=new Lote();let soPlaca=0;k.noLote(LP,()=>{const [x,z,w,dt]=s.p,em=(a,b,h,c,u,y,v,op={})=>dt?k.b(b,h,a,c,x+v,y,z+u,{oco:1,r:.02,...op}):k.b(a,h,b,c,x+u,y,z+v,{oco:1,r:.02,...op});
  [-1,1].forEach(l=>em(.13,.24,2.02,s.cor,l*(w/2+.03),0,0));em(w+.26,.24,.12,s.cor,0,2,0);em(w+.34,.28,.04,'#e2b04b',0,2.12,0);{const E=1.95,Fz=.56;quadro(k,E,Fz,dt?x+1.35:x,.026,dt?z:z+(z>10?.78:.52),(c,W2,H2)=>{const q=H2*.3;c.fillStyle=s.cor;c.beginPath();c.moveTo(q,0);c.arcTo(W2,0,W2,H2,q);c.arcTo(W2,H2,0,H2,q);c.arcTo(0,H2,0,0,q);c.arcTo(0,0,W2,0,q);c.fill();c.strokeStyle='#e2b04b';c.lineWidth=H2*.045;c.stroke();const n=(dt?'Equipe':s.nome).toUpperCase();let f=H2*.5;do{c.font=`700 ${f}px "Segoe UI",Roboto,sans-serif`;f--;}while(c.measureText(n).width>W2-q*2.6);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff6e0';c.fillText(n,W2/2,H2*.54);},{rx:-Math.PI/2,tr:1,luz:'#cfc8bb',px:150});}soPlaca=k.extra.length;
  const W=w+.42,H=.44,t=.62;if(dt){quadro(k,W,H,x+.13,2.31,z,letreiro('Equipe','#a8691c'),{ry:Math.PI/2,rx:-t});quadro(k,W,H,x-.13,2.31,z,letreiro(s.nome,s.cor),{ry:-Math.PI/2,rx:-t});}else{quadro(k,W,H,x,2.31,z+.13,letreiro(s.nome,s.cor),{rx:-t});quadro(k,W,H,x,2.31,z-.13,letreiro(s.nome,s.cor),{ry:Math.PI,rx:-t});}});const [x,z,w,dt]=s.p,g=new T.Group(),u=w/2+.3;g.add(LP.malha(MT.cen));k.extra.splice(soPlaca).forEach(m=>g.add(m));k.extra.push(g);portais.push({g,c:new V3(x,2,z),b:dt?[x-.35,x+.35,z-u,z+u]:[x-u,x+u,z-.35,z+.35]});});
 quadro(k,2.3,2.3,1.45,.036,8,(x,w)=>simbolo(x,w/2,w/2,w*.49),{rx:-Math.PI/2,tr:1,luz:'#cfc8b8'});}
function recheio(k){ // um objeto marcante por sala, sempre em cima de móvel, encostado ou no chão liso
 // cartório: carimbo grande e pilhas de inquérito com fita
 k.em(8.35,1.95,.2,()=>{k.c(.13,.05,'#7d2f22',0,.78,0,{oco:1});k.c(.045,.16,'#c98f5a',0,.83,0,{oco:1});k.e(.07,'#c98f5a',0,1.02,0);});[[7,1.5,5],[7.02,2.05,8],[7,2.6,4]].forEach(p=>{for(let i=0;i<p[2];i++)k.b(.44,.075,.34,i%3?'#e9d7ae':'#d8b26a',p[0]-.45,.02+i*.08,p[1],{oco:1,ry:(i%4-1.5)*.07,r:.012});k.b(.05,.02+p[2]*.08,.36,'#b5482a',p[0]-.45,.01,p[1],{oco:1,r:.005});});
 // gabinete: brasão da casa e bandeiras inventadas
 quadro(k,1.05,1.05,15.2,2.02,.12,(x,w)=>simbolo(x,w/2,w/2,w*.49),{tr:1});[[13.75,'#0f4a54'],[16.05,'#e2b04b']].forEach((p,i)=>{k.c(.022,2.1,'#c9a24a',p[0],0,.35,{oco:1,s:8});k.e(.045,'#e2b04b',p[0],2.13,.35);for(let n=0;n<4;n++)k.b(.1,1.05-n*.06,.05,n%2?mix(p[1],'#000000',.12):p[1],p[0]+.06+n*.085,1-n*.03+.02,.35+(n%2)*.03,{oco:1,r:.02});});
 // oitivas: gravador de rolo e ampulheta
 k.b(.46,.2,.32,'#26323a',20.62,.76,2,{oco:1,r:.04});[-.11,.11].forEach(u=>{k.c(.085,.02,'#e2b04b',20.62+u,.96,1.96,{oco:1});k.c(.03,.03,'#26323a',20.62+u,.96,1.96,{oco:1});});k.e(.022,'#ff5a4a',20.8,.98,2.1,{luz:1});
 // equipe: relógio 24h, quadro com fios e mapa
 quadro(k,1.1,1.1,17.55,2.42,8.8,(x,w)=>{const c=w/2;x.fillStyle='#e2b04b';x.beginPath();x.arc(c,c,c*.98,0,7);x.fill();x.fillStyle='#fbf4e4';x.beginPath();x.arc(c,c,c*.86,0,7);x.fill();x.strokeStyle='#0f4a54';x.lineCap='round';for(let i=0;i<24;i++){const a=i*Math.PI/12;x.lineWidth=i%6?3:7;x.beginPath();x.moveTo(c+Math.sin(a)*c*.78,c-Math.cos(a)*c*.78);x.lineTo(c+Math.sin(a)*c*.68,c-Math.cos(a)*c*.68);x.stroke();}x.lineWidth=9;x.beginPath();x.moveTo(c,c);x.lineTo(c-c*.36,c-c*.2);x.moveTo(c,c);x.lineTo(c+c*.1,c-c*.58);x.stroke();x.fillStyle='#b5482a';x.font=`700 ${c*.3}px Georgia,serif`;x.textAlign='center';x.fillText('24h',c,c*1.52);},{ry:-Math.PI/2,tr:1});
 [[8.15,1.62,8.85,1.65],[8.85,1.65,9.55,1.5],[8.45,1,8.85,1.65],[9.35,.95,8.85,1.65]].forEach(f=>{const dz=f[2]-f[0],dy=f[3]-f[1],L=Math.hypot(dz,dy);k.b(.012,.012,L,'#c8362a',17.57,(f[1]+f[3])/2,(f[0]+f[2])/2,{oco:1,r:.003,rx:-Math.atan2(dy,dz)});});
 quadro(k,1.5,1,7.2,.045,10.1,(x,w,h)=>{x.fillStyle='#e9dfc2';x.fillRect(0,0,w,h);x.fillStyle='#8fc0c4';x.fillRect(w*.72,0,w*.28,h);x.strokeStyle='#fff';x.lineWidth=7;for(let i=1;i<6;i++){x.beginPath();x.moveTo(0,i*h/6+(i%2)*9);x.lineTo(w*.72,i*h/6-6);x.stroke();x.beginPath();x.moveTo(i*w*.12,0);x.lineTo(i*w*.12+12,h);x.stroke();}x.fillStyle='#b5482a';[[.2,.3],[.45,.6],[.62,.25]].forEach(p=>{x.beginPath();x.arc(p[0]*w,p[1]*h,9,0,7);x.fill();});},{rx:-Math.PI/2,luz:'#d8d0bf'});
 // copa: cafeteira
 k.b(.5,.5,.4,'#b5482a',6.75,.96,14.5,{oco:1,r:.06});k.b(.34,.2,.1,'#26323a',6.75,1.02,14.27,{oco:1,r:.02});k.c(.055,.1,'#fffaf0',6.75,1.0,14.24,{oco:1});k.e(.022,'#8fe0a0',6.9,1.36,14.29,{luz:1});k.e(.16,'#e2a84b',7.6,.86,12.7,{sy:.5});[[-.05,.02],[.06,-.03],[0,.06]].forEach((p,i)=>k.e(.06,['#c8553d','#e2b04b','#6c9a5b'][i],7.6+p[0],.94,12.7+p[1]));
 // vestígios: microscópio, lupa e placas numeradas
 k.em(16.5,12.12,-.4,()=>{k.b(.24,.04,.3,'#26323a',0,.8,0,{oco:1});k.b(.06,.36,.07,'#fbf4e4',0,.83,-.09,{oco:1,rx:.12});k.c(.045,.26,'#0f4a54',0,1,.03,{oco:1,rx:.3});k.b(.16,.02,.14,'#e2b04b',0,.94,.05,{oco:1});});[17.2,17.38,17.52].forEach((x,i)=>k.b(.14,.16,.03,'#f0c23f',x,.8,12.2-i*.1,{oco:1,rx:-.3}));
 // acolhimento: quadro, brinquedos e manta
 quadro(k,1.5,1,3,.95,14.86,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f6c98a');g.addColorStop(.6,'#f3a77d');g.addColorStop(.61,'#2c8088');g.addColorStop(1,'#124e58');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff3cf';x.beginPath();x.arc(w*.62,h*.56,h*.17,Math.PI,0);x.fill();x.strokeStyle='#e2b04b';x.lineWidth=14;x.strokeRect(0,0,w,h);},{ry:Math.PI});
 k.b(.5,.28,.34,'#e2a84b',5.3,0,12.1,{oco:1,r:.05});[['#c8553d',5.2,.34,12.1],['#4f8a8b',5.38,.36,12.15],['#6c9a5b',5.3,.44,12.05]].forEach(p=>k.e(.09,...p));
 // descanso: violão e rádio
 k.em(13.72,12.3,-1.2,()=>{k.e(.19,'#c98f5a',0,.3,0,{sz:.4});k.e(.14,'#c98f5a',0,.52,-.03,{sz:.45});k.c(.055,.02,'#3c2417',0,.33,.08,{rx:Math.PI/2,oco:1});k.b(.05,.55,.03,'#5b3422',0,.58,-.06,{oco:1,rx:-.12});});
 // custódia: aviso de direitos
 quadro(k,1.3,.8,23.88,1.75,12.4,(x,w,h)=>{x.fillStyle='#fbf4e4';x.fillRect(0,0,w,h);x.fillStyle='#0f4a54';x.fillRect(0,0,w,h*.26);x.fillStyle='#fff6e0';x.font=`700 ${h*.15}px Georgia,serif`;x.textAlign='center';x.fillText('Seus direitos',w/2,h*.18);x.fillStyle='#2a2420';x.font=`600 ${h*.12}px sans-serif`;['Ficar em silêncio','Ter advogado','Avisar a família'].forEach((t,i)=>x.fillText(t,w/2,h*(.45+i*.19)));},{ry:-Math.PI/2});
 // recepção: painel com o símbolo no balcão
 quadro(k,.62,.62,4.27,.52,8.2,(x,w)=>simbolo(x,w/2,w/2,w*.49),{ry:Math.PI/2,tr:1});quadro(k,.62,.62,3.53,.52,8.2,(x,w)=>simbolo(x,w/2,w/2,w*.49),{ry:-Math.PI/2,tr:1});}
function jardim(k){piso(k,-5.4,-4.6,29.4,19.4,PISO.grama('#5d8f5f'),2,-.022,.95);piso(k,-5.4,6.9,-1.4,9.1,PISO.cimento('#c2bda9'),1,-.014,.7);
 const cerca=(x0,z0,x1,z1)=>{const h=z0===z1,L=Math.abs(x1-x0)+Math.abs(z1-z0),n=Math.round(L/1.3);for(let i=0;i<n;i++){const t=(i+.5)/n;k.b(h?L/n+.05:.55,.5+(i%3)*.05,h?.55:L/n+.05,i%2?'#3f7f55':'#4a8c5e',x0+(x1-x0)*t,0,z0+(z1-z0)*t,{oco:1,r:.16});if(i%2)k.e(.075,['#e2b04b','#e98a66','#fbf4e4'][i%3],x0+(x1-x0)*t+(h?.2:.24),.54,z0+(z1-z0)*t+(h?.24:.2));}};
 cerca(-2.9,17.6,27,17.6);cerca(27,-2.4,27,17.6);cerca(-2.9,10,-2.9,17.6);cerca(-2.9,-2.4,-2.9,6);for(let i=0;i<9;i++)k.b(1.5,.012,.14,'#efe6c8',-6+i*4.2,-.028,22.4,{oco:1,r:.004});for(let i=0;i<9;i++)k.b(.14,.012,1.5,'#efe6c8',-8.6,-.028,-8+i*4.2,{oco:1,r:.004});}

/* ---------- cenários ---------- */
const CENAS={
delegacia:{lim:[-3,-3,27,18],casa:[0,0,24,15],ini:{d:17,az:.55},faz(k){
 piso(k,-24,-22,48,40,PISO.cimento('#53676b'),3,-.03,.32);piso(k,-1.4,-1.4,25.4,16.4,PISO.cimento('#98a3ad'),1.2,-.012);
 MV.pe='#c39158';piso(k,0,0,6,4.5,PISO.cimento('#7b8790'),1.5);piso(k,6,0,12.5,4.5,PISO.placa('#5f7080'),1.1);piso(k,12.5,0,18,4.5,PISO.placa('#4d6077'),1.1);piso(k,18,0,24,4.5,PISO.placa('#5f7080'),1.1);piso(k,6,4.5,24,6.5,PISO.placa('#5a6974'),1);piso(k,0,4.5,6,11,PISO.placa('#5a6974'),1);piso(k,6,6.5,18,11,PISO.placa('#65747f'),1.1);piso(k,18,6.5,24,11,PISO.placa('#5f7080'),1.1);piso(k,0,11,6,15,PISO.placa('#6a7f94'),1.1);piso(k,6,11,10,15,PISO.placa('#74838e'),1);piso(k,10,11,14,15,PISO.placa('#5b6e84'),1.1);piso(k,14,11,18,15,PISO.placa('#6b7a86'),1);piso(k,18,11,24,15,PISO.placa('#57646e'),1.1);
 const f=(a,b,c,d,o)=>parede(k,a,b,c,d,{cor:'#ece6d6',rodape:'#3f5670',topo:'#f6f3ea',...o});
 f(0,0,6,0,{fora:[0,-1],portas:[[2.4,4]],cor:'#b3bcc4'});f(6,0,24,0,{fora:[0,-1],janelas:1});f(24,0,24,15,{fora:[1,0],janelas:1});f(0,15,24,15,{fora:[0,1],janelas:1});f(0,4.5,0,15,{fora:[-1,0],janelas:1,portas:[[8,1.8]]});f(0,0,0,4.5,{fora:[-1,0],cor:'#b3bcc4'});
 f(6,0,6,4.5);f(0,4.5,6,4.5,{portas:[[3,1.4]]});f(6,4.5,24,4.5,{portas:[[9.2,1.3],[15.2,1.3],[21,1.3]]});f(12.5,0,12.5,4.5);f(18,0,18,4.5);f(6,4.5,6,11,{portas:[[5.6,1.7]]});f(6,11,6,15);
 f(18,6.5,18,11);f(18,6.5,24,6.5,{portas:[[21,1.3]]});f(0,11,24,11,{portas:[[3,1.3],[8,1.3],[12,1.3],[16,1.3],[21,1.3]]});f(10,11,10,15);f(14,11,14,15);f(18,11,18,15);
 // pátio
 MV.carro(k,2.6,2.1,0);MV.planta(k,5.4,.6,1.2);
 // recepção
 k.b(.7,1,3.4,'#d6aa70',3.9,0,8.2);k.b(.85,.07,3.6,'#f0dfbf',3.9,1,8.2,{oco:1});k.b(.05,.4,.55,'#26323a',4.0,1.12,7.4,{oco:1});k.b(.18,.12,.24,'#c8553d',3.85,1.07,9.1,{oco:1});k.c(.08,.2,'#4f8a8b',3.8,1.07,8.5,{oco:1});k.e(.13,'#e2a84b',3.8,1.37,8.5);
 [5.6,10.1].forEach(z=>{k.b(1.7,.1,.45,'#4f8a8b',1.3,.42,z,{r:.04});k.b(1.5,.36,.08,'#38424a',1.3,.05,z,{oco:1});});MV.planta(k,.6,6.9,1.1);MV.planta(k,.6,9.1,.9,'#4f8a8b');
 // mural
 k.b(.08,1.15,1.7,'#7d4c2c',6.16,.95,9.3,{oco:1});k.b(.05,1,1.55,'#d9b98a',6.2,1.02,9.3,{oco:1});[['#fffaf0',8.8,1.5],['#f2d06b',9.3,1.45],['#a9d3d8',9.75,1.55],['#fffaf0',9.1,1.1],['#f0b4a2',9.6,1.1]].forEach(p=>k.b(.03,.32,.34,p[0],6.23,p[2],p[1],{oco:1}));
 // acolhimento
 MV.tapete(k,2.8,13,3,2.2,'#7f9ab5','#b4c5d5');MV.sofa(k,.95,13,Math.PI/2,'#5c7ea6');MV.sofa(k,4.7,13,-Math.PI/2,'#5c7ea6',1.1);k.c(.4,.42,'#d6aa70',2.9,0,13);k.c(.05,.14,'#bfe3ea',2.8,.42,12.9,{oco:1});k.b(.2,.09,.14,'#fffaf0',3,.42,13.1,{oco:1});MV.planta(k,.6,14.5,1.2);k.c(.03,1.3,'#7d4c2c',5.4,0,14.4);k.c(.24,.3,'#ffcf8a',5.4,1.3,14.4,{r2:.15,luz:1,oco:1});
 // cartório
 MV.mesa(k,9,1.8,0,'#d6aa70',{luminaria:1});MV.cadeira(k,9,1,0,'#2f3e4d');MV.cadeira(k,8.6,2.9,Math.PI,'#2f3e4d');MV.estante(k,7,.45,0,1.7);MV.arquivo(k,12,2.2,-Math.PI/2,'#5f7da3');MV.arquivo(k,12,2.9,-Math.PI/2,'#5f7da3');
 k.b(1,.72,.6,'#7d4c2c',11.6,0,.55);k.b(.62,.2,.42,'#2d3a3a',11.6,.72,.55,{oco:1});[-.14,.14].forEach(s=>{k.c(.11,.03,'#c9bda2',11.6+s,.92,.52,{oco:1});k.c(.04,.05,'#8a3f2b',11.6+s,.92,.52,{oco:1});});k.b(.07,.03,.05,'#ff6a4a',11.83,.92,.7,{luz:1,oco:1});k.c(.3,.04,'#fffaf0',6.12,1.3,3,{rz:Math.PI/2,oco:1});
 // gabinete
 MV.tapete(k,15.2,2.6,3.2,2.2,'#2f4766','#456284');MV.mesa(k,15.2,1.8,0,'#b98550',{luminaria:1,caneca:'#e2a84b'});MV.cadeira(k,15.2,1,0,'#26344a');MV.cadeira(k,14.6,3,Math.PI,'#2f3e4d');MV.estante(k,17.1,.45,0,1.4);[[13,.6,1.2],[13,1.5,.8],[13.05,3.9,1],[17.5,3.9,1.3]].forEach((p,i)=>MV.planta(k,...p,i%2?'#4f8a8b':'#c06a45'));
 // oitivas
 k.c(.85,.07,'#d6aa70',21,.68,2.2);k.c(.1,.66,'#7d4c2c',21,0,2.2,{oco:1});k.b(.3,.02,.4,'#fffaf0',20.9,.76,2.5,{oco:1});k.c(.045,.12,'#bfe3ea',21.35,.76,1.9,{oco:1});MV.cadeira(k,21,1.05,0,'#3b5673');MV.cadeira(k,22.3,2.2,-Math.PI/2,'#3b5673');MV.cadeira(k,19.7,2.2,Math.PI/2,'#3b5673');MV.cadeira(k,21,3.4,Math.PI,'#3b5673');k.c(.03,1.4,'#33413f',23.4,0,.7);k.b(.24,.16,.2,'#26323a',23.4,1.4,.7,{oco:1,ry:-.8});k.e(.03,'#ff5a4a',23.32,1.55,.82,{luz:1});MV.planta(k,18.6,.7,1);
 // equipe
 MV.mesa(k,9,8.7,0,'#d6aa70',{caneca:'#4f8a8b',luminaria:1});MV.cadeira(k,9,7.9,0,'#2f3e4d');MV.mesa(k,13,8.7,0,'#d6aa70',{caneca:'#e2a84b'});MV.cadeira(k,13,7.9,0,'#2f3e4d');k.b(.16,1.7,2.6,'#7d4c2c',17.75,.25,8.8);k.b(.05,1.45,2.35,'#c99c66',17.65,.4,8.8,{oco:1});[['#fffaf0',8,1.4],['#f2d06b',8.7,1.45],['#fffaf0',9.4,1.35],['#a9d3d8',8.3,.8],['#f0b4a2',9.2,.75]].forEach(p=>{k.b(.03,.32,.4,p[0],17.61,p[2]-.1,p[1],{oco:1});k.e(.03,'#c8362a',17.58,p[2]+.18,p[1]);});MV.arquivo(k,6.45,7.4,Math.PI/2,'#5f7da3');MV.planta(k,11,10.5,1.1);MV.tapete(k,11,7.2,2,1,'#3f6186','#6a89aa');
 // entrevista
 MV.mesa(k,21,9,0,'#d6aa70',{semPc:1});MV.cadeira(k,21,9.8,Math.PI,'#3b5673');MV.cadeira(k,21,8.1,0,'#3b5673');MV.planta(k,23.4,10.4,1);
 // copa
 k.b(3.6,.9,.6,'#f4ead4',8,0,14.55);k.b(3.7,.06,.68,'#7d4c2c',8,.9,14.53,{oco:1});k.b(.7,1.6,.65,'#dfe7e4',9.5,0,13.8,{r:.08});k.c(.13,.32,'#38424a',7,.96,14.5,{oco:1});k.c(.1,.2,'#e8f2f0',7.5,.96,14.5,{oco:1});k.b(.36,.14,.26,'#d9a566',8.3,.96,14.5,{oco:1,r:.06});k.c(.55,.06,'#e2a84b',7.6,.7,12.7);k.c(.07,.7,'#7d4c2c',7.6,0,12.7,{oco:1});MV.cadeira(k,6.8,12.7,Math.PI/2,'#3b5673');MV.cadeira(k,8.45,12.7,-Math.PI/2,'#3b5673');
 // descanso
 k.b(1.2,.4,2.2,'#7d4c2c',10.9,0,13.7);k.b(1.1,.2,2.1,'#f4ead4',10.9,.38,13.7,{r:.08,oco:1});k.b(1.14,.14,1.3,'#5d86a0',10.9,.5,13.3,{r:.06,oco:1});k.b(.7,.16,.4,'#fffaf0',10.9,.56,14.45,{r:.08,oco:1});MV.sofa(k,13.2,13.6,-Math.PI/2,'#5c7ea6',1.5);MV.tapete(k,12.1,13.4,1.2,1.8,'#8aa2ba','#b9c9d8');
 // vestígios
 [14.7,16,17.3].forEach(x=>{k.b(1.1,1.75,.5,'#8b9ba0',x,0,14.6);for(let i=0;i<3;i++)for(let j=0;j<2;j++){k.b(.46,.48,.03,'#b4c2c4',x-.26+j*.52,.1+i*.54,14.34,{oco:1});k.b(.09,.06,.03,'#c8362a',x-.12+j*.52,.32+i*.54,14.32,{oco:1});}});k.b(1.4,.8,.6,'#d6aa70',16.9,0,12.1);k.b(.36,.2,.3,'#d9a566',16.8,.8,12.1,{oco:1});
 // custódia
 for(let x=18.5;x<23.9;x+=.28){if(x>20.4&&x<21.6)continue;k.c(.025,1.9,'#5d6b70',x,0,12.9,{s:8});}k.b(5.7,.07,.07,'#5d6b70',21.05,1.9,12.9,{oco:1});k.b(3,.42,.6,'#c9cfd0',22,0,14.4);k.b(2.9,.1,.55,'#8fa9b5',22,.42,14.4,{oco:1,r:.05});k.b(.22,.16,.2,'#26323a',18.4,2,11.5,{oco:1});k.e(.03,'#ff5a4a',18.5,2.08,11.6,{luz:1});
 [[9,2.4],[15.2,2.4],[21,2.4],[3,8],[9,8.6],[13,8.6],[21,9],[8,13],[12,13],[16,13]].forEach(p=>0);
 MV.escaninho(k,14,10.68,Math.PI,3);MV.bebedouro(k,17.5,10.62,Math.PI);
 sinaliza(k);recheio(k);jardim(k);bairro(k,0,0,24,15);MV.pe=null;}},
loja:{lim:[-1,-1,12,10],casa:[0,0,11,8.5],ini:{d:12,az:.5},faz(k){
 piso(k,-22,-20,34,32,PISO.cimento('#53676b'),3,-.03,.32);piso(k,-1,-1,12,10.2,PISO.cimento('#a9a899'),1.2,-.012);piso(k,0,0,11,8.5,PISO.hidraulico('#f0e2c4','#5f8f8c','#d08a4e'),1);
 const p='#f0d9b5';parede(k,0,0,11,0,{fora:[0,-1],cor:p});parede(k,11,0,11,8.5,{fora:[1,0],cor:p});parede(k,0,0,0,8.5,{fora:[-1,0],cor:p});parede(k,0,8.5,11,8.5,{fora:[0,1],cor:p,janelas:1,portas:[[5.5,2]]});
 k.b(3.6,.95,.75,'#7d4c2c',7.6,0,2.6);k.b(3.8,.07,.9,'#f0dfbf',7.6,.95,2.6,{oco:1});k.b(.6,.28,.5,'#33413f',8.4,1.02,2.6,{oco:1});k.b(.46,.2,.05,'#8fd0b0',8.4,1.3,2.44,{oco:1,luz:1,rx:-.3});k.b(.56,.04,.4,'#c9bda2',8.4,1.02,2.98,{oco:1});k.b(.42,.05,.32,'#8a3f2b',7,1.02,2.6,{oco:1,ry:.2});
 k.b(.9,.5,.06,'#a8693f',4.6,1.3,.12,{oco:1});[-.25,0,.25].forEach((s,i)=>{k.c(.02,.05,'#e2a84b',4.6+s,1.62,.17,{oco:1});if(i<2)k.b(.05,.2,.03,'#d8b04a',4.6+s,1.4,.18,{oco:1});});
 k.b(.16,.14,.3,'#e9ecea',10.75,2.1,.5,{oco:1,ry:-2.4});
 const cs=['#c8553d','#e2a84b','#4f8a8b','#38546b','#8f6aa3','#d98a9b','#6c9a5b'];const rolo=(x,z,ry)=>k.em(x,z,ry,()=>{k.b(2.6,1.7,.5,'#a8693f');for(let l=0;l<3;l++)for(let i=0;i<8;i++)k.c(.12,.46,cs[(i*3+l*2)%7],-1.1+i*.31,.12+l*.53,.2,{oco:1,s:12});});rolo(1.9,.4,0);rolo(.4,3.2,Math.PI/2);rolo(.4,6.2,Math.PI/2);rolo(10.6,5.6,-Math.PI/2);
 k.b(2,.75,1.1,'#b67845',4,0,5.2);cs.forEach((c,i)=>k.b(.24,.12,.7,c,3.2+i*.27,.75,5.2,{oco:1}));MV.planta(k,1,7.8,1);MV.planta(k,10.2,7.8,1.1);bairro(k,0,0,11,8.5);MV.carro(k,10,11.2,Math.PI);}},
rua:{lim:[-7,-1.4,10,7],casa:null,ini:{d:12,az:.25},faz(k){
 piso(k,-26,2.6,30,30,PISO.cimento('#4c5f64'),3,-.05,.28);piso(k,-26,-.4,30,2.6,PISO.hidraulico('#c9c3b2','#8a8f8a','#6e7b7c'),.9,0,.5);
 const cs=['#e8cf8b','#7fb0a5','#d98a7b','#8fa9c9','#e0a15e','#c5b0d6'];for(let i=0;i<9;i++)MV.casa(k,-16+i*4.3,-.5,0,cs[i%6],4.1,2.7+((i*37)%10)/9,i===4?{porta:1,cporta:'#3f7a6c',acesa:true}:{});
 // casa de Josué: varanda e vasos
 k.b(1.6,.12,.8,'#c8765a',.1,0,.1,{oco:1});MV.planta(k,1.2,.1,.8);MV.planta(k,2.4,.05,1);k.b(1.4,.08,.4,'#a8693f',2,.42,.35);k.b(.08,.42,.35,'#7d4c2c',1.45,0,.35,{oco:1});k.b(.08,.42,.35,'#7d4c2c',2.55,0,.35,{oco:1});
 MV.carro(k,5,4.1,0);MV.poste(k,-4.4,2.2);MV.poste(k,7.6,2.2);MV.arvore(k,-6.6,2.1,1);MV.arvore(k,10.4,2,1.2);
 for(let i=0;i<9;i++)MV.casa(k,-18+i*4.5,14,Math.PI,cs[(i+2)%6],4.2,2.8+((i*53)%10)/9);
 k.b(60,.14,.25,'#9a988b',2,-.04,2.65,{oco:1});}},
farol:{lim:[-9,-1.2,12,7],casa:null,ini:{d:14,az:.2},faz(k){
 piso(k,-28,2.6,32,30,PISO.cimento('#4c5f64'),3,-.05,.28);piso(k,-28,-.4,32,2.6,PISO.cimento('#a39e92'),1.1,0,.5);k.b(62,.14,.25,'#9a988b',2,-.04,2.65,{oco:1});
 // galpão
 k.b(9,4.4,5,'#7d8b90',-4,0,-3.1,{r:.05});for(let i=0;i<15;i++)k.b(.08,4.2,.08,'#6c7a80',-8.3+i*.62,.1,-.58,{oco:1});k.b(9.4,.3,5.4,'#59666c',-4,4.4,-3.1,{oco:1});k.b(4,3.1,.12,'#c7b06a',-4.6,0,-.55,{oco:1});for(let i=0;i<7;i++)k.b(3.9,.05,.16,'#a08c4e',-4.6,.3+i*.42,-.54,{oco:1});k.b(1.6,.5,.1,'#e8dfc6',-1.1,3.2,-.55,{oco:1});k.b(.9,1.95,.12,'#3f4b52',-1.1,0,-.55,{oco:1});
 [[-7.6,.4,.7],[-7.1,.9,.5],[-7.9,1.1,.45]].forEach(p=>k.b(p[2],p[2],p[2],'#b88a55',p[0],0,p[1]));
 // oficina
 k.b(6,3.2,4,'#c98f5a',4.6,0,-2.6,{r:.05});k.b(6.2,.25,4.2,'#fff3dd',4.6,3.2,-2.6,{oco:1});k.b(2.8,2.5,.12,'#4f6f86',3.6,0,-.56,{oco:1});for(let i=0;i<6;i++)k.b(2.7,.05,.16,'#3f5a6e',3.6,.25+i*.4,-.55,{oco:1});k.b(.09,.09,.04,'#1c2429',4.2,1.25,-.47,{oco:1});k.b(2.6,.55,.1,'#e2a84b',4.6,2.62,-.54,{oco:1});k.b(.9,1.95,.12,'#6c4630',6.4,0,-.56,{oco:1});[[7.2,.2],[7.2,.75],[7.75,.35]].forEach((p,i)=>k.c(.34,.22,'#22292e',p[0],i===1?0:0,p[1]));
 MV.casa(k,10,-.5,0,'#8fa9c9',4.1,3,{porta:1,cporta:'#7a3f5a',acesa:true});MV.casa(k,-10.8,-.5,0,'#e8cf8b',4.1,2.9,{acesa:true});MV.casa(k,-15,-.5,0,'#d98a7b',4.1,3.3);MV.casa(k,14.4,-.5,0,'#7fb0a5',4.1,3.5);
 MV.poste(k,1,2.2);MV.poste(k,-9.4,2.2);MV.arvore(k,11.6,2.1,1);k.b(1.5,.08,.4,'#a8693f',9.4,.42,.3);k.b(.08,.42,.35,'#7d4c2c',8.8,0,.3,{oco:1});k.b(.08,.42,.35,'#7d4c2c',10,0,.3,{oco:1});
 MV.carro(k,17,4.6,Math.PI);for(let i=0;i<9;i++)MV.casa(k,-18+i*4.5,14,Math.PI,['#e8cf8b','#7fb0a5','#d98a7b','#8fa9c9','#e0a15e','#c5b0d6'][i%6],4.2,2.8+((i*53)%10)/9);}},
feira:{lim:[-8,-3,10,7],casa:null,ini:{d:13,az:.3},faz(k){
 piso(k,-28,-12,32,30,PISO.cimento('#7d8582'),2.2,-.02,.35);piso(k,-9,-3.5,11,7.5,PISO.cimento('#a8a292'),1,0,.5);
 const fr=[['#d8483a','#e2a84b','#f0c23f'],['#5f9a4c','#8fbb5a','#d8643f'],['#e0873a','#c8553d','#f0d27a'],['#7a5a9a','#5f9a4c','#e2a84b']];
 const banca=(x,z,ry,a,b,i,cel)=>k.em(x,z,ry,()=>{k.b(2.6,.8,1.1,'#a8693f');k.b(2.7,.07,1.2,'#d9b98a',0,.8,0,{oco:1});[-1.25,1.25].forEach(u=>[-.55,.65].forEach(w=>k.c(.035,2.2,'#e8dfc6',u,0,w,{oco:1,s:8})));for(let n=0;n<6;n++)k.b(.47,.06,1.7,n%2?a:b,-1.18+n*.47,2.2,.05,{oco:1,rx:.16});
  if(cel)for(let n=0;n<8;n++)k.b(.13,.03,.24,'#22292e',-1+n*.28,.88,.1,{oco:1,ry:.1*(n%3)});else for(let u=0;u<3;u++){k.b(.75,.16,.8,'#c79a62',-.85+u*.85,.87,0,{oco:1});for(let n=0;n<8;n++)k.e(.1,fr[i%4][u],-1.1+u*.85+(n%4)*.17,1.08,-.18+Math.floor(n/4)*.3);}});
 banca(-5.5,-.6,0,'#c8553d','#fff3dd',0);banca(-1.8,-.6,0,'#4f8a8b','#fff3dd',1);banca(1.9,-.6,0,'#e2a84b','#fff3dd',2);banca(6.4,-.4,-.25,'#5a74a8','#fff3dd',3,1);banca(-5,4.8,Math.PI,'#6c9a5b','#fff3dd',3);banca(-1,5,Math.PI,'#c8553d','#fff3dd',2);
 [[3.6,5.2],[4.2,4.7],[-7.4,2]].forEach(p=>k.b(.55,.4,.55,'#c79a62',p[0],0,p[1]));MV.arvore(k,9.6,4.6,1.2);MV.arvore(k,-8.6,-2.4,1.1);MV.poste(k,3.9,-2.4);
 const cs=['#e8cf8b','#7fb0a5','#d98a7b','#8fa9c9','#e0a15e','#c5b0d6'];for(let i=0;i<9;i++)MV.casa(k,-17+i*4.4,-5,0,cs[i%6],4.1,2.8+((i*37)%10)/8);for(let i=0;i<9;i++)MV.casa(k,-18+i*4.5,15,Math.PI,cs[(i+2)%6],4.2,3);}},
praca:{lim:[-8,-5,9,7],casa:null,ini:{d:13,az:.45},faz(k){
 piso(k,-28,-26,32,30,PISO.cimento('#4c5f64'),3,-.05,.3);piso(k,-8.6,-5.6,9.6,7.6,PISO.cimento('#5f8a5c'),.8,-.02,.95);piso(k,-8.6,-.9,9.6,1.9,PISO.hidraulico('#d9cfb8','#a8a08c','#7f8f86'),.9,0,.5);piso(k,-.9,-5.6,1.9,7.6,PISO.hidraulico('#d9cfb8','#a8a08c','#7f8f86'),.9,.004,.5);
 k.c(1.5,.4,'#cfc6b2',.5,0,.5,{s:28});k.c(1.3,.06,'#5f9fb0',.5,.38,.5,{oco:1,s:28});k.c(.16,1,'#cfc6b2',.5,.4,.5,{oco:1});k.e(.24,'#cfc6b2',.5,1.5,.5);
 const banco=(x,z,ry)=>k.em(x,z,ry,()=>{k.b(1.7,.09,.48,'#a8693f',0,.42,0);k.b(1.7,.42,.07,'#a8693f',0,.56,-.22,{oco:1});[-.7,.7].forEach(u=>k.b(.08,.42,.4,'#33413f',u,0,0,{oco:1}));});banco(4.2,-1.5,0);banco(-4,-1.5,0);banco(4.2,2.5,Math.PI);banco(-4,2.5,Math.PI);
 [[-6.4,-3.8,1.4],[-2.6,-3.9,1.1],[3.2,-4,1.3],[7.4,-3.6,1.1],[-6.8,5.2,1.2],[-2.4,5.6,1],[3.4,5.4,1.3],[7.8,4.8,1.2]].forEach(p=>MV.arvore(k,...p));MV.poste(k,2.6,-1.4);MV.poste(k,-2,2.4);MV.poste(k,6.6,2.4);
 const cs=['#e8cf8b','#7fb0a5','#d98a7b','#8fa9c9','#e0a15e','#c5b0d6'];for(let i=0;i<9;i++)MV.casa(k,-17+i*4.4,-10,0,cs[i%6],4.1,2.8+((i*37)%10)/8,{acesa:i%2===0});for(let i=0;i<9;i++)MV.casa(k,-18+i*4.5,15,Math.PI,cs[(i+3)%6],4.2,3);}},
travessa:{lim:[-6,-1.2,8,5],casa:null,ini:{d:11,az:.3},faz(k){
 piso(k,-28,-.4,32,5.4,PISO.hidraulico('#a9a594','#8a8778','#77766a'),.7,0,.4);piso(k,-28,5.4,32,30,PISO.cimento('#4c5f64'),3,-.05,.3);
 const cs=['#8fa9c9','#e0a15e','#7fb0a5','#c5b0d6','#e8cf8b','#d98a7b'];for(let i=0;i<9;i++)MV.casa(k,-15.5+i*4,-.5,0,cs[i%6],3.9,2.9+((i*41)%10)/7,i===4?{porta:1,cporta:'#2f7a7a',acesa:true}:{});
 k.b(1.4,.12,.7,'#a8693f',-.55,0,.05,{oco:1});MV.planta(k,.7,.1,.9);MV.planta(k,1.4,.05,.7,'#4f8a8b');MV.planta(k,-2.1,.1,.8);k.b(.5,.75,.5,'#6c7a80',3.4,0,.1);k.b(.4,.6,.4,'#b88a55',4,0,.2);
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
 k.b(15,6,5,'#efe6d2',0,.6,-4.4,{r:.05});k.b(15.6,.45,5.6,'#d9cbaa',0,6.6,-4.4,{oco:1});k.b(11.4,.55,2,'#d9cbaa',0,5.2,-1.5,{oco:1});k.b(12,.28,2.6,'#cfc2a4',0,0,-1.2);k.b(12.6,.14,3.1,'#d9cdb2',0,0,-1.1,{oco:1});
 [-5,-3,-1,1,3,5].forEach(x=>{k.c(.24,4.7,'#fffaf0',x,.4,-.75,{oco:1,s:20});k.b(.62,.16,.62,'#e0d3b5',x,.28,-.75,{oco:1});k.b(.6,.16,.6,'#e0d3b5',x,5.05,-.75,{oco:1});});
 k.b(1.7,3,.12,'#7d4c2c',0,.6,-1.86,{oco:1});[-4,-2,2,4].forEach(x=>k.b(1,2,.1,'#5f7f92',x,1.7,-1.86,{oco:1}));k.b(2.6,.5,.12,'#a8693f',0,5.22,-.46,{oco:1});
 // banca de café na calçada
 k.b(2.2,.9,.8,'#c8553d',6.6,0,1.6);k.b(2.4,.07,1,'#fff3dd',6.6,.9,1.6,{oco:1});[-1.05,1.05].forEach(u=>k.c(.035,2.2,'#e8dfc6',6.6+u,0,1.95,{oco:1,s:8}));for(let n=0;n<5;n++)k.b(.48,.06,1.6,n%2?'#e2a84b':'#fff3dd',5.64+n*.48,2.2,1.7,{oco:1,rx:.16});k.c(.13,.34,'#9aa4a8',6.1,.97,1.6,{oco:1});[0,.2,.4].forEach(u=>k.c(.045,.09,'#fffaf0',6.7+u,.97,1.7,{oco:1}));
 k.c(.55,.06,'#a8693f',3.6,.72,5.9,{s:24});k.c(.05,.72,'#33413f',3.6,0,5.9,{oco:1});[[2.6,5.9],[4.6,5.9],[3.6,6.9]].forEach(p=>k.c(.2,.45,'#4f8a8b',p[0],0,p[1],{s:16}));[[3.4,5.8],[3.8,6],[3.6,5.65]].forEach(p=>k.c(.045,.09,'#fffaf0',p[0],.78,p[1],{oco:1}));
 MV.arvore(k,-6.8,2.4,1.4);MV.arvore(k,8.6,4.6,1.2);MV.planta(k,-4.6,1,1.1);MV.planta(k,4.4,1,1.1);MV.poste(k,-4.4,6.6);MV.carro(k,-3.5,10.8,0);
 const cs=['#e8cf8b','#7fb0a5','#d98a7b','#8fa9c9','#e0a15e','#c5b0d6'];for(let i=0;i<9;i++)if(Math.abs(-18+i*4.5)>9)MV.casa(k,-18+i*4.5,-3,0,cs[i%6],4.1,3.2);for(let i=0;i<9;i++)MV.casa(k,-18+i*4.5,16,Math.PI,cs[(i+3)%6],4.2,3);}};
CENAS.fachada={lim:[-9,2,9,9],casa:null,ini:{d:19,az:.32,po:1.27,c:[0,2.5,0]},luz:[[-3.2,2.6,2.4],[3.2,2.6,2.4]],faz(k){
 piso(k,-34,5.4,34,34,PISO.cimento('#46585d'),3,-.05,.22);piso(k,-34,-14,34,5.4,PISO.cimento('#a9a595'),1.2,-.02,.4);piso(k,-9.4,1.6,-1.6,4.4,PISO.grama('#4f8456'),1.4,0,.95);piso(k,1.6,1.6,9.4,4.4,PISO.grama('#4f8456'),1.4,0,.95);k.b(68,.14,.25,'#c9c2ac',0,-.06,5.4,{oco:1});for(let i=0;i<9;i++)k.b(.62,.012,2.6,'#efe6c8',-3.2+i*.8,-.045,7.2,{oco:1,r:.004});
 const P='#f2e4c8',V='#14555f',O='#e2b04b',C='#fff6e2';
 // corpo do prédio: base escura, paredes claras, frisos dourados
 k.b(16,.7,6,V,0,0,-3.2,{r:.06});k.b(15.7,5.2,5.7,P,0,.6,-3.2,{r:.06});[3.05,5.75].forEach(y=>k.b(16.05,.16,6.05,O,0,y,-3.2,{oco:1,r:.05}));k.b(16.3,.5,6.3,C,0,5.9,-3.2,{oco:1,r:.12});
 // torre central com o símbolo
 k.b(4.7,7.3,6.2,P,0,0,-2.9,{r:.08,oco:1});k.b(5.1,.42,6.6,C,0,7.3,-2.9,{oco:1,r:.12});k.b(4.9,.14,6.4,O,0,7.16,-2.9,{oco:1});k.c(1.25,.16,O,0,5.05,.28,{oco:1,rx:Math.PI/2,s:36});quadro(k,2.3,2.3,0,5.13,.4,(x,w)=>simbolo(x,w/2,w/2,w*.49),{tr:1,luz:'#ffffff',px:200});
 // farolete no alto
 k.c(.95,.5,V,0,7.7,-2.6,{oco:1,s:24});k.c(.62,.95,'#ffd978',0,8.2,-2.6,{oco:1,luz:1,s:20});for(let i=0;i<8;i++){const a=i*Math.PI/4;k.c(.045,.95,V,Math.cos(a)*.66,8.2,-2.6+Math.sin(a)*.66,{oco:1,s:6});}k.c(.95,.75,'#b5482a',0,9.15,-2.6,{oco:1,r2:.06,s:24});k.e(.12,O,0,9.98,-2.6);
 // portal
 k.b(4,.16,2.1,'#cfc4a8',0,0,1.3,{oco:1,r:.04});k.b(3.4,.32,1.5,'#dcd2b8',0,0,1,{oco:1,r:.04});[-1.35,1.35].forEach(x=>{k.c(.17,2.75,C,x,.3,1.35,{oco:1,s:20});k.b(.48,.16,.48,O,x,.3,1.35,{oco:1});k.b(.48,.16,.48,O,x,2.95,1.35,{oco:1});});k.b(3.7,.42,1.9,V,0,3.1,.95,{oco:1,r:.08});k.b(3.8,.1,2,O,0,3.5,.95,{oco:1});
 k.b(2,2.6,.1,'#ffdc93',0,.32,.24,{oco:1,luz:1});k.b(.09,2.6,.14,V,0,.32,.27,{oco:1});[-1.04,1.04].forEach(x=>k.b(.14,2.7,.2,V,x,.3,.27,{oco:1}));k.b(2.1,.12,.16,V,0,2.05,.27,{oco:1});[-.16,.16].forEach(x=>k.b(.04,.5,.06,O,x,1.1,.36,{oco:1}));
 quadro(k,3.5,.38,0,3.31,1.92,letreiro('DELEGACIA DA MARÉ ALTA',V,'#ffe7b0'),{luz:'#ffffff',px:230});
 // janelas acesas
 [-6.6,-4.9,-3.2,3.2,4.9,6.6].forEach((x,i)=>[1.05,3.7].forEach((y,j)=>{const ac=(i*3+j*2)%4!==1;k.b(1.16,1.62,.12,C,x,y-.06,-.33,{oco:1});k.b(.94,1.4,.08,ac?'#ffd07c':'#3f5f6b',x,y+.05,-.29,{oco:1,luz:ac});k.b(.05,1.4,.1,C,x,y+.05,-.26,{oco:1});k.b(.94,.05,.1,C,x,y+.75,-.26,{oco:1});k.b(1.3,.1,.34,O,x,y-.13,-.2,{oco:1});if(!j)for(let n=0;n<5;n++)k.e(.15,n%2?'#4a8c5e':'#3f7f55',x-.44+n*.22,y+.05,-.05,{sy:.8});}));
 // jardim, bancos e luminárias
 [-1,1].forEach(s=>{for(let i=0;i<6;i++)k.b(1.22,.5+(i%2)*.06,.5,i%2?'#3f7f55':'#4a8c5e',s*(2.6+i*1.22),0,4.1,{oco:1,r:.17});for(let i=0;i<14;i++)k.e(.08,['#e2b04b','#e98a66','#fbf4e4'][i%3],s*(2.3+i*.52),.6,4.32);MV.planta(k,s*2.15,1.9,1.25,'#b5482a');MV.arvore(k,s*8.3,2.6,1.55);k.c(.06,2.7,'#22444a',s*4.6,0,2.9,{oco:1});k.c(.2,.36,'#ffdc93',s*4.6,2.7,2.9,{oco:1,luz:1,r2:.26});k.c(.3,.12,'#22444a',s*4.6,3.06,2.9,{oco:1,r2:.05});});
 MV.carro(k,-5.4,6.9,0);const cs=['#e8cf8b','#7fb0a5','#d98a7b','#8fa9c9','#e0a15e','#c5b0d6'];[-24.6,-20.2,-15.8,-11.4,11.4,15.8,20.2,24.6].forEach((x,i)=>MV.casa(k,x,-.6,0,cs[i%6],4.2,3+((i*37)%10)/8));for(let i=0;i<12;i++)MV.casa(k,-25+i*4.5,20,Math.PI,cs[(i+2)%6],4.2,3+(i%3)*.5);}};
let semChuva=false;function seco(b){semChuva=b;if(chuva)chuva.visible=!b;if(cena&&hora)clima(hora);}
const SOL={ceu:'#a9d3e4',h:['#f2f8ff','#c2a07a',.86],s:['#ffedc4',1.35],q:0};
const CEU={manha:{ceu:'#8fa9ae',h:['#dcecf0','#a88f70',.78],s:['#ffe9c8',.95],q:.0},tarde:{ceu:'#a49a8c',h:['#f3e2cc','#94775c',.74],s:['#ffc98d',1],q:.2},noite:{ceu:'#162530',h:['#8fb0cf','#6e5440',.62],s:['#b9cdf0',.4],q:.95}};
let ENV=null;
function ambienteLuz(){if(ENV||!R)return ENV;const t=tela(256,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);[[0,'#dfeaf2'],[.34,'#f6f3ea'],[.5,'#f3e3c8'],[.56,'#c9a985'],[1,'#8f7358']].forEach(s=>g.addColorStop(...s));x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#ffffff';[[30,26,44,20],[120,18,60,16],[200,30,34,20]].forEach(r=>{x.shadowColor='#fff';x.shadowBlur=14;x.fillRect(...r);});});t.mapping=T.EquirectangularReflectionMapping;const p=new T.PMREMGenerator(R);ENV=p.fromEquirectangular(t).texture;p.dispose();t.dispose();return ENV;}
function ceu(c){const t=tela(4,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,c[0]);g.addColorStop(.62,c[1]);g.addColorStop(1,c[2]);x.fillStyle=g;x.fillRect(0,0,w,h);});t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t;}
const FUNDO={sol:['#6fb4dc','#bfe0ec','#f4ead2'],manha:['#7f9fae','#b4c8cb','#dcdccb'],tarde:['#8a8fa0','#d0ab8c','#efc99a'],noite:['#0a1d2b','#16394a','#3d5a63']},FORCA={manha:.5,tarde:.46,noite:.27};
function clima(q){hora=q;const c=semChuva&&q==='manha'?SOL:CEU[q];if(cena.background&&cena.background.dispose)cena.background.dispose();cena.background=ceu(FUNDO[c===SOL?'sol':q]);cena.environment=ambienteLuz();{const f=FORCA[q];MT.gente.envMapIntensity=f*1.25;MT.liso.envMapIntensity=MT.cen.envMapIntensity=f;MT.vidro.envMapIntensity=f*1.6;cena.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial&&o.material.map)o.material.envMapIntensity=f;});}cena.fog=new T.Fog(c.ceu,30,64);luzes.h.color.set(c.h[0]);luzes.h.groundColor.set(c.h[1]);luzes.h.intensity=c.h[2]*.62;luzes.s.color.set(c.s[0]);luzes.s.intensity=c.s[1]*1.12;luzes.p.forEach(l=>l.intensity=c.q);}
function solta(o){o.traverse(x=>{if(x.isMesh||x.isLineSegments){if(!Object.values(cache).includes(x.geometry))x.geometry.dispose();if(x.material.map){x.material.map.dispose();x.material.dispose();}}});}
function poeCena(n,q){if(q)hora=q;if(n===nome){clima(hora);return;}
 if(cena)solta(cena);Object.keys(atores).forEach(a=>delete atores[a]);paredes=[];portais=[];emFoco=[];nome=n;sem=7;cena=new T.Scene();const D=CENAS[n];K=construtor();D.faz(K);
 cena.add(K.L.liso.malha(MT.cen));const l=K.L.luz.malha(MT.luz);l.castShadow=false;cena.add(l);K.extra.forEach(m=>cena.add(m));
 paredes.forEach(p=>['A','B'].forEach(s=>{const g=new T.Group();g.add(p[s].liso.malha(MT.liso));if(p[s].vidro.p.length){const q=p[s].vidro.malha(MT.vidro);q.castShadow=false;g.add(q);}p[s]=g;cena.add(g);}));
 luzes.h=new T.HemisphereLight();luzes.s=new T.DirectionalLight();const c=D.casa||[-7,-3,10,7],cx=(c[0]+c[2])/2,cz=(c[1]+c[3])/2;luzes.s.position.set(cx-9,20,cz+11);luzes.s.target.position.set(cx,0,cz);const sc=luzes.s.shadow.camera,q2=Math.max(c[2]-c[0],c[3]-c[1])*.62+2;sc.left=sc.bottom=-q2;sc.right=sc.top=q2;sc.far=50;luzes.s.shadow.mapSize.set(2048,2048);luzes.s.shadow.bias=-.0005;luzes.s.shadow.normalBias=.03;luzes.s.shadow.radius=3.5;luzes.s.castShadow=!leve;cena.add(luzes.h,luzes.s,luzes.s.target);
 luzes.p=(D.casa?[[.25,.6],[.62,.55]]:[[.35,.5]]).map(p=>{const l=new T.PointLight('#ffbf73',0,15,1.4);l.position.set(c[0]+(c[2]-c[0])*p[0],3,c[1]+(c[3]-c[1])*p[1]);cena.add(l);return l;});if(D.luz)luzes.p=luzes.p.concat(D.luz.map(p=>{const l=new T.PointLight('#ffc67a',0,9,1.3);l.position.set(...p);cena.add(l);return l;}));
 anel=new T.Mesh(new T.RingGeometry(.3,.38,32),new T.MeshBasicMaterial({color:'#ffd27a',transparent:true,opacity:.85,depthWrite:false}));anel.rotation.x=-Math.PI/2;anel.visible=false;cena.add(anel);
 fazChuva(D,c);clima(hora);malhaNav(D.lim);orb.par=orb.antes=orb.alvo.az=null;orb.d=orb.alvo.d=D.ini.d;orb.az=D.ini.az;orb.po=D.ini.po||.86;giro=0;orb.alvo.az=orb.alvo.po=null;if(D.ini.c)orb.c.set(...D.ini.c);else orb.c.set(cx,0,cz);orb.alvo.c.copy(orb.c);R&&(R.shadowMap.needsUpdate=true);}
function fazChuva(D,c){const n=leve?260:900,p=new Float32Array(n*6);chuva=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:'#dcecf2',transparent:true,opacity:.32}));const b=[];for(let i=0;i<n;i++){let x,z;do{x=c[0]-9+rnd()*(c[2]-c[0]+18);z=c[1]-8+rnd()*(c[3]-c[1]+16);}while(D.casa&&x>D.casa[0]-.2&&x<D.casa[2]+.2&&z>D.casa[1]-.2&&z<D.casa[3]+.2);b.push([x,rnd()*9,z,7+rnd()*4]);}
 chuva.geometry.setAttribute('position',new T.BufferAttribute(p,3));chuva.userData.b=b;chuva.frustumCulled=false;cena.add(chuva);chuva.visible=!semChuva;}

/* ---------- caminho (A*) ---------- */
let N=null;const PASSO=.25;
function malhaNav(l){const w=Math.ceil((l[2]-l[0])/PASSO),h=Math.ceil((l[3]-l[1])/PASSO),g=new Uint8Array(w*h);K.sol.forEach(a=>{const x0=Math.max(0,Math.floor((a[0]-.2-l[0])/PASSO)),x1=Math.min(w-1,Math.floor((a[1]+.2-l[0])/PASSO)),z0=Math.max(0,Math.floor((a[2]-.2-l[1])/PASSO)),z1=Math.min(h-1,Math.floor((a[3]+.2-l[1])/PASSO));for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)g[z*w+x]=1;});N={w,h,g,l};}
const cel=(x,z)=>[Math.max(0,Math.min(N.w-1,Math.floor((x-N.l[0])/PASSO))),Math.max(0,Math.min(N.h-1,Math.floor((z-N.l[1])/PASSO)))],pos=(x,z)=>[N.l[0]+(x+.5)*PASSO,N.l[1]+(z+.5)*PASSO];
function livre(c){if(!N.g[c[1]*N.w+c[0]])return c;for(let r=1;r<24;r++){let m=null,md=9e9;for(let z=-r;z<=r;z++)for(let x=-r;x<=r;x++){if(Math.max(Math.abs(x),Math.abs(z))!==r)continue;const X=c[0]+x,Z=c[1]+z;if(X<0||Z<0||X>=N.w||Z>=N.h||N.g[Z*N.w+X])continue;const d=x*x+z*z;if(d<md){md=d;m=[X,Z];}}if(m)return m;}return c;}
function ve(a,b){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*2);for(let i=0;i<=n;i++){const x=Math.round(a[0]+(b[0]-a[0])*i/n),z=Math.round(a[1]+(b[1]-a[1])*i/n);if(N.g[z*N.w+x])return false;}return true;}
function caminho(x0,z0,x1,z1){const a=livre(cel(x0,z0)),b=livre(cel(x1,z1)),W=N.w,ini=a[1]*W+a[0],fim=b[1]*W+b[0],G=new Float32Array(W*N.h).fill(1e9),de=new Int32Array(W*N.h).fill(-1),fila=[[0,ini]];G[ini]=0;const he=i=>Math.hypot(i%W-b[0],Math.floor(i/W)-b[1]);let ult=ini,mh=he(ini);
 while(fila.length){let m=0;for(let i=1;i<fila.length;i++)if(fila[i][0]<fila[m][0])m=i;const [,u]=fila.splice(m,1)[0];if(he(u)<mh){mh=he(u);ult=u;}if(u===fim)break;const ux=u%W,uz=Math.floor(u/W);for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dz)continue;const x=ux+dx,z=uz+dz;if(x<0||z<0||x>=W||z>=N.h||N.g[z*W+x])continue;if(dx&&dz&&(N.g[uz*W+x]||N.g[z*W+ux]))continue;const n=z*W+x,c=G[u]+(dx&&dz?1.414:1);if(c<G[n]-.001){if(G[n]>=1e9||true)fila.push([c+he(n),n]);G[n]=c;de[n]=u;}}}
 const p=[];for(let u=ult;u!==-1;u=de[u])p.unshift([u%W,Math.floor(u/W)]);const s=[p[0]];let i=0;while(i<p.length-1){let j=p.length-1;while(j>i+1&&!ve(p[i],p[j]))j--;s.push(p[j]);i=j;}return s.slice(1).map(c=>pos(...c));}

/* ---------- bonecos: peças moldadas (fonte/gente/molda.js) numa malha só, com ossos ---------- */
const mix=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString(T.SRGBColorSpace);
const CAB={curto:1,black:1,cachos:1,coque:1,longo:1,trancas:1,raspado:1,calvo:1};
const PADRAO={pele:'#b97a56',cab:'curto',corCab:'#2b1c16',camisa:'#4f8a8b',calca:'#39485a',sapato:'#2a2320',alt:1,larg:1};
const FORMA='iracema naira samira rosana luzia ivone zuleide iara renata alzira lucia neide celeste pmdan amb1 fig1 fig3 marina tereza joana dalva correg livia selma nilza'.split(' ');
const LETRA={P:['111','101','111','100','100'],M:['10001','11011','10101','10001','10001'],C:['111','100','100','100','111']};
function escreve(l,t,cor,x,y,z,p,ry=0){let w=0;[...t].forEach(c=>w+=LETRA[c][0].length+1);w--;let o=0;[...t].forEach(c=>{LETRA[c].forEach((ln,j)=>[...ln].forEach((v,i)=>{if(v==='1'){const u=(o+i-(w-1)/2)*p;l.add(rbox(p,p,.01,.002),cor,mtx(x+(ry?-u:u),y-j*p,z));}}));o+=LETRA[c][0].length+1;});}
function veste(a){if(a.roupa==='farda')return{...a,camisa:'#6f7f8c',calca:'#56636f',sapato:'#1b2024',saia:'',casaco:'',cracha:'',manga:0,farda:1};if(a.roupa==='colete')return{...a,colete:1};return a;}
let sombraMat=null;const sombraGeo=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
function sombra(){if(!sombraMat){sombraMat=new T.MeshBasicMaterial({map:tela(64,64,(x,w)=>{const g=x.createRadialGradient(w/2,w/2,2,w/2,w/2,w/2);g.addColorStop(0,'#1a1410aa');g.addColorStop(.45,'#1a141050');g.addColorStop(1,'#1a141000');x.fillStyle=g;x.fillRect(0,0,w,w);}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});}const m=new T.Mesh(sombraGeo,sombraMat);m.position.y=.034;m.scale.set(.8,1,.66);m.renderOrder=1;return m;}
const MO=window.MOLDES,RAW=(b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer;})(MO.b),PC={};MO.b=null;
const peca=n=>PC[n]||(PC[n]=(([nv,ni,p,q,e,t])=>({nv,ni,p:new Int16Array(RAW,p,nv*3),n:new Int8Array(RAW,q,nv*3),e:new Uint8Array(RAW,e,nv*6),i:new Uint16Array(RAW,t,ni)}))(MO.m[n]));
/* pele e pano com um fio de luz no contorno: tira a cara de plástico */
MT.gente=new T.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:0});
MT.gente.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <output_fragment>','float bei=1.-saturate(dot(normalize(vViewPosition),normal));outgoingLight+=diffuseColor.rgb*(vec3(.12,.07,.05)*bei+vec3(.5,.5,.56)*bei*bei*bei)+vec3(.035,.04,.05)*bei*bei*bei;\n#include <output_fragment>');};
const gau=(x,c,l)=>Math.exp(-(((x-c)/l)**2)),arco=(R,r,a)=>cache['a'+[R,r,a]]||(cache['a'+[R,r,a]]=new T.TorusGeometry(R,r,6,14,a).rotateZ(Math.PI/2-a/2)),esp=cache.ep=new T.SphereGeometry(1,12,9);
const fioG=(k,pts,r)=>cache['f'+k]||(cache['f'+k]=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V3(...p))),12,r,6));
const OS=['raiz','corpo','tronco','cabeca','bE','cE','bD','cD','pE','jE','pD','jD','olhos','boca'],PAI=[-1,0,1,2,2,4,2,6,1,8,1,10,3,3];
function boneco(a0,fem){const a=veste({...PADRAO,...a0});fem=!!(fem||a.fem);const s=fem?'f':'m',L=a.larg,bar=(a.barriga||1)-1,an=MO.a[s],O=MO.o,ox=O.OMB[s];
 const lx=x=>x+Math.sign(x)*Math.min(Math.abs(x),.17)*(L-1),HC=O.CAB,hz=n=>HC[2]+an[n]*.95;
 const rep=[[0,0,0],[0,0,0],[0,.8,0],[0,1.32,-.008],[lx(-ox),O.OY,-.004],[0,-O.COT,0],[lx(ox),O.OY,-.004],[0,-O.COT,0],[lx(-.077),.76,0],[0,-.37,0],[lx(.077),.76,0],[0,-.37,0],[0,HC[1]+.004,hz('olho')],[0,HC[1]-.082,hz('boca')]];
 const bs=OS.map((n,i)=>{const b=new T.Bone(),r=rep[i],p=PAI[i];b.name=n;if(p<0||[4,6,8,10].includes(p))b.position.set(...r);else b.position.set(r[0]-(rep[p]?rep[p][0]:0),r[1]-(p===1&&i>=8?0:rep[p][1]),r[2]-rep[p][2]);return b;});PAI.forEach((p,i)=>p>=0&&bs[p].add(bs[i]));bs[4].rotation.z=-O.AB;bs[6].rotation.z=O.AB;
 const P=[],Nn=[],C=[],SI=[],SW=[],I=[],c1=new T.Color(),c2=new T.Color();
 const junta=(n,co,tinge,mexe)=>{const q=peca(n),b=P.length/3;c1.set(co);for(let i=0;i<q.nv;i++){let x=q.p[i*3]/1e4,y=q.p[i*3+1]/1e4,z=q.p[i*3+2]/1e4;const e=i*6,A=q.e[e]/255,w1=q.e[e+4]/255,w2=q.e[e+5]/255,d=1-A;c2.copy(c1);if(tinge)tinge(x,y,z,c2);
   if(mexe){[x,y,z]=mexe(x,y,z,q.n[i*3]/127,q.n[i*3+1]/127,q.n[i*3+2]/127);}
   if(bar&&z>-.05&&y>.7&&y<1.2)z+=bar*.27*gau(y,.95,.12)*Math.max(0,1-(x/.17)**2)*Math.min(1,(z+.05)/.1);if(bar&&y>.7&&y<1.2&&Math.abs(x)<.2)x*=1+bar*.5*gau(y,.93,.13);
   P.push(lx(x),y,z);Nn.push(q.n[i*3]/127,q.n[i*3+1]/127,q.n[i*3+2]/127);C.push(c2.r*(1-d*.8),c2.g*(1-d),c2.b*(1-d*.96));SI.push(q.e[e+1],q.e[e+2],q.e[e+3],0);SW.push(1-w1-w2,w1,w2,0);}for(let i=0;i<q.ni;i++)I.push(b+q.i[i]);};
 const solto=(osso,f,pre)=>{const l=new Lote();f(l);const b=P.length/3;for(let i=0;i<l.p.length;i+=3){v.set(l.p[i],l.p[i+1],l.p[i+2]);if(pre)v.applyMatrix4(pre);if(bar&&osso===2&&v.z>0)v.z+=bar*.27*gau(v.y,.95,.12)*Math.max(0,1-(v.x/.17)**2);P.push(osso===2?lx(v.x):v.x,v.y,v.z);v.set(l.n[i],l.n[i+1],l.n[i+2]);if(pre)v.transformDirection(pre);Nn.push(v.x,v.y,v.z);C.push(l.c[i],l.c[i+1],l.c[i+2]);SI.push(osso,0,0,0);SW.push(1,0,0,0);}l.i.forEach(i=>I.push(b+i));};
 const cor2=(h,t)=>(c)=>c.lerp(cor.set(h),t),rosa=cor2('#e2584a',.2),lab=cor2(mix(a.pele,'#b02a40',.6),fem?.62:.24),Hm=mtx(HC[0],HC[1],HC[2],{},.95,.95,.95);
 /* pele */
 junta('cabeca_'+s,a.pele,(x,y,z,c)=>{const X=Math.abs(x)/.95,Y=(y-HC[1])/.95;if(z<.07)return;const b=gau(X,.078,.03)*gau(Y,-.046,.024);if(b>.05){cor.set('#e2584a');c.lerp(cor,b*.13*Math.min(1,.25+c1.r*1.2));}const l=gau(X,0,.024)*gau(Y,-.0875,.0105);if(l>.1&&!a.barba){cor.set(mix(a.pele,'#b8304a',.62));c.lerp(cor,l*(fem?.75:.22));}});
 junta('mao_'+s,a.pele);if(!a.manga)junta('braco_'+s,a.pele);
 /* cabelo */
 junta(a.cab,a.corCab,(x,y,z,c)=>{const t=.5+.5*Math.sin(x*90+z*60);c.lerp(cor.set('#ffffff'),.035*t);},a.farda&&((x,y,z)=>{const Y=y-HC[1],k=Math.max(0,Math.min(1,(Y-.03)/.03));if(!k)return[x,y,z];const X=x,W=Y-.025,Q=z+.005,l=Math.hypot(X,W,Q),f=1+(Math.min(l,.128)/l-1)*k;return[X*f,HC[1]+.025+W*f,Q*f-.005];}));if(a.barba)junta('barba',a.barba);if(a.farda)junta('bone','#22303d');
 /* roupa */
 const mg=a.casaco||a.camisa;junta((a.manga&&!a.casaco?'camisalonga_':'camisa_')+s,a.camisa,null,(a.casaco||a.colete||a.farda)&&((x,y,z,nx,ny,nz)=>{const d=.014*Math.min(1,Math.max(0,(Math.abs(x)-.045)/.03))*(a.casaco||Math.abs(x)<.16?1:0);return[x-nx*d,y-ny*d,z-nz*d];}));if(a.casaco)junta((a.jaleco?'jaleco_':'casaco_')+s,a.casaco);if(a.colete)junta('colete_'+s,'#20282e');if(a.farda)junta('colete_'+s,'#2b3a4a');
 if(a.saia){junta('pernas_f',a.pele);junta('saia_f',a.saia);}else junta('calca_'+s,a.calca);
 {const so=mix(a.sapato,'#ffffff',.5);junta(a.farda?'bota':'sapato',a.sapato,(x,y,z,c)=>{if(y<.015)c.set(so);});}
 /* rosto: olhos, sobrancelhas, boca */
 const iris={'#f0c9ab':'#4f7a5c','#e6b792':'#6b4a26','#e0ad86':'#54687a'}[a.pele]||'#4a2a16',zo=an.olho,cil1='#1a100d';
 solto(12,l=>[-1,1].forEach(k=>{const ry=k*.34,x=k*.056;l.add(esp,'#fffdf8',mtx(x,.004,zo-.0035,{ry},.0275,.0215,.0085));l.add(esp,iris,mtx(x-k*.0015,.0035,zo+.0018,{ry:ry*.8},.0162,.0182,.0052));l.add(esp,mix(iris,'#ffd9a0',.35),mtx(x-k*.0015,-.004,zo+.0036,{ry:ry*.8},.0098,.0076,.0038));l.add(esp,'#0f0807',mtx(x-k*.0015,.0035,zo+.0052,{ry:ry*.8},.0088,.0102,.0028));l.add(esp,'#ffffff',mtx(x+.0045,.0105,zo+.0078,{},.0043,.0046,.0016));l.add(esp,'#ffffff',mtx(x-.006,-.0035,zo+.0072,{},.002,.002,.001));
  l.add(arco(.0285,fem?.0042:.003,2.5),cil1,mtx(x,.0035,zo-.0008,{ry,rz:-k*.1},1,.79,1));if(fem)l.add(rbox(.013,.0045,.004,.002),cil1,mtx(k*.0835,.0165,zo-.0105,{ry:k*.6,rz:k*.55}));}),Hm);
 solto(3,l=>{const cs=a.corSob||mix(a.corCab,'#1a100c',.4);[-1,1].forEach(k=>l.add(fioG('s'+s+k,an.cenho.map(p=>[p[0]*k,p[1],p[2]]),fem?.0036:.0052),cs,mtx(0,0,.0012)));
  if(a.barba){[-1,1].forEach(k=>l.add(esf,a.barba,mtx(k*.02,-.063,.14,{rz:-k*.28,ry:k*.35},.026,.0095,.011)));}
  if(a.oculos){[-1,1].forEach(k=>{l.add(arco(.0355,.0036,6.283),a.oculos,mtx(k*.058,.002,zo+.0125,{ry:k*.2}));l.add(rbox(.006,.007,.13,.002),a.oculos,mtx(k*.121,.008,zo-.06,{ry:-k*.36}));});l.add(arco(.012,.003,2.4),a.oculos,mtx(0,0,zo+.017));}
  if(a.brinco)[-1,1].forEach(k=>{l.add(esp,a.brinco,mtx(k*.153,-.052,-.008,{},.0095,.0095,.0095));l.add(esp,a.brinco,mtx(k*.154,-.071,-.008,{},.007,.012,.007));});
  if(a.implante){l.add(cil(.024,.024,.012,16),'#e9f1f2',mtx(.158,.062,-.058,{rz:Math.PI/2}));l.add(rbox(.012,.05,.02,.005),'#4f8a8b',mtx(.163,.004,-.034));}
  if(a.farda)l.add(cil(.016,.016,.008,16),'#e2b04b',mtx(0,.108,.1535,{rx:1.3}));},Hm);
 {const zb=an.boca+(a.barba?.009:.0015),zl=an.bocal+(a.barba?.012:.002),r=(x,y)=>[x,y,zb-(zb-zl)*(x/.03)**2],w=fem?.029:.031;solto(13,l=>{l.add(fioG('b'+s+(a.barba?1:0),[r(-w,.0075),r(-w*.6,-.0005),r(0,-.004),r(w*.6,-.0005),r(w,.0075)],.0028),mix(a.pele,'#5a1218',.72),mtx(0,-.081,0));},Hm);}
 /* detalhes da roupa */
 solto(2,l=>{const gola=a.farda?a.camisa:a.gola||mix(a.camisa,'#ffffff',a.casaco?.1:.22);l.add(cache.go||(cache.go=new T.TorusGeometry(.0655,.0115,8,26).rotateX(Math.PI/2+.3)),gola,mtx(0,1.256,.006,{},fem?.94:1.12,1,fem?.92:1.04));
  const zf=y=>(fem?[.109,.121,.09]:[.106,.118,.096])[y>1.14?2:y>1.03?1:0]+(a.casaco?.004:0);
  if(a.casaco&&!a.jaleco)[.86,.95].forEach(y=>l.add(esp,mix(a.casaco,'#000000',.4),mtx(.03,y,zf(.9)+.022,{},.0085,.0085,.004)));
  if(a.cracha&&!a.colete&&!a.farda){const c=a.cracha===1?'#22313a':a.cracha,z=a.casaco?.006:0;[-1,1].forEach(k=>l.add(fioG('c'+s+k+z,[[k*.056,1.262,.05],[k*.046,1.205,fem?.088:.092],[k*.03,1.12,fem?.127:.121],[k*.012,1.05,fem?.127:.118],[0,1.02,fem?.122:.115]],.0036),c,mtx(0,0,z)));l.add(rbox(.062,.082,.008,.006),'#fffaf0',mtx(0,.978,(fem?.113:.114)+z));l.add(rbox(.062,.018,.01,.004),'#14555f',mtx(0,1.009,(fem?.114:.115)+z));l.add(esp,a.pele,mtx(0,.985,(fem?.118:.119)+z,{},.0125,.0145,.003));}
  if(a.colete||a.farda){const z=fem?.152:.147,o='#f0c23f';if(a.colete){escreve(l,'PC',o,.07,1.17,z-.022,.0095);escreve(l,'PC',o,0,1.14,-(fem?.122:.134),.021,1);}else{escreve(l,'PM','#f6ead2',0,1.165,z-.012,.0115);escreve(l,'PM','#f6ead2',0,1.14,-(fem?.122:.134),.018,1);}
   [-1,1].forEach(k=>{l.add(rbox(.072,.078,.03,.01),a.farda?'#22303d':'#161c21',mtx(k*.072,.985,z-.008,{ry:k*.18}));l.add(rbox(.074,.02,.034,.007),a.farda?'#1a2630':'#0f1417',mtx(k*.072,1.018,z-.007,{ry:k*.18}));});}
  if(a.farda){const c=cache.ci||(cache.ci=new T.CylinderGeometry(1,1,.042,28,1,true));l.add(c,'#171b1f',mtx(0,.815,0,{},fem?.171:.164,1,fem?.124:.121));l.add(rbox(.045,.036,.012,.005),'#d9c27a',mtx(0,.815,fem?.124:.121));}});
 if(a.farda)[-1,1].forEach(k=>solto(k<0?4:6,l=>{l.add(rbox(.012,.06,.05,.006),'#e2b04b',mtx(k*.053,-.1,0));l.add(rbox(.015,.042,.034,.005),'#2b3a4a',mtx(k*.053,-.1,0));},mtx(rep[k<0?4:6][0],O.OY,0,{rz:k*O.AB})));
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));geo.setAttribute('color',new T.Float32BufferAttribute(C,3));geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(SI,4));geo.setAttribute('skinWeight',new T.Float32BufferAttribute(SW,4));geo.setIndex(I);
 const g=new T.Group(),o=new T.SkinnedMesh(geo,MT.gente);o.add(bs[0]);o.updateMatrixWorld(true);o.bind(new T.Skeleton(bs),new T.Matrix4());o.frustumCulled=false;o.castShadow=o.receiveShadow=true;g.add(o,sombra());g.scale.setScalar(a.alt);
 const [,corpo,tronco,cabeca,bE,cE,bD,cD,pE,jE,pD,jD,olhos,boca]=bs;bE.rotation.z=-.11;bD.rotation.z=.11;bE.dobra=cE;bD.dobra=cD;pE.dobra=jE;pD.dobra=jD;
 return{g,corpo,tronco,cabeca,olhos,boca,bE,bD,pE,pD,ap:a0,f:0,vel:0,gir:0,senta:false,fala:false,rota:null,pisca:rnd()*4,des:rnd()*9};}
function poe(id,ap,x,z,gr=0,o={}){let a=atores[id];if(!a){a=atores[id]=boneco(ap||(window.ELENCO[id]||{}).ap||{},FORMA.includes(id));a.id=id;cena.add(a.g);}a.rota&&a.fim&&a.fim();a.rota=null;a.g.position.set(x,0,z);a.gir=gr*Math.PI/180;a.g.rotation.y=a.gir;a.senta=!!o.senta;a.rotina=o.rotina||null;a.ronda=o.ronda||null;a.lento=!!o.ronda;a.ri=o.ri||0;a.prox=o.ronda?.2:4+rnd()*8;return a;}
/* aparelho na mão direita: 'fone' vai ao ouvido, 'ht' vai à frente da boca */
const POSE={fone:{bD:[-1.5,-2.3,-.12],cx:.05},ht:{bD:[-.95,-2.05,-.62],cx:.12}};
function segura(id,t){const a=atores[id];if(!a)return;if(a.apar){a.bD.dobra.remove(a.apar);a.apar.traverse(o=>o.isMesh&&(o.geometry.dispose(),o.material.dispose()));a.apar=null;}a.tel=t||null;if(!t)return;
 const g=new T.Group(),p=(w,h,d,c,x,y,z,e)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:c,emissive:e||'#000000'}));m.position.set(x,y,z);g.add(m);};
 if(t==='fone'){p(.05,.2,.036,'#1d2a33',0,0,0);p(.062,.05,.056,'#1d2a33',-.02,.085,0);p(.062,.05,.056,'#1d2a33',-.02,-.085,0);}
 else{p(.062,.13,.04,'#20282e',0,0,0);p(.012,.11,.012,'#0e1316',.02,.115,0);p(.044,.03,.006,'#8fe0b0',0,.03,.022,'#2f7a50');p(.044,.045,.006,'#39454d',0,-.03,.022);}
 g.position.set(...(t==='fone'?[-.03,-.27,0]:[0,-.27,.05]));g.rotation.set(...(t==='fone'?[.25,0,0]:[2.6,0,0]));a.bD.dobra.add(g);a.apar=g;}
function tira(id){const a=atores[id];if(!a)return;a.fim&&a.fim();cena.remove(a.g);a.g.traverse(o=>o.isMesh&&o.geometry.dispose());delete atores[id];const b=document.getElementById('hum-'+id);b&&b.remove();}
function anda(id,x,z,exato){const a=atores[id];if(!a)return Promise.resolve();a.fim&&a.fim();a.senta=false;if(rapido){const c=caminho(a.g.position.x,a.g.position.z,x,z).pop();if(c)a.g.position.set(c[0],0,c[1]);return Promise.resolve();}
 a.rota=caminho(a.g.position.x,a.g.position.z,x,z);if(exato)a.rota.push([x,z]);return new Promise(r=>{let feito=false;a.fim=()=>{if(feito)return;feito=true;a.fim=null;clearTimeout(tm);r();};const tm=setTimeout(()=>{const u=a.rota&&a.rota[a.rota.length-1];if(u)a.g.position.set(u[0],0,u[1]);a.rota=null;a.fim&&a.fim();},a.lento?26000:9000);if(!a.rota.length)a.fim();});}
function vira(id,o){const a=atores[id],b=atores[o];if(a&&b&&a!==b&&!a.senta)a.gir=Math.atan2(b.g.position.x-a.g.position.x,b.g.position.z-a.g.position.z);}
/* quem está por perto, de pé, se volta para quem fala */
function ouve(id){const a=atores[id];if(a)Object.values(atores).forEach(b=>{if(b===a||b.senta||b.rota||b.ronda)return;const dx=a.g.position.x-b.g.position.x,dz=a.g.position.z-b.g.position.z;if(Math.hypot(dx,dz)<3.2&&Math.abs(volta1(Math.atan2(dx,dz)-b.gir))>1.3)b.gir=Math.atan2(dx,dz);});}
function humor(id,s){const a=atores[id];if(!a||rapido)return;let e=document.getElementById('hum-'+id);if(!e){e=document.createElement('i');e.id='hum-'+id;e.className='hum';lab.appendChild(e);}e.textContent=s;a.hum=2.6;}
const foto=()=>({n:nome,h:hora,a:Object.values(atores).map(a=>({id:a.id,ap:a.ap,x:a.g.position.x,z:a.g.position.z,gr:a.gir*180/Math.PI,o:{senta:a.senta,rotina:a.rotina,ronda:a.ronda,ri:a.ri}}))});
function volta(f){poeCena(f.n,f.h);Object.keys(atores).forEach(i=>{if(!f.a.some(a=>a.id===i))tira(i);});f.a.forEach(a=>poe(a.id,a.ap,a.x,a.z,a.gr,a.o));}

/* ---------- câmera ---------- */
let seg=null,giro=0,tg=0;
function foco(ids,d){const p=ids.map(i=>atores[i]).filter(Boolean);if(!p.length)return;seg=null;emFoco=p;const c=orb.alvo.c.set(0,0,0);p.forEach(a=>c.add(a.g.position));c.multiplyScalar(1/p.length);c.y=.9;orb.alvo.d=d||(p.length>1?Math.max(7,p[0].g.position.distanceTo(p[p.length-1].g.position)*2.1):6.6);orb.alvo.po=1.02;if(!d)angulo(p,c);if(rapido)corta();}
/* escolhe de que lado filmar a conversa: rosto de quem fala à vista, ninguém na frente. Só muda quando muda o grupo. */
/* mapa grosso (cubos de 20 cm) do que fica na altura das pessoas; feito uma vez por cenário, sem as paredes, que já somem sozinhas */
const EY0=.95,EY1=3.4,vox=(x,y,z)=>(Math.floor(x*5)+400)*1000+(Math.floor(z*5)+400)+Math.floor(y*5)*1e6;let estN=null,estG=null;
function estorvos(){if(estN===cena)return estG;estN=cena;const g=estG=new Set(),fora=new Set();paredes.forEach(w=>{fora.add(w.A);fora.add(w.B);});portais.forEach(p=>fora.add(p.g));Object.values(atores).forEach(a=>fora.add(a.g));const A=new V3(),B=new V3(),C=new V3();cena.updateMatrixWorld();
 const anda1=o=>{if(fora.has(o)||o===anel||!o.visible)return;const G=o.geometry;if(o.isMesh&&!o.isSkinnedMesh&&G&&G.attributes.position&&!(o.material.transparent&&o.material.opacity<.6)){const P=G.attributes.position,I=G.index,N3=I?I.count:P.count;for(let i=0;i<N3;i+=3){const q=k=>I?I.getX(i+k):i+k;A.fromBufferAttribute(P,q(0)).applyMatrix4(o.matrixWorld);B.fromBufferAttribute(P,q(1)).applyMatrix4(o.matrixWorld);C.fromBufferAttribute(P,q(2)).applyMatrix4(o.matrixWorld);if(Math.max(A.y,B.y,C.y)<EY0||Math.min(A.y,B.y,C.y)>EY1)continue;
   const n=Math.min(60,Math.ceil(Math.max(A.distanceTo(B),A.distanceTo(C),B.distanceTo(C))/.17));for(let u=0;u<=n;u++)for(let w=0;w<=n-u;w++){const f=u/n,h=w/n,e=1-f-h,y=A.y*e+B.y*f+C.y*h;if(y>EY0&&y<EY1)g.add(vox(A.x*e+B.x*f+C.x*h,y,A.z*e+B.z*f+C.z*h));}}}
  o.children.forEach(anda1);};anda1(cena);return g;}
function angulo(p,c){const k=nome+p.map(a=>a.id).sort().join()+Math.round(c.x)+','+Math.round(c.z);if(k===orb.par)return;orb.par=k;if(orb.antes==null)orb.antes=orb.az;const b0=CENAS[nome].ini.az,L=[],outros=Object.values(atores);
 for(let i=-12;i<=12;i++){const az=b0+i*.12,sx=Math.sin(az),cz=Math.cos(az);let n=Math.abs(i*.12)*.35+Math.abs(volta1(az-orb.az))*.12;
  p.forEach((a,j)=>{const q=a.g.position,ol=Math.sin(a.gir)*sx+Math.cos(a.gir)*cz;n+=Math.max(0,.12-ol)*(j?1.6:2.2);
   outros.forEach(o=>{if(o===a)return;const dx=o.g.position.x-q.x,dz=o.g.position.z-q.z,f=dx*sx+dz*cz,l=Math.abs(dx*cz-dz*sx);if(f>0&&f<3.2&&l<.75)n+=(.75-l)*2.6*(p.includes(o)?1:1.3);if(!p.includes(o)&&f>.9&&f<4&&l<2.2)n+=.3;});});L.push([n,az]);}
 /* placa, mural ou árvore na frente do rosto ou do peito conta contra; para quando nada pode ganhar do melhor */
 L.sort((a,b)=>a[0]-b[0]);const D=orb.alvo.d,s=Math.sin(1.02),g=estorvos();let bom=L[0],mn=1e9;
 for(const x of L){if(x[0]>=mn)break;const ex=c.x+D*s*Math.sin(x[1]),ey=c.y+D*Math.cos(1.02),ez=c.z+D*s*Math.cos(x[1]);let n=x[0];
  p.forEach((a,j)=>{for(const [y,m] of a.senta?[[1.15,2.4],[.95,1]]:[[1.5,2.4],[1.1,1.4]]){let dx=ex-a.g.position.x,dy=ey-y,dz=ez-a.g.position.z;const l=Math.hypot(dx,dy,dz);dx/=l;dy/=l;dz/=l;for(let r=.45;r<l-.3;r+=.12){const Y=y+dy*r;if(Y>=EY1)break;if(g.has(vox(a.g.position.x+dx*r,Y,a.g.position.z+dz*r))){n+=m*(j?.8:1);break;}}}});
  if(n<mn){mn=n;bom=x;}}
 orb.alvo.az=orb.az+volta1(bom[1]-orb.az);}
const volta1=d=>Math.atan2(Math.sin(d),Math.cos(d));
function livraAz(){orb.par=null;if(orb.antes!=null){if(orb.alvo.az!=null)orb.alvo.az=orb.az+volta1(orb.antes-orb.az);orb.antes=null;}}
function segue(id,d){seg=id;emFoco=[];livraAz();orb.alvo.po=.84;orb.alvo.d=d||(CENAS[nome].ini.d*(W<H?1.45:.95));}
function corta(){if(orb.alvo.az!=null)orb.az=orb.alvo.az;if(orb.alvo.po!=null)orb.po=orb.alvo.po;orb.c.copy(orb.alvo.c);orb.d=orb.alvo.d;orb.ox=orb.tox;orb.oy=orb.toy;orb.zz=orb.tz;}
function desloca(x,y,z=1){orb.tox=x;orb.toy=y;orb.tz=z;}
function camera(dt){const k=1-Math.exp(-dt*3.6);if(seg&&atores[seg]){orb.alvo.c.copy(atores[seg].g.position);orb.alvo.c.y=.7;}orb.c.lerp(orb.alvo.c,k);orb.d+=(orb.alvo.d-orb.d)*k;orb.ox+=(orb.tox-orb.ox)*k;orb.oy+=(orb.toy-orb.oy)*k;orb.zz+=(orb.tz-orb.zz)*k;const D=orb.d*orb.zz;if(orb.alvo.po!=null){orb.po+=(orb.alvo.po-orb.po)*k;}if(orb.alvo.az!=null)orb.az+=(orb.alvo.az-orb.az)*k*.8;
 if(giro){tg+=dt;orb.az=CENAS[nome].ini.az+Math.sin(tg*.16)*giro;}const s=Math.sin(orb.po);cam.position.set(orb.c.x+D*s*Math.sin(orb.az),orb.c.y+D*Math.cos(orb.po),orb.c.z+D*s*Math.cos(orb.az));cam.lookAt(orb.c);cam.setViewOffset(W,H,orb.ox*W,orb.oy*H,W,H);
 paredes.forEach(p=>{const f=p.n.x*(cam.position.x-p.m.x)+p.n.z*(cam.position.z-p.m.z)>0;p.A.visible=!f;p.B.visible=f;});
 {const q=emFoco.length?emFoco:rot.livre&&atores.eu?[atores.eu]:[];portais.forEach(p=>{p.g.visible=!q.length||!tapa(p,q);});}}
/* a porta com a placa da sala some enquanto estiver entre a câmera e quem conversa ou anda */
function tapa(p,q0){const o=cam.position,b=p.b;if(q0===emFoco&&o.distanceTo(p.c)<o.distanceTo(orb.c)*.72)return true;
 return q0.some(a=>[.2,.8,1.5].some(y=>{const q=a.g.position;let t0=0,t1=.97;for(const [s,e,l,h] of [[o.x,q.x,b[0]-.3,b[1]+.3],[o.y,y,0,2.75],[o.z,q.z,b[2]-.3,b[3]+.3]]){const d=e-s;if(Math.abs(d)<1e-6){if(s<l||s>h)return false;continue;}const u=(l-s)/d,w=(h-s)/d;t0=Math.max(t0,Math.min(u,w));t1=Math.min(t1,Math.max(u,w));}return t0<t1;}));}
function gira(a,p=0){if(p)orb.alvo.po=null;orb.alvo.az=null;orb.az+=a;orb.po=Math.max(.35,Math.min(1.22,orb.po+p));}
function zoom(f){orb.alvo.d=Math.max(4,Math.min(34,orb.alvo.d*f));}
const pts=new Map();let mov=0,pin=null;
function gestos(){cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1)mov=0;else mov=99;pin=null;});
 cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];if(pts.size===1){mov+=Math.abs(dx)+Math.abs(dy);if(mov>10)gira(-dx*.006,-dy*.004);}pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0]),my=(a[1]+b[1])/2;if(pin){zoom(pin.d/d);let da=an-pin.an;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;gira(da,-(my-pin.my)*.004);}pin={d,an,my};}});
 const sobe=e=>{const t=pts.size===1&&mov<=10&&e.type==='pointerup';pts.delete(e.pointerId);pin=null;if(t)toque(e.clientX,e.clientY);};cv.addEventListener('pointerup',sobe);cv.addEventListener('pointercancel',sobe);
 cv.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY>0?1.1:.9);},{passive:false});}
const raio=new T.Raycaster(),plano=new T.Plane(new V3(0,1,0),0);
function toque(px,py){const r=cv.getBoundingClientRect(),m=new T.Vector2((px-r.left)/r.width*2-1,-(py-r.top)/r.height*2+1);cam.updateMatrixWorld();raio.setFromCamera(m,cam);
 for(const id in atores){if(id==='eu')continue;v.copy(atores[id].g.position);v.y=.85;if(raio.ray.distanceToPoint(v)<.55&&aoAlvo&&aoAlvo('@'+id))return;}
 let best=null,bd=.6;alvos.forEach(a=>{const p=posAlvo(a);p.y=a.alt??1;const d=raio.ray.distanceToPoint(p);if(d<bd){bd=d;best=a;}});if(best&&aoAlvo&&aoAlvo(best.id))return;
 const q=raio.ray.intersectPlane(plano,new V3());if(q&&aoChao)aoChao(q.x,q.z);}

/* ---------- marcas dos alvos ---------- */
const posAlvo=a=>a.npc&&atores[a.npc]?atores[a.npc].g.position.clone():new V3(a.em?a.em[0]:0,0,a.em?a.em[1]:0);
function marca(l){alvos.forEach(a=>a.el.remove());alvos=l;l.forEach(a=>{const b=document.createElement('button');b.type='button';b.className='alvo'+(a.livre?' livre':'')+(a.feito?' feito':'');b.innerHTML='<b></b><span></span>';b.querySelector('span').textContent=a.rot;b.onclick=()=>aoAlvo&&aoAlvo(a.id);a.el=b;lab.appendChild(b);});}
function rotulos(dt){const postos=[];const pj=(p,el,y,prende)=>{p.y=y;p.project(cam);let f=p.z<1&&Math.abs(p.x)<1.02&&Math.abs(p.y)<1.02;el.classList.toggle('longe',!!prende&&(Math.abs(p.x)>.86||p.y>.72||p.y<-.8));if(prende){p.x=Math.max(-.8,Math.min(W<700?.55:.78,p.x));p.y=Math.max(-.8,Math.min(.6,p.y));f=true;}el.style.display=f?'':'none';if(f){let X=(p.x+1)/2*W,Y=(1-p.y)/2*H;if(prende!==undefined){for(let i=0;i<9;i++){const c=postos.find(q=>Math.abs(q[0]-X)<q[2]&&Math.abs(q[1]-Y)<36);if(!c)break;Y=c[1]+37;}postos.push([X,Y,46+el.textContent.length*5]);}el.style.transform=`translate(-50%,-100%) translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;}};
 const pt=rot.livre&&M.perto();alvos.forEach(a=>{a.el.classList.toggle('perto',a===pt);});const ac=document.getElementById('usar');if(ac)ac.classList.toggle('sim',!!pt);
 alvos.forEach(a=>pj(posAlvo(a),a.el,a.npc?1.95:(a.alt??1)+.35,(!a.livre||!!a.fixo)&&!a.feito));
 for(const id in atores){const a=atores[id];if(a.hum>0){a.hum-=dt;const e=document.getElementById('hum-'+id);if(e){if(a.hum<=0)e.remove();else pj(a.g.position.clone(),e,2);}}}}

/* ---------- quadro a quadro ---------- */
const dirv={x:0,y:0},CASA=new Set(['iracema','otavio','naira','jurandir','caique']);
function reage(ok){if(rapido)return;CASA.forEach(i=>{const a=atores[i];if(a){a.re=2.6;a.rk=ok?'bom':'mau';}});}
const vago=(x,z)=>{const l=N.l;if(x<l[0]||z<l[1]||x>=l[2]||z>=l[3])return false;const c=cel(x,z);return !N.g[c[1]*N.w+c[0]];};
function empurra(a,dt){const m=Math.min(1,Math.hypot(dirv.x,dirv.y));if(m<.15||!rot.livre)return 0;if(a.rota){a.rota=null;a.fim&&a.fim();}a.senta=false;const sn=Math.sin(orb.az),cs=Math.cos(orb.az),vx=dirv.x*cs-dirv.y*sn,vz=-dirv.x*sn-dirv.y*cs,L=Math.hypot(vx,vz),v=3.1*m*dt,p=a.g.position;a.gir=Math.atan2(vx,vz);
 if(!vago(p.x,p.z)){const q=pos(...livre(cel(p.x,p.z)));p.x+=(q[0]-p.x)*Math.min(1,dt*10);p.z+=(q[1]-p.z)*Math.min(1,dt*10);return m;}
 const nx=p.x+vx/L*v,nz=p.z+vz/L*v;if(vago(nx,nz)){p.x=nx;p.z=nz;}else if(vago(nx,p.z)&&Math.abs(vx/L)>.2)p.x=nx;else if(vago(p.x,nz)&&Math.abs(vz/L)>.2)p.z=nz;else return .25;return m;}
const GESTOS={cruza:{bE:[-.75,-1.5,.95],bD:[-.75,-1.35,-.95]},relogio:{bE:[-.95,-1.35,.7],cx:.32},coca:{bD:[-2.35,-1.75,-.25],cx:.08},cintura:{bE:[.35,-1.35,1.1],bD:[.35,-1.35,-1.1]},caderno:{bE:[-.75,-1.05,.45],bD:[-.8,-1.2,-.55],cx:.3}},NG=Object.keys(GESTOS);
function gesto(a,dt,parado){if(!parado||a.fala){a.gt=0;a.gp=2+Math.random()*4;return null;}if(a.gt>0){a.gt-=dt;return GESTOS[a.gn];}a.gp=(a.gp??1+Math.random()*7)-dt;if(a.gp<0){a.gn=NG[Math.floor(Math.random()*NG.length)];a.gt=2.4+Math.random()*2.6;a.gp=4+Math.random()*9;}return null;}
function olhar(a){let b=null,m=3.6;const q=Object.values(atores).find(x=>x.fala&&x!==a);if(q&&q.g.position.distanceTo(a.g.position)<7)b=q;else if(a.id!=='eu'&&atores.eu&&(m=atores.eu.g.position.distanceTo(a.g.position))<3.2)b=atores.eu;if(!b)return null;let d=Math.atan2(b.g.position.x-a.g.position.x,b.g.position.z-a.g.position.z)-a.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));return Math.abs(d)>1.7?null:Math.max(-.85,Math.min(.85,d));}
function passo(a,dt,t){const p=a.g.position;let andando=0;
 if(a.id==='eu')andando=empurra(a,dt);
 if(a.rota&&a.rota.length){let falta=0,ax=p.x,az=p.z;for(const r of a.rota){falta+=Math.hypot(r[0]-ax,r[1]-az);ax=r[0];az=r[1];}const q=a.rota[0],dx=q[0]-p.x,dz=q[1]-p.z,d=Math.hypot(dx,dz),cor=a.id==='eu'&&falta>4,s=(a.id==='eu'?(cor?4:2.9):a.lento?1.25:2.1)*dt;a.gir=Math.atan2(dx,dz);andando=cor?1.35:a.lento?.62:1;if(d<=s){p.x=q[0];p.z=q[1];a.rota.shift();if(!a.rota.length){a.rota=null;a.fim&&a.fim();}}else{p.x+=dx/d*s;p.z+=dz/d*s;}}
 if(a.ronda)for(const i in atores){const b=atores[i];if(b===a||b.ronda&&b.id<a.id)continue;const ex=p.x-b.g.position.x,ez=p.z-b.g.position.z,e=Math.hypot(ex,ez)||.01;if(e<.95){const f=(.95-e)*3.4*dt/e,X=p.x+(ex-ez)*f,Z=p.z+(ez+ex)*f;if(vago(X,Z)){p.x=X;p.z=Z;}}}
 let dg=a.gir-a.g.rotation.y;dg=Math.atan2(Math.sin(dg),Math.cos(dg));a.g.rotation.y+=dg*Math.min(1,dt*9);
 a.vel+=(andando-a.vel)*Math.min(1,dt*9);a.f+=dt*(5.2+4.6*a.vel)*Math.min(1,a.vel*3);const v=a.vel,s=Math.sin(a.f)*v,co=Math.cos(a.f),u=t+a.des,k=Math.min(1,dt*11),par=v<.08;
 const G=gesto(a,dt,par&&!a.senta),ol=par?olhar(a):null;a.ol=(a.ol||0)+(((ol??Math.sin(u*.5)*.16*(1-Math.min(1,v)))-(a.ol||0))*Math.min(1,dt*5));
 const al={pE:s*.62,pD:-s*.62,jE:.06+Math.max(0,-co)*.95*v,jD:.06+Math.max(0,co)*.95*v,bE:-s*.62,bD:s*.62,cE:-.12-.42*v,cD:-.12-.42*v,yE:0,yD:0,y:Math.abs(co)*.04*v,cx:0,inc:.055*v+(v>1.1?.08:0),bal:par&&!a.senta?Math.sin(u*.55)*.022:0};
 if(a.senta){al.pE=al.pD=-1.45;al.jE=al.jD=1.42;al.y=-.27;al.bE=-.42;al.bD=-.42;al.cE=al.cD=-.85;if(!a.fala&&Math.sin(u*.37)>.1){al.bD=-.62+Math.sin(u*5)*.05;al.yD=-.3+Math.sin(u*7)*.12;al.cx=.14;}}
 if(G){['bE','bD'].forEach(b=>{if(G[b]){al[b]=G[b][0];al['c'+b[1]]=G[b][1];al['y'+b[1]]=G[b][2];}});al.cx=G.cx||0;}
 if(a.re>0){a.re-=dt;if(a.rk==='bom'){al.bD=-1.15;al.cD=-1.75+Math.sin(u*9)*.12;al.cx=Math.sin(u*8)*.1;}else if(a.rk==='mau'){al.cx=.26;a.ol=Math.sin(u*4)*.22;al.bD=al.bE=-.2;al.cD=al.cE=-.35;}else{al.bD=-2.55;al.cD=-.45+Math.sin(u*11)*.35;al.yD=.25;}}
 else if(rot.livre&&nome==='delegacia'&&CASA.has(a.id)&&par&&!a.oi){const e=atores.eu;if(e&&e!==a&&e.vel>.3&&e.g.position.distanceTo(p)<2.4){a.oi=1;a.re=1.5;a.rk='oi';humor(a.id,'Oi!');}}
 if(a.fala){al.bD=-.55+Math.sin(u*2.6)*.4;al.cD=-1+Math.sin(u*3.3)*.45;al.bE=-.25+Math.sin(u*1.9+1)*.25;al.cE=-.7+Math.sin(u*2.4)*.35;al.cx=Math.sin(u*4)*.06;}
 if(a.tel){const q=POSE[a.tel];al.bD=q.bD[0];al.cD=q.bD[1];al.yD=q.bD[2];al.cx=q.cx+Math.sin(u*2.1)*.02;}
 const w=(o,e,x)=>{o.rotation[e]+=(x-o.rotation[e])*k;};w(a.pE,'x',al.pE);w(a.pD,'x',al.pD);w(a.bE,'x',al.bE);w(a.bD,'x',al.bD);w(a.pE.dobra,'x',al.jE);w(a.pD.dobra,'x',al.jD);w(a.bE.dobra,'x',al.cE);w(a.bD.dobra,'x',al.cD);w(a.bE,'y',al.yE);w(a.bD,'y',al.yD);w(a.corpo,'x',al.inc);w(a.corpo,'z',al.bal);w(a.tronco,'y',-s*.16);a.corpo.position.y+=(al.y-a.corpo.position.y)*k;al.cy=a.ol;
 a.tronco.scale.set(1,1+Math.sin(u*1.7)*.008,1+Math.sin(u*1.7)*.02);a.cabeca.rotation.set(al.cx,al.cy,Math.sin(u*.7)*.03);
 a.pisca-=dt;if(a.pisca<0)a.pisca=2+rnd()*4;a.olhos.scale.y=a.pisca<.12?.12:1;a.boca.scale.set(1,a.fala?.9+Math.abs(Math.sin(u*9))*1.3:a.re>0?(a.rk==='mau'?-.7:1.5):1,1);
 if(a.ronda&&!a.rota){a.prox-=dt;if(a.prox<0){a.prox=1+Math.random()*3;a.ri=((a.ri||0)+1)%a.ronda.length;const q=a.ronda[a.ri];anda(a.id,q[0],q[1]).then(()=>{});}}
 if(a.rotina&&!a.rota&&rot.livre){a.prox-=dt;if(a.prox<0){a.prox=9+rnd()*12;const q=a.rotina[Math.floor(rnd()*a.rotina.length)];if(rnd()<.35)humor(a.id,['♪','…','café?','hm…'][Math.floor(rnd()*4)]);else if(q)anda(a.id,q[0],q[1]);}}}
let ult=0,ac=0;
function laco(ts){requestAnimationFrame(laco);if(document.hidden||!cena)return;let dt=(ts-ult)/1000;ult=ts;if(leve){ac+=dt;if(ac<.03)return;dt=ac;ac=0;}const real=dt;dt=Math.min(dt,.06);t0+=dt;desenha(dt);
 if(!leve&&real<.5){quadros++;if(real>.05)lento++;if(quadros>=150){if(lento>95){if(R.getPixelRatio()>1){R.setPixelRatio(1);mede();}else M.aoLento&&M.aoLento();}quadros=lento=0;}}}
function desenha(dt){for(const id in atores)passo(atores[id],dt,t0);camera(dt);{const e=atores.eu,al=e&&rot.livre?1.9:0;if(e)FURO.uP.value.copy(e.g.position).setY(1);FURO.uR.value+=(al-FURO.uR.value)*Math.min(1,dt*6);if(FURO.uR.value<.05)FURO.uR.value=0;}
 if(chuva){const P=chuva.geometry.attributes.position,b=chuva.userData.b;b.forEach((g,i)=>{g[1]-=g[3]*dt;if(g[1]<0)g[1]=9;P.setXYZ(i*2,g[0],g[1],g[2]);P.setXYZ(i*2+1,g[0]+.03,g[1]+.32,g[2]);});P.needsUpdate=true;}
 if(anel.visible){anel.userData.v-=dt;anel.scale.setScalar(1+Math.sin(t0*8)*.1);if(anel.userData.v<0)anel.visible=false;}
 R.render(cena,cam);rotulos(dt);}
function mede(){W=cv.clientWidth||innerWidth;H=cv.clientHeight||innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.fov=W<H?40:32;cam.updateProjectionMatrix();}
function modoLeve(b){leve=b;if(!R)return;R.setPixelRatio(leve?1:Math.min(devicePixelRatio||1,1.75));R.shadowMap.enabled=!leve;MT.liso.needsUpdate=MT.cen.needsUpdate=true;if(luzes.s)luzes.s.castShadow=!leve;if(cena)cena.traverse(o=>{if(o.material&&o.material.map)o.material.needsUpdate=true;});mede();}
function retrato(ap,fundo='#2c4a52',n=208,fem=false){const s=new T.Scene();s.background=new T.Color(fundo);s.add(new T.HemisphereLight('#fff6e6','#8a6a50',.85));const d=new T.DirectionalLight('#ffe3b8',.9);d.position.set(-2,3,4);s.add(d);const b=boneco(ap,fem);b.boca.scale.y=1.15;s.add(b.g);const e=ap.alt||1,c=new T.PerspectiveCamera(20,1,.1,20);c.position.set(.36,1.49*e,1.62);c.lookAt(0,1.432*e,0);b.g.updateMatrixWorld(true);
 const rt=new T.WebGLRenderTarget(n,n,{samples:4});rt.texture.encoding=T.sRGBEncoding;const sh=R.shadowMap.enabled;R.setRenderTarget(rt);R.render(s,c);const px=new Uint8Array(n*n*4);R.readRenderTargetPixels(rt,0,0,n,n,px);R.setRenderTarget(null);const k=document.createElement('canvas');k.width=k.height=n;const x=k.getContext('2d'),im=x.createImageData(n,n);for(let y=0;y<n;y++)im.data.set(px.subarray((n-1-y)*n*4,(n-y)*n*4),y*n*4);x.putImageData(im,0,0);rt.dispose();b.g.traverse(o=>o.isMesh&&o.geometry.dispose());return k.toDataURL();}
const M=window.MUNDO={SALAS,reage,ehF:id=>FORMA.includes(id),giro(a){giro=a;tg=0;},inicia(c,l,o={}){cv=c;lab=l;rapido=!!o.rapido;R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.physicallyCorrectLights=false;R.shadowMap.type=T.PCFSoftShadowMap;cam=new T.PerspectiveCamera(32,1,.5,120);modoLeve(!!o.leve);gestos();addEventListener('resize',mede);new ResizeObserver(mede).observe(cv);requestAnimationFrame(laco);},
 cena:poeCena,seco,clima,poe,tira,segura,anda,vira,humor,foto,volta,ouve,foco,segue,corta,desloca,gira,olha:p=>{orb.po=orb.alvo.po=p;},zoom,marca,retrato,modoLeve,desenha:(dt=.016)=>{mede();desenha(dt);},corta2:()=>{corta();},
 fala(id){for(const k in atores)atores[k].fala=k===id;},livre(b){rot.livre=b;document.body.classList.toggle('anda',!!b);if(!b)dirv.x=dirv.y=0;},dir(x,y){dirv.x=x;dirv.y=y;},perto(){const e=atores.eu;if(!e)return null;let m=1.7,b=null;alvos.forEach(a=>{const p=posAlvo(a),d=Math.hypot(p.x-e.g.position.x,p.z-e.g.position.z);if(d<m){m=d;b=a;}});return b;},usa(){const b=M.perto();if(b&&aoAlvo)aoAlvo(b.id);return !!b;},anel(x,z){anel.position.set(x,.03,z);anel.visible=true;anel.userData.v=1.2;},aoTocarChao(f){aoChao=f;},aoTocarAlvo(f){aoAlvo=f;},
 get nome(){return nome;},atores,onde:id=>atores[id]&&atores[id].g.position,CAB:Object.keys(CAB),alcanca(x,z){const a=atores.eu.g.position,p=caminho(a.x,a.z,x,z).pop();return p?Math.hypot(p[0]-x,p[1]-z):Math.hypot(a.x-x,a.z-z);},set rapido(b){rapido=b;},info:()=>({calls:R.info.render.calls,tri:R.info.render.triangles,leve})};
})();
