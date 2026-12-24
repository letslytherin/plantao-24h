/* Mundo 3D do Plantão 24h: cenários, bonecos, câmera e caminho. Não conhece história nem questões. */
(function(){
'use strict';
const T=THREE,V3=T.Vector3;
if(T.ColorManagement){T.ColorManagement.enabled=true;T.ColorManagement.legacyMode=false;}
let R,cv,cena,cam,W=1,H=1,nome='',hora='manha',leve=false,rapido=false,K=null,lab,aoChao=null,aoAlvo=null;
const atores={},rot=[];let paredes=[],alvos=[],chuva=null,anel,luzes={},t0=0,quadros=0,lento=0;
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
 q.fragmentShader='varying vec3 vMu;uniform vec3 uP;uniform float uR;\n'+q.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(uR>0.&&vMu.y>1.15){vec3 e=uP-cameraPosition;float L=length(e);e/=L;float h=dot(vMu-cameraPosition,e);if(h<L-.5){float d=length(vMu-cameraPosition-e*h);float t=fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))));if(smoothstep(uR*.6,uR,d)<t+.02)discard;}}');};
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
 ladrilho:(a,b)=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);x.fillStyle=b;x.fillRect(0,0,w/2,h/2);x.fillRect(w/2,h/2,w/2,h/2);x.strokeStyle='#0002';x.lineWidth=2;x.strokeRect(0,0,w/2,h/2);x.strokeRect(w/2,h/2,w/2,h/2);},
 hidraulico:(a,b,c)=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);const m=w/2;x.fillStyle=b;x.beginPath();x.moveTo(m,8);x.quadraticCurveTo(m+12,m-12,w-8,m);x.quadraticCurveTo(m+12,m+12,m,h-8);x.quadraticCurveTo(m-12,m+12,8,m);x.quadraticCurveTo(m-12,m-12,m,8);x.fill();x.fillStyle=c;[[0,0],[w,0],[0,h],[w,h]].forEach(p=>{x.beginPath();x.arc(p[0],p[1],w*.2,0,7);x.fill();});x.beginPath();x.arc(m,m,w*.07,0,7);x.fill();x.strokeStyle='#0002';x.strokeRect(0,0,w,h);},
 madeira:(a,b)=>(x,w,h)=>{for(let i=0;i<4;i++){x.fillStyle=i%2?a:b;x.fillRect(0,i*h/4,w,h/4);x.fillStyle='#0003';x.fillRect(0,i*h/4,w,2);x.fillRect((i*.37%1)*w,i*h/4,2,h/4);x.fillStyle='#0000000d';for(let j=0;j<4;j++)x.fillRect(rnd()*w,i*h/4+6+rnd()*20,w*.4,2);}},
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
mesa(k,x,z,ry,c='#a8693f',o={}){k.em(x,z,ry,()=>{k.b(1.9,.08,.9,c,0,.7,0);k.b(.5,.62,.75,'#7d4c2c',-.62,.06,0);k.b(.08,.7,.75,'#7d4c2c',.85,0,0);
  if(!o.semPc){k.b(.62,.4,.05,'#26323a',.25,.92,-.18,{oco:1});k.b(.54,.32,.02,o.tela||'#7fc4d8',.25,.96,-.215,{luz:1,oco:1});k.b(.08,.16,.08,'#26323a',.25,.78,-.18,{oco:1});k.b(.5,.03,.18,'#39474f',.25,.78,-.38,{oco:1});}
  k.b(.34,.03,.44,'#fffaf0',-.4,.78,-.1,{oco:1,ry:.2});k.b(.34,.03,.44,'#f3e6c8',-.42,.81,-.08,{oco:1,ry:-.1});k.c(.055,.11,o.caneca||'#c8553d',-.78,.78,.18,{oco:1});if(o.luminaria)MV.lumin(k,.78,-.28);});},
lumin(k,x,z){k.c(.1,.03,'#33413f',x,.78,z,{oco:1});k.c(.02,.4,'#33413f',x,.8,z,{oco:1});k.c(.15,.15,'#ffd98a',x,1.17,z,{oco:1,r2:.08,luz:1});},
cadeira(k,x,z,ry,c='#3f6f73'){k.em(x,z,ry,()=>{k.b(.5,.1,.5,c,0,.42,0,{r:.05,oco:1});k.b(.5,.5,.09,c,0,.52,-.24,{r:.05,oco:1});k.c(.04,.36,'#38424a',0,.08,0,{oco:1});k.b(.46,.06,.08,'#38424a',0,.03,0,{oco:1});k.b(.08,.06,.46,'#38424a',0,.03,0,{oco:1});});},
sofa(k,x,z,ry,c,w=2){k.em(x,z,ry,()=>{k.b(w,.34,.85,c,0,.1,0,{r:.1});k.b(w,.55,.24,c,0,.34,-.34,{r:.1,oco:1});[-1,1].forEach(s=>k.b(.22,.5,.85,c,s*(w/2-.08),.12,0,{r:.1,oco:1}));k.b(w*.42,.13,.6,'#fff3dc',-w*.22,.42,.06,{r:.06,oco:1});k.b(w*.42,.13,.6,'#fff3dc',w*.22,.42,.06,{r:.06,oco:1});});},
planta(k,x,z,e=1,vaso='#c06a45'){k.c(.2*e,.36*e,vaso,x,0,z,{r2:.26*e});for(let i=0;i<9;i++){const a=i*2.4,r=.1+.04*(i%3);k.e(.17*e,i%2?'#3f8a5b':'#5aa66c',x+Math.cos(a)*r*e*1.6,(.5+i*.07)*e,z+Math.sin(a)*r*e*1.6,{sx:.55,sy:1.5,rz:Math.cos(a)*.7,rx:Math.sin(a)*.7});}},
estante(k,x,z,ry,w=1.8,h=1.7){k.em(x,z,ry,()=>{k.b(w,h,.36,'#7d4c2c',0,0,0);const cs=['#c8553d','#e2a84b','#4f8a8b','#38546b','#8f6aa3','#d9cbb0'];for(let l=0;l<Math.floor(h/.5);l++){k.b(w-.1,.4,.06,'#3c2417',0,.08+l*.52,.17,{oco:1,r:.01});for(let i=0;i<w/.13-2;i++){const a=.24+rnd()*.12;k.b(.09,a,.2,cs[Math.floor(rnd()*6)],-w/2+.16+i*.13,.09+l*.52,.12,{oco:1,r:.015});}}});},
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

/* ---------- cenários ---------- */
const CENAS={
delegacia:{lim:[-3,-3,27,18],casa:[0,0,24,15],ini:{d:17,az:.55},faz(k){
 piso(k,-24,-22,48,40,PISO.cimento('#53676b'),3,-.03,.32);piso(k,-1.4,-1.4,25.4,16.4,PISO.cimento('#a9a899'),1.2,-.012);
 piso(k,0,0,6,4.5,PISO.cimento('#8f9a97'),1.5);piso(k,6,0,12.5,4.5,PISO.madeira('#b98556','#ad7849'),1.6);piso(k,12.5,0,18,4.5,PISO.madeira('#9b6a45','#905f3c'),1.6);piso(k,18,0,24,4.5,PISO.ladrilho('#c9c0d8','#bdb2cf'),1.2);
 piso(k,6,4.5,24,6.5,PISO.hidraulico('#ead9b8','#c8765a','#4f8a8b'),1);piso(k,0,4.5,6,11,PISO.hidraulico('#ead9b8','#c8765a','#4f8a8b'),1);
 piso(k,6,6.5,18,11,PISO.madeira('#c79a68','#bd8e5c'),1.8);piso(k,18,6.5,24,11,PISO.ladrilho('#cfc7dc','#c3b9d3'),1.2);piso(k,0,11,6,15,PISO.madeira('#cc9c85','#c18f78'),1.8);
 piso(k,6,11,10,15,PISO.ladrilho('#dfe9cf','#b9d0a6'),.9);piso(k,10,11,14,15,PISO.madeira('#a9b08a','#9ea67e'),1.8);piso(k,14,11,18,15,PISO.ladrilho('#e6d5b8','#dac5a1'),1);piso(k,18,11,24,15,PISO.cimento('#aeb6b8'),1.2);
 const f=(...a)=>parede(k,...a);
 f(0,0,6,0,{fora:[0,-1],portas:[[2.4,4]],cor:'#d9c6a4'});f(6,0,24,0,{fora:[0,-1],janelas:1});f(24,0,24,15,{fora:[1,0],janelas:1});f(0,15,24,15,{fora:[0,1],janelas:1});f(0,4.5,0,15,{fora:[-1,0],janelas:1,portas:[[8,1.8]]});f(0,0,0,4.5,{fora:[-1,0],cor:'#d9c6a4'});
 f(6,0,6,4.5);f(0,4.5,6,4.5,{portas:[[3,1.4]]});f(6,4.5,24,4.5,{portas:[[9.2,1.3],[15.2,1.3],[21,1.3]]});f(12.5,0,12.5,4.5);f(18,0,18,4.5);f(6,4.5,6,11,{portas:[[5.6,1.7]]});f(6,11,6,15);
 f(18,6.5,18,11);f(18,6.5,24,6.5,{portas:[[21,1.3]]});f(0,11,24,11,{portas:[[3,1.3],[8,1.3],[12,1.3],[16,1.3],[21,1.3]]});f(10,11,10,15);f(14,11,14,15);f(18,11,18,15);
 // pátio
 MV.carro(k,2.6,2.1,0);MV.planta(k,5.4,.6,1.2);
 // recepção
 k.b(.7,1,3.4,'#a8693f',3.9,0,8.2);k.b(.85,.07,3.6,'#f0dfbf',3.9,1,8.2,{oco:1});k.b(.05,.4,.55,'#26323a',4.0,1.12,7.4,{oco:1});k.b(.18,.12,.24,'#c8553d',3.85,1.07,9.1,{oco:1});k.c(.08,.2,'#4f8a8b',3.8,1.07,8.5,{oco:1});k.e(.13,'#e2a84b',3.8,1.37,8.5);
 [5.6,10.1].forEach(z=>{k.b(1.7,.1,.45,'#4f8a8b',1.3,.42,z,{r:.04});k.b(1.5,.36,.08,'#38424a',1.3,.05,z,{oco:1});});MV.planta(k,.6,6.9,1.1);MV.planta(k,.6,9.1,.9,'#4f8a8b');MV.tapete(k,1.4,8,1.6,1.4,'#8a3f2b','#a8553d');
 // mural
 k.b(.08,1.15,1.7,'#7d4c2c',6.16,.95,9.3,{oco:1});k.b(.05,1,1.55,'#d9b98a',6.2,1.02,9.3,{oco:1});[['#fffaf0',8.8,1.5],['#f2d06b',9.3,1.45],['#a9d3d8',9.75,1.55],['#fffaf0',9.1,1.1],['#f0b4a2',9.6,1.1]].forEach(p=>k.b(.03,.32,.34,p[0],6.23,p[2],p[1],{oco:1}));
 // acolhimento
 MV.tapete(k,2.8,13,3,2.2,'#e7b9a4','#f3d6c4');MV.sofa(k,.95,13,Math.PI/2,'#cf7d72');MV.sofa(k,4.7,13,-Math.PI/2,'#6c9a94',1.1);k.c(.4,.42,'#a8693f',2.9,0,13);k.c(.05,.14,'#bfe3ea',2.8,.42,12.9,{oco:1});k.b(.2,.09,.14,'#fffaf0',3,.42,13.1,{oco:1});MV.planta(k,.6,14.5,1.2);k.c(.03,1.3,'#7d4c2c',5.4,0,14.4);k.c(.24,.3,'#ffcf8a',5.4,1.3,14.4,{r2:.15,luz:1,oco:1});
 // cartório
 MV.mesa(k,9,1.8,0,'#a8693f',{luminaria:1});MV.cadeira(k,9,1,0);MV.cadeira(k,8.6,2.9,Math.PI,'#c8553d');MV.estante(k,7,.45,0,1.7);MV.arquivo(k,12,2.2,-Math.PI/2);MV.arquivo(k,12,2.9,-Math.PI/2);
 k.b(1,.72,.6,'#7d4c2c',11.6,0,.55);k.b(.62,.2,.42,'#2d3a3a',11.6,.72,.55,{oco:1});[-.14,.14].forEach(s=>{k.c(.11,.03,'#c9bda2',11.6+s,.92,.52,{oco:1});k.c(.04,.05,'#8a3f2b',11.6+s,.92,.52,{oco:1});});k.b(.07,.03,.05,'#ff6a4a',11.83,.92,.7,{luz:1,oco:1});k.c(.3,.04,'#fffaf0',6.12,1.3,3,{rz:Math.PI/2,oco:1});
 // gabinete
 MV.tapete(k,15.2,2.6,3.2,2.2,'#7c2f42','#96485a');MV.mesa(k,15.2,1.8,0,'#7d4c2c',{luminaria:1,caneca:'#e2a84b'});MV.cadeira(k,15.2,1,0,'#7c2f42');MV.cadeira(k,14.6,3,Math.PI,'#a8693f');MV.estante(k,17.1,.45,0,1.4);[[13,.6,1.2],[13,1.5,.8],[13.05,3.9,1],[17.5,3.9,1.3]].forEach((p,i)=>MV.planta(k,...p,i%2?'#4f8a8b':'#c06a45'));
 // oitivas
 k.c(.85,.07,'#a8693f',21,.68,2.2);k.c(.1,.66,'#7d4c2c',21,0,2.2,{oco:1});k.b(.3,.02,.4,'#fffaf0',20.9,.76,2.5,{oco:1});k.c(.045,.12,'#bfe3ea',21.35,.76,1.9,{oco:1});MV.cadeira(k,21,1.05,0,'#6d5a91');MV.cadeira(k,22.3,2.2,-Math.PI/2,'#6d5a91');MV.cadeira(k,19.7,2.2,Math.PI/2,'#6d5a91');MV.cadeira(k,21,3.4,Math.PI,'#6d5a91');k.c(.03,1.4,'#33413f',23.4,0,.7);k.b(.24,.16,.2,'#26323a',23.4,1.4,.7,{oco:1,ry:-.8});k.e(.03,'#ff5a4a',23.32,1.55,.82,{luz:1});MV.planta(k,18.6,.7,1);
 // equipe
 MV.mesa(k,9,8.7,0,'#b67845',{caneca:'#4f8a8b',luminaria:1});MV.cadeira(k,9,7.9,0,'#c8553d');MV.mesa(k,13,8.7,0,'#a8693f',{caneca:'#e2a84b'});MV.cadeira(k,13,7.9,0);k.b(.16,1.7,2.6,'#7d4c2c',17.75,.25,8.8);k.b(.05,1.45,2.35,'#c99c66',17.65,.4,8.8,{oco:1});[['#fffaf0',8,1.4],['#f2d06b',8.7,1.45],['#fffaf0',9.4,1.35],['#a9d3d8',8.3,.8],['#f0b4a2',9.2,.75]].forEach(p=>{k.b(.03,.32,.4,p[0],17.61,p[2]-.1,p[1],{oco:1});k.e(.03,'#c8362a',17.58,p[2]+.18,p[1]);});MV.arquivo(k,6.45,7.4,Math.PI/2,'#8a9a7a');MV.planta(k,11,10.5,1.1);MV.tapete(k,11,7.2,2,1,'#4f8a8b','#6ba3a2');
 // entrevista
 MV.mesa(k,21,9,0,'#a8693f',{semPc:1});MV.cadeira(k,21,9.8,Math.PI,'#6d5a91');MV.cadeira(k,21,8.1,0,'#6d5a91');MV.planta(k,23.4,10.4,1);
 // copa
 k.b(3.6,.9,.6,'#f4ead4',8,0,14.55);k.b(3.7,.06,.68,'#7d4c2c',8,.9,14.53,{oco:1});k.b(.7,1.6,.65,'#dfe7e4',9.5,0,13.8,{r:.08});k.c(.13,.32,'#38424a',7,.96,14.5,{oco:1});k.c(.1,.2,'#e8f2f0',7.5,.96,14.5,{oco:1});k.b(.36,.14,.26,'#d9a566',8.3,.96,14.5,{oco:1,r:.06});k.c(.55,.06,'#e2a84b',7.6,.7,12.7);k.c(.07,.7,'#7d4c2c',7.6,0,12.7,{oco:1});MV.cadeira(k,6.8,12.7,Math.PI/2,'#c8553d');MV.cadeira(k,8.45,12.7,-Math.PI/2,'#c8553d');
 // descanso
 k.b(1.2,.4,2.2,'#7d4c2c',10.9,0,13.7);k.b(1.1,.2,2.1,'#f4ead4',10.9,.38,13.7,{r:.08,oco:1});k.b(1.14,.14,1.3,'#5d86a0',10.9,.5,13.3,{r:.06,oco:1});k.b(.7,.16,.4,'#fffaf0',10.9,.56,14.45,{r:.08,oco:1});MV.sofa(k,13.2,13.6,-Math.PI/2,'#8a9a5b',1.5);MV.tapete(k,12.1,13.4,1.2,1.8,'#d9b98a','#ead3a9');
 // vestígios
 [14.7,16,17.3].forEach(x=>{k.b(1.1,1.75,.5,'#8b9ba0',x,0,14.6);for(let i=0;i<3;i++)for(let j=0;j<2;j++){k.b(.46,.48,.03,'#b4c2c4',x-.26+j*.52,.1+i*.54,14.34,{oco:1});k.b(.09,.06,.03,'#c8362a',x-.12+j*.52,.32+i*.54,14.32,{oco:1});}});k.b(1.4,.8,.6,'#a8693f',16.9,0,12.1);k.b(.36,.2,.3,'#d9a566',16.8,.8,12.1,{oco:1});
 // custódia
 for(let x=18.5;x<23.9;x+=.28){if(x>20.4&&x<21.6)continue;k.c(.025,1.9,'#5d6b70',x,0,12.9,{s:8});}k.b(5.7,.07,.07,'#5d6b70',21.05,1.9,12.9,{oco:1});k.b(3,.42,.6,'#c9cfd0',22,0,14.4);k.b(2.9,.1,.55,'#8fa9b5',22,.42,14.4,{oco:1,r:.05});k.b(.22,.16,.2,'#26323a',18.4,2,11.5,{oco:1});k.e(.03,'#ff5a4a',18.5,2.08,11.6,{luz:1});
 [[9,2.4],[15.2,2.4],[21,2.4],[3,8],[9,8.6],[13,8.6],[21,9],[8,13],[12,13],[16,13]].forEach(p=>0);
 bairro(k,0,0,24,15);}},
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
let semChuva=false;function seco(b){semChuva=b;if(chuva)chuva.visible=!b;if(cena&&hora)clima(hora);}
const SOL={ceu:'#a9d3e4',h:['#f2f8ff','#c2a07a',.86],s:['#ffedc4',1.35],q:0};
const CEU={manha:{ceu:'#8fa9ae',h:['#dcecf0','#a88f70',.78],s:['#ffe9c8',.95],q:.0},tarde:{ceu:'#a49a8c',h:['#f3e2cc','#94775c',.74],s:['#ffc98d',1],q:.2},noite:{ceu:'#162530',h:['#8fb0cf','#6e5440',.62],s:['#b9cdf0',.4],q:.95}};
function clima(q){hora=q;const c=semChuva&&q==='manha'?SOL:CEU[q];cena.background=new T.Color(c.ceu);cena.fog=new T.Fog(c.ceu,30,64);luzes.h.color.set(c.h[0]);luzes.h.groundColor.set(c.h[1]);luzes.h.intensity=c.h[2];luzes.s.color.set(c.s[0]);luzes.s.intensity=c.s[1];luzes.p.forEach(l=>l.intensity=c.q);}
function solta(o){o.traverse(x=>{if(x.isMesh||x.isLineSegments){if(!Object.values(cache).includes(x.geometry))x.geometry.dispose();if(x.material.map){x.material.map.dispose();x.material.dispose();}}});}
function poeCena(n,q){if(q)hora=q;if(n===nome){clima(hora);return;}
 if(cena)solta(cena);Object.keys(atores).forEach(a=>delete atores[a]);paredes=[];nome=n;sem=7;cena=new T.Scene();const D=CENAS[n];K=construtor();D.faz(K);
 cena.add(K.L.liso.malha(MT.cen));const l=K.L.luz.malha(MT.luz);l.castShadow=false;cena.add(l);K.extra.forEach(m=>cena.add(m));
 paredes.forEach(p=>['A','B'].forEach(s=>{const g=new T.Group();g.add(p[s].liso.malha(MT.liso));if(p[s].vidro.p.length){const q=p[s].vidro.malha(MT.vidro);q.castShadow=false;g.add(q);}p[s]=g;cena.add(g);}));
 luzes.h=new T.HemisphereLight();luzes.s=new T.DirectionalLight();const c=D.casa||[-7,-3,10,7],cx=(c[0]+c[2])/2,cz=(c[1]+c[3])/2;luzes.s.position.set(cx-9,20,cz+11);luzes.s.target.position.set(cx,0,cz);const sc=luzes.s.shadow.camera,q2=Math.max(c[2]-c[0],c[3]-c[1])*.62+2;sc.left=sc.bottom=-q2;sc.right=sc.top=q2;sc.far=50;luzes.s.shadow.mapSize.set(2048,2048);luzes.s.shadow.bias=-.0005;luzes.s.shadow.normalBias=.03;luzes.s.castShadow=!leve;cena.add(luzes.h,luzes.s,luzes.s.target);
 luzes.p=(D.casa?[[.25,.6],[.62,.55]]:[[.35,.5]]).map(p=>{const l=new T.PointLight('#ffbf73',0,15,1.4);l.position.set(c[0]+(c[2]-c[0])*p[0],3,c[1]+(c[3]-c[1])*p[1]);cena.add(l);return l;});
 anel=new T.Mesh(new T.RingGeometry(.3,.38,32),new T.MeshBasicMaterial({color:'#ffd27a',transparent:true,opacity:.85,depthWrite:false}));anel.rotation.x=-Math.PI/2;anel.visible=false;cena.add(anel);
 fazChuva(D,c);clima(hora);malhaNav(D.lim);orb.d=orb.alvo.d=D.ini.d;orb.az=D.ini.az;orb.po=.86;orb.alvo.az=orb.alvo.po=null;orb.c.set(cx,0,cz);orb.alvo.c.copy(orb.c);R&&(R.shadowMap.needsUpdate=true);}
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

/* ---------- bonecos ---------- */
const CAB={
curto(l,c){l.add(esf,c,mtx(0,.05,-.025,{},.226,.215,.22));l.add(rbox(.3,.09,.12,.045),c,mtx(.02,.2,.12,{rz:-.12,rx:.35}));},
black(l,c){l.add(esf,c,mtx(0,.12,-.05,{},.31,.27,.28));[[-.2,.08],[.2,.08],[-.13,.27],[.13,.27],[0,.31]].forEach(p=>l.add(esf,c,mtx(p[0],p[1],0,{},.14,.14,.17)));},
cachos(l,c){l.add(esf,c,mtx(0,.06,-.04,{},.24,.22,.22));for(let i=0;i<13;i++){const a=-2.6+i*.43;l.add(esf,c,mtx(Math.sin(a)*.21,.03+.05*(i%2)-(Math.cos(a)<0?.12:-.08),Math.cos(a)<0?Math.cos(a)*.17:Math.cos(a)*.1-.02,{},.095,.1,.095));}},
coque(l,c){l.add(esf,c,mtx(0,.05,-.025,{},.228,.215,.222));l.add(esf,c,mtx(0,.22,-.17,{},.11,.11,.11));l.add(rbox(.34,.07,.1,.035),c,mtx(0,.18,.125,{rx:.45}));},
longo(l,c){l.add(esf,c,mtx(0,.05,-.03,{},.236,.22,.226));l.add(rbox(.44,.46,.16,.08),c,mtx(0,-.12,-.14));[-1,1].forEach(s=>l.add(rbox(.08,.36,.16,.04),c,mtx(s*.2,-.07,-.02,{rz:s*.06})));l.add(rbox(.3,.08,.1,.04),c,mtx(-.05,.19,.12,{rz:.2,rx:.4}));},
trancas(l,c){l.add(esf,c,mtx(0,.05,-.025,{},.23,.215,.222));for(let i=0;i<11;i++){const a=1.75+i*.28;l.add(cil(.028,.022,.42,8),c,mtx(Math.sin(a)*.205,-.13,Math.cos(a)*.18-.02,{rz:-Math.sin(a)*.12}));}},
raspado(l,c){l.add(esf,c,mtx(0,.03,-.022,{},.218,.208,.214));},
calvo(l,c){[-1,1].forEach(s=>l.add(esf,c,mtx(s*.13,-.01,-.09,{},.1,.13,.13)));l.add(esf,c,mtx(0,-.02,-.12,{},.17,.13,.12));}
};
const PADRAO={pele:'#b97a56',cab:'curto',corCab:'#2b1c16',camisa:'#4f8a8b',calca:'#39485a',sapato:'#2a2320',alt:1,larg:1};
const LETRA={P:['111','101','111','100','100'],M:['10001','11011','10101','10001','10001'],C:['111','100','100','100','111']};
function escreve(l,t,cor,x,y,z,p,ry=0){let w=0;[...t].forEach(c=>w+=LETRA[c][0].length+1);w--;let o=0;[...t].forEach(c=>{LETRA[c].forEach((ln,j)=>[...ln].forEach((v,i)=>{if(v==='1'){const u=(o+i-(w-1)/2)*p;l.add(rbox(p,p,.012,.002),cor,mtx(x+(ry?-u:u),y-j*p,z));}}));o+=LETRA[c][0].length+1;});}
function veste(a){if(a.roupa==='farda')return{...a,camisa:'#6f7f8c',calca:'#56636f',sapato:'#171b1f',saia:'',casaco:'',cracha:'',manga:0,farda:1};if(a.roupa==='colete')return{...a,colete:1};return a;}
function bone(l,a){const f={black:[.31,.3,.29,.2],cachos:[.25,.2,.24,.13]}[a.cab]||[.225,.17,.225,.09],c='#2b3a4a';l.add(new T.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI/2),c,mtx(0,f[3],-.02,{},f[0]+.012,f[1],f[2]+.02));l.add(cil(f[0]+.014,f[0]+.014,.05,28),'#1c2730',mtx(0,f[3]+.015,-.02));l.add(rbox(f[0]*1.5,.022,.17,.01),'#1c2730',mtx(0,f[3]+.012,f[2]+.055,{rx:.16}));l.add(rbox(.075,.07,.015,.007),'#e2b04b',mtx(0,f[3]+.09,f[2]-.012,{rx:-.32}));}
function boneco(a){a=veste({...PADRAO,...a});const g=new T.Group(),m=(f,x=0,y=0,z=0)=>{const l=new Lote();f(l);const o=l.malha(MT.liso);o.position.set(x,y,z);return o;};
 const corpo=new T.Group();g.add(corpo);const L=a.larg;
 const tronco=m(l=>{l.add(rbox(.4*L,.5,.25*(a.barriga||1),.11),a.camisa,mtx(0,.27,0));l.add(rbox(.36*L,.2,.24,.08),a.saia||a.calca,mtx(0,.02,0));l.add(cil(.065,.075,.12,12),a.pele,mtx(0,.56,0));
  if(a.saia)l.add(cil(.19*L,.27*L,.42,20),a.saia,mtx(0,-.16,0));
  if(a.casaco){[-1,1].forEach(s=>l.add(rbox(.15*L,.52,.27,.07),a.casaco,mtx(s*.135*L,.26,.005)));l.add(rbox(.4*L,.52,.12,.06),a.casaco,mtx(0,.26,-.075));}
  if(a.gola)[-1,1].forEach(s=>l.add(rbox(.1,.05,.06,.02),a.gola,mtx(s*.06,.5,.1,{rz:s*.5})));
  if(a.cracha&&!a.colete){[-1,1].forEach(s=>l.add(rbox(.012,.26,.012,.005),a.cracha,mtx(s*.045,.38,.128*(a.barriga||1),{rz:-s*.28})));l.add(rbox(.09,.12,.015,.01),'#fffaf0',mtx(0,.22,.135*(a.barriga||1)));l.add(rbox(.05,.05,.01,.005),a.pele,mtx(0,.235,.145*(a.barriga||1)));}
  const pr=.135*(a.barriga||1);
  if(a.farda){l.add(rbox(.43*L,.36,.27*(a.barriga||1),.07),'#2b3a4a',mtx(0,.3,0));l.add(rbox(.415*L,.06,.265*(a.barriga||1),.02),'#171b1f',mtx(0,.075,0));l.add(rbox(.06,.05,.02,.008),'#d9c27a',mtx(0,.075,pr));[-1,1].forEach(s=>{l.add(rbox(.1,.1,.05,.015),'#22303d',mtx(s*.11*L,.18,pr+.01));l.add(rbox(.1,.03,.13,.01),'#e2b04b',mtx(s*.17*L,.525,0));});escreve(l,'PM','#f6ead2',0,.415,pr+.006,.02);escreve(l,'PM','#f6ead2',0,.42,-pr-.006,.03,1);}
  if(a.colete){l.add(rbox(.43*L,.42,.27*(a.barriga||1),.07),'#1c2329',mtx(0,.28,0));escreve(l,'PC','#f0c23f',.09,.41,pr+.006,.018);escreve(l,'PC','#f0c23f',0,.42,-pr-.006,.034,1);}
  if(a.jaleco)l.add(rbox(.42*L,.3,.27,.08),a.casaco,mtx(0,-.08,-.01));
 },0,.62);corpo.add(tronco);
 const cabeca=new T.Group();cabeca.position.set(0,1.37,0);corpo.add(cabeca);
 cabeca.add(m(l=>{l.add(esf,a.pele,mtx(0,0,0,{},.2,.215,.195));[-1,1].forEach(s=>l.add(esf,a.pele,mtx(s*.2,-.01,0,{},.035,.055,.04)));l.add(esf,a.pele,mtx(0,-.03,.195,{},.028,.03,.03));
  [-1,1].forEach(s=>l.add(rbox(.075,.018,.02,.008),a.corSob||a.corCab,mtx(s*.078,.08,.182,{rz:-s*.1,ry:s*.38})));
  CAB[a.cab](l,a.corCab);if(a.farda)bone(l,a);if(a.barba){l.add(esf,a.barba,mtx(0,-.12,.06,{},.15,.11,.14));l.add(rbox(.13,.03,.04,.014),a.barba,mtx(0,-.068,.19));}
  if(a.oculos){[-1,1].forEach(s=>{const t=new T.TorusGeometry(.052,.009,8,20);l.add(t,a.oculos,mtx(s*.078,.02,.2,{ry:s*.3}));t.dispose();});l.add(rbox(.05,.012,.012,.004),a.oculos,mtx(0,.025,.208));}
  if(a.implante){l.add(cil(.035,.035,.02,16),'#e9f1f2',mtx(.2,.09,-.08,{rz:Math.PI/2}));l.add(rbox(.02,.08,.03,.01),'#4f8a8b',mtx(.222,0,-.03));}
  if(a.brinco)[-1,1].forEach(s=>l.add(esf,a.brinco,mtx(s*.21,-.075,.01,{},.02,.02,.02)));
 }));
 const olhos=m(l=>[-1,1].forEach(s=>{l.add(esf,'#1d1512',mtx(s*.078,0,0,{},.023,.033,.014));l.add(esf,'#ffffff',mtx(s*.078+.008,.012,.012,{},.007,.008,.005));}),0,.02,.188);cabeca.add(olhos);
 const boca=m(l=>l.add(rbox(.075,.018,.014,.007),'#7a2f2a',mtx(0,0,0)),0,-.098,.186);cabeca.add(boca);if(a.barba){boca.position.set(0,-.108,.203);}
 const mg=a.casaco||a.camisa;
 const braco=s=>{const o=m(l=>{l.add(cil(.062,.052,.26,12),mg,mtx(0,-.12,0));l.add(esf,mg,mtx(0,0,0,{},.072,.072,.072));if(a.farda){l.add(rbox(.02,.1,.085,.008),'#e2b04b',mtx(s*.062,-.1,0));l.add(rbox(.024,.07,.055,.006),'#2b3a4a',mtx(s*.064,-.1,0));}},s*.235*L,1.08);
  const c=m(l=>{const t=a.manga?mg:a.pele;l.add(esf,t,mtx(0,0,0,{},.049,.049,.049));l.add(cil(.045,.038,.22,12),t,mtx(0,-.11,0));l.add(esf,a.pele,mtx(0,-.24,0,{},.05,.058,.05));},0,-.24,0);o.add(c);o.dobra=c;o.lado=s;o.rotation.z=s*.1;corpo.add(o);return o;};
 const perna=s=>{const cp=a.saia?a.pele:a.calca,o=m(l=>{l.add(cil(.085,.072,.29,14),cp,mtx(0,-.145,0));if(a.farda&&s>0)l.add(rbox(.05,.17,.12,.02),'#1d2429',mtx(.085,-.12,0));},s*.1*L,.62);
  const c=m(l=>{l.add(esf,cp,mtx(0,0,0,{},.072,.072,.072));l.add(cil(.07,.062,.27,14),cp,mtx(0,-.13,0));if(a.farda)l.add(cil(.08,.072,.16,14),a.sapato,mtx(0,-.19,0));l.add(rbox(.13,.09,.25,.04),a.sapato,mtx(0,-.285,.04));},0,-.29,0);o.add(c);o.dobra=c;corpo.add(o);return o;};
 const bE=braco(-1),bD=braco(1),pE=perna(-1),pD=perna(1);g.scale.setScalar(a.alt*1.06);
 return{g,corpo,tronco,cabeca,olhos,boca,bE,bD,pE,pD,ap:a,f:0,vel:0,gir:0,senta:false,fala:false,rota:null,pisca:rnd()*4,des:rnd()*9};}
function poe(id,ap,x,z,gr=0,o={}){let a=atores[id];if(!a){a=atores[id]=boneco(ap||(window.ELENCO[id]||{}).ap||{});a.id=id;cena.add(a.g);}a.rota&&a.fim&&a.fim();a.rota=null;a.g.position.set(x,0,z);a.gir=gr*Math.PI/180;a.g.rotation.y=a.gir;a.senta=!!o.senta;a.rotina=o.rotina||null;a.ronda=o.ronda||null;a.lento=!!o.ronda;a.ri=o.ri||0;a.prox=o.ronda?.2:4+rnd()*8;return a;}
function tira(id){const a=atores[id];if(!a)return;a.fim&&a.fim();cena.remove(a.g);a.g.traverse(o=>o.isMesh&&o.geometry.dispose());delete atores[id];const b=document.getElementById('hum-'+id);b&&b.remove();}
function anda(id,x,z,exato){const a=atores[id];if(!a)return Promise.resolve();a.fim&&a.fim();a.senta=false;if(rapido){const c=caminho(a.g.position.x,a.g.position.z,x,z).pop();if(c)a.g.position.set(c[0],0,c[1]);return Promise.resolve();}
 a.rota=caminho(a.g.position.x,a.g.position.z,x,z);if(exato)a.rota.push([x,z]);return new Promise(r=>{let feito=false;a.fim=()=>{if(feito)return;feito=true;a.fim=null;clearTimeout(tm);r();};const tm=setTimeout(()=>{const u=a.rota&&a.rota[a.rota.length-1];if(u)a.g.position.set(u[0],0,u[1]);a.rota=null;a.fim&&a.fim();},a.lento?26000:9000);if(!a.rota.length)a.fim();});}
function vira(id,o){const a=atores[id],b=atores[o];if(a&&b&&a!==b&&!a.senta)a.gir=Math.atan2(b.g.position.x-a.g.position.x,b.g.position.z-a.g.position.z);}
function humor(id,s){const a=atores[id];if(!a||rapido)return;let e=document.getElementById('hum-'+id);if(!e){e=document.createElement('i');e.id='hum-'+id;e.className='hum';lab.appendChild(e);}e.textContent=s;a.hum=2.6;}
const foto=()=>({n:nome,h:hora,a:Object.values(atores).map(a=>({id:a.id,ap:a.ap,x:a.g.position.x,z:a.g.position.z,gr:a.gir*180/Math.PI,o:{senta:a.senta,rotina:a.rotina,ronda:a.ronda,ri:a.ri}}))});
function volta(f){poeCena(f.n,f.h);Object.keys(atores).forEach(i=>{if(!f.a.some(a=>a.id===i))tira(i);});f.a.forEach(a=>poe(a.id,a.ap,a.x,a.z,a.gr,a.o));}

/* ---------- câmera ---------- */
let seg=null;
function foco(ids,d){const p=ids.map(i=>atores[i]).filter(Boolean);if(!p.length)return;seg=null;const c=orb.alvo.c.set(0,0,0);p.forEach(a=>c.add(a.g.position));c.multiplyScalar(1/p.length);c.y=.9;orb.alvo.d=d||(p.length>1?Math.max(7,p[0].g.position.distanceTo(p[p.length-1].g.position)*2.1):6.6);orb.alvo.po=1.02;if(rapido)corta();}
function segue(id,d){seg=id;orb.alvo.po=.84;orb.alvo.d=d||(CENAS[nome].ini.d*(W<H?1.45:.95));}
function corta(){if(orb.alvo.po!=null)orb.po=orb.alvo.po;orb.c.copy(orb.alvo.c);orb.d=orb.alvo.d;orb.ox=orb.tox;orb.oy=orb.toy;orb.zz=orb.tz;}
function desloca(x,y,z=1){orb.tox=x;orb.toy=y;orb.tz=z;}
function camera(dt){const k=1-Math.exp(-dt*3.6);if(seg&&atores[seg]){orb.alvo.c.copy(atores[seg].g.position);orb.alvo.c.y=.7;}orb.c.lerp(orb.alvo.c,k);orb.d+=(orb.alvo.d-orb.d)*k;orb.ox+=(orb.tox-orb.ox)*k;orb.oy+=(orb.toy-orb.oy)*k;orb.zz+=(orb.tz-orb.zz)*k;const D=orb.d*orb.zz;if(orb.alvo.po!=null){orb.po+=(orb.alvo.po-orb.po)*k;}
 const s=Math.sin(orb.po);cam.position.set(orb.c.x+D*s*Math.sin(orb.az),orb.c.y+D*Math.cos(orb.po),orb.c.z+D*s*Math.cos(orb.az));cam.lookAt(orb.c);cam.setViewOffset(W,H,orb.ox*W,orb.oy*H,W,H);
 paredes.forEach(p=>{const f=p.n.x*(cam.position.x-p.m.x)+p.n.z*(cam.position.z-p.m.z)>0;p.A.visible=!f;p.B.visible=f;});}
function gira(a,p=0){if(p)orb.alvo.po=null;orb.az+=a;orb.po=Math.max(.35,Math.min(1.22,orb.po+p));}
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
 alvos.forEach(a=>pj(posAlvo(a),a.el,a.npc?1.95:(a.alt??1)+.35,!a.livre&&!a.feito));
 for(const id in atores){const a=atores[id];if(a.hum>0){a.hum-=dt;const e=document.getElementById('hum-'+id);if(e){if(a.hum<=0)e.remove();else pj(a.g.position.clone(),e,2);}}}}

/* ---------- quadro a quadro ---------- */
const dirv={x:0,y:0};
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
 if(a.senta){al.pE=al.pD=-1.45;al.jE=al.jD=1.42;al.y=-.16;al.bE=-.42;al.bD=-.42;al.cE=al.cD=-.85;if(!a.fala&&Math.sin(u*.37)>.1){al.bD=-.62+Math.sin(u*5)*.05;al.yD=-.3+Math.sin(u*7)*.12;al.cx=.14;}}
 if(G){['bE','bD'].forEach(b=>{if(G[b]){al[b]=G[b][0];al['c'+b[1]]=G[b][1];al['y'+b[1]]=G[b][2];}});al.cx=G.cx||0;}
 if(a.fala){al.bD=-.55+Math.sin(u*2.6)*.4;al.cD=-1+Math.sin(u*3.3)*.45;al.bE=-.25+Math.sin(u*1.9+1)*.25;al.cE=-.7+Math.sin(u*2.4)*.35;al.cx=Math.sin(u*4)*.06;}
 const w=(o,e,x)=>{o.rotation[e]+=(x-o.rotation[e])*k;};w(a.pE,'x',al.pE);w(a.pD,'x',al.pD);w(a.bE,'x',al.bE);w(a.bD,'x',al.bD);w(a.pE.dobra,'x',al.jE);w(a.pD.dobra,'x',al.jD);w(a.bE.dobra,'x',al.cE);w(a.bD.dobra,'x',al.cD);w(a.bE,'y',al.yE);w(a.bD,'y',al.yD);w(a.corpo,'x',al.inc);w(a.corpo,'z',al.bal);w(a.tronco,'y',-s*.16);a.corpo.position.y+=(al.y-a.corpo.position.y)*k;al.cy=a.ol;
 a.tronco.scale.set(1,1+Math.sin(u*1.7)*.008,1+Math.sin(u*1.7)*.02);a.cabeca.rotation.set(al.cx,al.cy,Math.sin(u*.7)*.03);
 a.pisca-=dt;if(a.pisca<0)a.pisca=2+rnd()*4;a.olhos.scale.y=a.pisca<.12?.12:1;a.boca.scale.set(1,a.fala?1+Math.abs(Math.sin(u*9))*2.2:1,1);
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
function retrato(ap,fundo='#2c4a52',n=176){const s=new T.Scene();s.background=new T.Color(fundo);s.add(new T.HemisphereLight('#fff6e6','#8a6a50',.85));const d=new T.DirectionalLight('#ffe3b8',.9);d.position.set(-2,3,4);s.add(d);const b=boneco(ap);s.add(b.g);const e=(ap.alt||1)*1.06,c=new T.PerspectiveCamera(24,1,.1,20);c.position.set(.45,1.42*e,2.05);c.lookAt(0,1.32*e,0);
 const rt=new T.WebGLRenderTarget(n,n,{samples:4});rt.texture.encoding=T.sRGBEncoding;const sh=R.shadowMap.enabled;R.setRenderTarget(rt);R.render(s,c);const px=new Uint8Array(n*n*4);R.readRenderTargetPixels(rt,0,0,n,n,px);R.setRenderTarget(null);const k=document.createElement('canvas');k.width=k.height=n;const x=k.getContext('2d'),im=x.createImageData(n,n);for(let y=0;y<n;y++)im.data.set(px.subarray((n-1-y)*n*4,(n-y)*n*4),y*n*4);x.putImageData(im,0,0);rt.dispose();b.g.traverse(o=>o.isMesh&&o.geometry.dispose());return k.toDataURL();}
const M=window.MUNDO={inicia(c,l,o={}){cv=c;lab=l;rapido=!!o.rapido;R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.physicallyCorrectLights=false;R.shadowMap.type=T.PCFSoftShadowMap;cam=new T.PerspectiveCamera(32,1,.5,120);modoLeve(!!o.leve);gestos();addEventListener('resize',mede);new ResizeObserver(mede).observe(cv);requestAnimationFrame(laco);},
 cena:poeCena,seco,clima,poe,tira,anda,vira,humor,foto,volta,foco,segue,corta,desloca,gira,olha:p=>{orb.po=orb.alvo.po=p;},zoom,marca,retrato,modoLeve,desenha:(dt=.016)=>{mede();desenha(dt);},corta2:()=>{corta();},
 fala(id){for(const k in atores)atores[k].fala=k===id;},livre(b){rot.livre=b;document.body.classList.toggle('anda',!!b);if(!b)dirv.x=dirv.y=0;},dir(x,y){dirv.x=x;dirv.y=y;},perto(){const e=atores.eu;if(!e)return null;let m=1.7,b=null;alvos.forEach(a=>{const p=posAlvo(a),d=Math.hypot(p.x-e.g.position.x,p.z-e.g.position.z);if(d<m){m=d;b=a;}});return b;},usa(){const b=M.perto();if(b&&aoAlvo)aoAlvo(b.id);return !!b;},anel(x,z){anel.position.set(x,.03,z);anel.visible=true;anel.userData.v=1.2;},aoTocarChao(f){aoChao=f;},aoTocarAlvo(f){aoAlvo=f;},
 get nome(){return nome;},atores,onde:id=>atores[id]&&atores[id].g.position,CAB:Object.keys(CAB),alcanca(x,z){const a=atores.eu.g.position,p=caminho(a.x,a.z,x,z).pop();return p?Math.hypot(p[0]-x,p[1]-z):Math.hypot(a.x-x,a.z-z);},set rapido(b){rapido=b;},info:()=>({calls:R.info.render.calls,tri:R.info.render.triangles,leve})};
})();
