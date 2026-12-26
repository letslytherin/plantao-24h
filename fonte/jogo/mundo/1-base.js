/* Mundo 3D do Plantão 24h: cenários, bonecos, câmera e caminho. Não conhece história nem questões. */
(function(){
'use strict';
const T=THREE,V3=T.Vector3;
if(T.ColorManagement){T.ColorManagement.enabled=true;T.ColorManagement.legacyMode=false;}
let ESC=1,R,cv,cena,cam,W=1,H=1,nome='',hora='manha',leve=false,rapido=false,K=null,lab,aoChao=null,aoAlvo=null;
const atores={},rot=[];let paredes=[],divisas=[],portais=[],emFoco=[],alvos=[],chuva=null,anel,luzes={},t0=0,quadros=0,lento=0;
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
/* cenário: grão fino na cor, noite só do lado de fora e um buraco pontilhado no que tapa quem joga */
const FURO={uP:{value:new V3()},uR:{value:0},uCasa:{value:new T.Vector4(0,0,0,0)},uFora:{value:new T.Color(1,1,1)}};
const fura=(m,grao=1)=>{m.onBeforeCompile=q=>{Object.assign(q.uniforms,FURO);q.vertexShader='varying vec3 vMu;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMu=(modelMatrix*vec4(position,1.)).xyz;');
 q.fragmentShader='varying vec3 vMu;uniform vec3 uP;uniform float uR;uniform vec4 uCasa;uniform vec3 uFora;\nfloat rg(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\nfloat ru(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(rg(i),rg(i+vec3(1,0,0)),f.x),mix(rg(i+vec3(0,1,0)),rg(i+vec3(1,1,0)),f.x),f.y),mix(mix(rg(i+vec3(0,0,1)),rg(i+vec3(1,0,1)),f.x),mix(rg(i+vec3(0,1,1)),rg(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+q.fragmentShader
 .replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(uR>0.&&vMu.y>1.55&&distance(vMu,cameraPosition)<1.3+.8*fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584)))))discard;\nif(uR>0.&&vMu.y>.1){vec3 e=uP-cameraPosition;float L=length(e);e/=L;float h=dot(vMu-cameraPosition,e);if(h<L-.42){float d=length(vMu-cameraPosition-e*h);float t=fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))));if(d<uR&&smoothstep(uR*.55,uR,d)<t)discard;}}')
 .replace('#include <color_fragment>','#include <color_fragment>\n'+(grao?'diffuseColor.rgb*=.93+.09*ru(vMu*3.1)+.05*ru(vMu*41.);':''))
 .replace('#include <output_fragment>','if(uCasa.z>uCasa.x&&(vMu.x<uCasa.x||vMu.x>uCasa.z||vMu.z<uCasa.y||vMu.z>uCasa.w))outgoingLight*=uFora;\n#include <output_fragment>');};return m;};
MT.cen=fura(MT.liso.clone());
MT.vidro.opacity=.17;MT.vidro.roughness=.04;MT.vidro.metalness=0;MT.fosco=new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.42,roughness:.5,depthWrite:false});
MT.espelho=fura(new T.MeshStandardMaterial({vertexColors:true,roughness:.12,metalness:.35}),0);
const mtx=(x,y,z,o={},w=1,h=1,d=1)=>new T.Matrix4().compose(new V3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0)),new V3(w,h,d));

/* construtor de cena: k.b caixa, k.c cilindro, k.e esfera, k.em móvel girado */
const caixa=new T.BoxGeometry(1,1,1);
function construtor(){const L={liso:new Lote(),luz:new Lote(),vidro:new Lote(),fosco:new Lote(),espelho:new Lote()},sol=[];let M=new T.Matrix4(),alvoL=null,prof=0;
 const k={L,sol,extra:[],
 poe(g,c,m,o){const f=M.clone().multiply(m);(alvoL&&alvoL.liso?alvoL[o.vidro?'vidro':o.fosco?'fosco':'liso']:alvoL||(o.luz?L.luz:o.vidro?L.vidro:o.fosco?L.fosco:o.espelho?L.espelho:L.liso)).add(g,c,f);return f;},
 solido(f,w,h,d){const a=[9e9,-9e9,9e9,-9e9];let y0=9e9,y1=-9e9;for(let i=0;i<8;i++){v.set((i&1?.5:-.5)*w,(i&2?.5:-.5)*h,(i&4?.5:-.5)*d).applyMatrix4(f);a[0]=Math.min(a[0],v.x);a[1]=Math.max(a[1],v.x);a[2]=Math.min(a[2],v.z);a[3]=Math.max(a[3],v.z);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);}if(y0<1&&y1>.18)sol.push(a);},
 b(w,h,d,c,x=0,y=0,z=0,o={}){const f=k.poe(rbox(w,h,d,o.r??.035),c,mtx(x,y+h/2,z,o),o);if(!o.oco)k.solido(f,w,h,d);return k;},
 c(r,h,c,x=0,y=0,z=0,o={}){const f=k.poe(cil(o.r2??r,r,h,o.s||18),c,mtx(x,y+h/2,z,o),o);if(!o.oco)k.solido(f,r*2,h,r*2);return k;},
 e(r,c,x,y,z,o={}){k.poe(esf,c,mtx(x,y,z,o,r*(o.sx||1),r*(o.sy||1),r*(o.sz||1)),o);return k;},
 q(w,h,d,c,x=0,y=0,z=0,o={}){const f=k.poe(caixa,c,mtx(x,y+h/2,z,o,w,h,d),o);if(!o.oco)k.solido(f,1,1,1);return k;},
 em(x,z,ry,fn,y=0,e=prof?1:ESC){const a=M;prof++;M=M.clone().multiply(mtx(x,y,z,{ry},e,e,e));fn();M=a;prof--;return k;},giro:()=>Math.atan2(-M.elements[2],M.elements[0]),barra(w,h,d,x,y,z){k.solido(M.clone().multiply(mtx(x,y,z)),w,h,d);},
 pt(x,y,z){return new V3(x,y,z).applyMatrix4(M);},gm(g,c,x,y,z,o={},e=1){k.poe(g,c,mtx(x,y,z,o,e,e,e),o);return k;},
 uv(n){return k.UV[n]||(k.UV[n]=new Placas());},UV:{},
 noLote(l,fn){const a=alvoL;alvoL=l;fn();alvoL=a;}};
 return k;}
function tela(w,h,fn,rx=1,rz=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,rz);t.anisotropy=4;return t;}
let sem=7;const rnd=()=>(sem=(sem*16807)%2147483647)/2147483647;
/* granulado que dá textura a tudo que é desenhado: nuvem de ruído pronta, aplicada por cima */
let GRAO=null;function grao(x,w,h,f=.5,esc=1){if(!GRAO){const n=256,c=document.createElement('canvas');c.width=c.height=n;const y=c.getContext('2d'),im=y.createImageData(n,n),R0=[];for(let o=0;o<5;o++){const p=4<<o,a=[];for(let i=0;i<p*p;i++)a.push(Math.random());R0.push([p,a]);}
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){let q=0,am=.5;for(const [p,a] of R0){const u=i/n*p,v2=j/n*p,i0=u|0,j0=v2|0,fx=u-i0,fy=v2-j0,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy),g=(X,Y)=>a[(Y%p)*p+X%p];q+=am*((g(i0,j0)*(1-sx)+g(i0+1,j0)*sx)*(1-sy)+(g(i0,j0+1)*(1-sx)+g(i0+1,j0+1)*sx)*sy);am*=.62;}const k=(j*n+i)*4,t=Math.max(0,Math.min(255,(q/1.2-.5)*2.1*255+128));im.data[k]=im.data[k+1]=im.data[k+2]=t;im.data[k+3]=255;}y.putImageData(im,0,0);GRAO=c;}
 x.save();x.globalCompositeOperation='soft-light';x.globalAlpha=f;for(let j=0;j<h;j+=256*esc)for(let i=0;i<w;i+=256*esc)x.drawImage(GRAO,i,j,256*esc,256*esc);x.restore();}
const pinta=(x,n,w,h,cs,a,b=a)=>{for(let i=0;i<n;i++){x.fillStyle=cs[i%cs.length];x.fillRect(rnd()*w,rnd()*h,a,b);}};
const PISO={
 porcelana:(a='#dfe2e5',j='#b9bfc5')=>(x,w,h)=>{const n=4,t=w/n;for(let i=0;i<n;i++)for(let q=0;q<n;q++){x.fillStyle=mix(a,rnd()>.5?'#ffffff':'#9aa5b0',rnd()*.13);x.fillRect(i*t,q*t,t,t);x.save();x.beginPath();x.rect(i*t,q*t,t,t);x.clip();for(let u=0;u<3;u++){x.strokeStyle=u%2?'#8d98a412':'#ffffff1c';x.lineWidth=3+rnd()*9;x.beginPath();const X=i*t+rnd()*t,Y=q*t+rnd()*t;x.moveTo(X-t,Y);x.bezierCurveTo(X-t/3,Y+rnd()*60-30,X+t/3,Y+rnd()*80-40,X+t,Y+rnd()*90-45);x.stroke();}x.restore();}grao(x,w,h,.22);x.strokeStyle=j;x.lineWidth=2;for(let i=0;i<n;i++){x.beginPath();x.moveTo(i*t+1,0);x.lineTo(i*t+1,h);x.moveTo(0,i*t+1);x.lineTo(w,i*t+1);x.stroke();}},
 placa:a=>PISO.porcelana(a),
 ladrilho:(a,b)=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);x.fillStyle=b;x.fillRect(0,0,w/2,h/2);x.fillRect(w/2,h/2,w/2,h/2);grao(x,w,h,.3);x.strokeStyle='#0002';x.lineWidth=2;x.strokeRect(0,0,w/2,h/2);x.strokeRect(w/2,h/2,w/2,h/2);},
 hidraulico:(a,b,c)=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);const m=w/2;x.fillStyle=b;x.beginPath();x.moveTo(m,w*.06);x.quadraticCurveTo(m+w*.1,m-w*.1,w*.94,m);x.quadraticCurveTo(m+w*.1,m+w*.1,m,h*.94);x.quadraticCurveTo(m-w*.1,m+w*.1,w*.06,m);x.quadraticCurveTo(m-w*.1,m-w*.1,m,w*.06);x.fill();x.fillStyle=c;[[0,0],[w,0],[0,h],[w,h]].forEach(p=>{x.beginPath();x.arc(p[0],p[1],w*.2,0,7);x.fill();});x.beginPath();x.arc(m,m,w*.07,0,7);x.fill();grao(x,w,h,.45);x.strokeStyle='#0003';x.lineWidth=2;x.strokeRect(0,0,w,h);},
 madeira:(a,b)=>(x,w,h)=>{const n=6;for(let i=0;i<n;i++){const o=(i*.37%1)*w;x.fillStyle=mix(a,b,rnd());x.fillRect(0,i*h/n,o,h/n);x.fillStyle=mix(a,b,rnd());x.fillRect(o,i*h/n,w-o,h/n);x.strokeStyle='#3a22100f';for(let j=0;j<14;j++){const y=i*h/n+rnd()*h/n;x.lineWidth=1+rnd()*2;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(w*.3,y+rnd()*7-3,w*.7,y+rnd()*7-3,w,y);x.stroke();}x.fillStyle='#2a180a55';x.fillRect(0,i*h/n,w,1.5);x.fillRect(o,i*h/n,1.5,h/n);}grao(x,w,h,.25);},
 grama:a=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);grao(x,w,h,.8);for(let i=0;i<2600;i++){x.strokeStyle=['#7fae4f55','#2f5a2a55','#a9c76a44','#1f42204d'][i%4];x.lineWidth=1.3;const X=rnd()*w,Y=rnd()*h;x.beginPath();x.moveTo(X,Y);x.lineTo(X+rnd()*6-3,Y-4-rnd()*6);x.stroke();}},
 asfalto:(a='#5b6166')=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);grao(x,w,h,.2);pinta(x,5200,w,h,['#ffffff10','#00000022','#c9cdd010','#0000001a'],1.6);x.strokeStyle='#2c313566';x.lineWidth=1.6;for(let i=0;i<3;i++){let X=rnd()*w,Y=rnd()*h;x.beginPath();x.moveTo(X,Y);for(let j=0;j<9;j++){X+=rnd()*46-20;Y+=rnd()*34-14;x.lineTo(X,Y);}x.stroke();}},
 calcada:(a='#bdbab2')=>(x,w,h)=>{const n=4,t=w/n;for(let i=0;i<n;i++)for(let q=0;q<n;q++){x.fillStyle=mix(a,rnd()>.5?'#ffffff':'#6f6f6c',rnd()*.14);x.fillRect(i*t,q*t,t,t);}grao(x,w,h,.5);pinta(x,1600,w,h,['#ffffff14','#00000018'],2);x.strokeStyle='#6d6b6466';x.lineWidth=3;for(let i=0;i<n;i++){x.beginPath();x.moveTo(i*t+1,0);x.lineTo(i*t+1,h);x.moveTo(0,i*t+1);x.lineTo(w,i*t+1);x.stroke();}},
 areia:(a='#e3d3ac')=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);grao(x,w,h,.45);pinta(x,3000,w,h,['#ffffff22','#8a6b3a22'],1.6);},
 cimento:a=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);grao(x,w,h,.22);pinta(x,1400,w,h,['#ffffff12','#00000014'],2);x.strokeStyle='#0002';x.lineWidth=2;x.strokeRect(0,0,w,h);}
};
function piso(k,x0,z0,x1,z1,des,esc=1,y=0,rug=.75){const w=x1-x0,d=z1-z0,g=new T.PlaneGeometry(w,d);g.rotateX(-Math.PI/2);const m=new T.Mesh(g,fura(new T.MeshStandardMaterial({map:tela(512,512,des,w/esc,d/esc),roughness:rug}),0));m.position.set(x0+w/2,y,z0+d/2);m.receiveShadow=true;k.extra.push(m);return m;}
/* placas com desenho próprio (folhas, sombras): cada nome vira uma malha só */
/* reparte uma malha grande em quadras de 6 m, para a placa de vídeo só desenhar o que a câmera vê */
function reparte(o,lado=6){const g=o.geometry,I=g.index.array,P=g.attributes.position.array,Q={},G=new T.Group();for(let t=0;t<I.length;t+=3){const a=I[t]*3,k=Math.floor(P[a]/lado)+','+Math.floor(P[a+2]/lado);(Q[k]=Q[k]||[]).push(I[t],I[t+1],I[t+2]);}
 for(const k in Q){const h=new T.BufferGeometry();for(const n in g.attributes)h.setAttribute(n,g.attributes[n]);h.setIndex(Q[k]);const b=new T.Box3(),v=new V3();for(const i of Q[k])b.expandByPoint(v.set(P[i*3],P[i*3+1],P[i*3+2]));h.boundingSphere=b.getBoundingSphere(new T.Sphere());const m=new T.Mesh(h,o.material);m.castShadow=m.receiveShadow=true;G.add(m);}return G;}
class Placas{constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.i=[];}
 add(cs,ns,c,u=[0,0,1,1]){const b=this.p.length/3;cor.set(c);cs.forEach((q,i)=>{this.p.push(q.x,q.y,q.z);const n=Array.isArray(ns)?ns[i]:ns;this.n.push(n.x,n.y,n.z);this.c.push(cor.r,cor.g,cor.b);});this.u.push(u[0],u[1],u[2],u[1],u[2],u[3],u[0],u[3]);this.i.push(b,b+1,b+2,b,b+2,b+3);}
 malha(m){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setIndex(this.i);return new T.Mesh(g,m);}}
/* folhas de verdade: um ramo desenhado, repetido em muitas plaquinhas; atlas 2x2 com ramo miúdo, folha larga, palma e capim */
const FOL={};function materiais(){if(FOL.folha)return FOL;
 const t=tela(1024,1024,(x,w)=>{const m=w/2;x.clearRect(0,0,w,w);const f=(X,Y,L,G,a,c)=>{x.save();x.translate(X,Y);x.rotate(a);x.fillStyle=c;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(L*.45,-G,L,0);x.quadraticCurveTo(L*.45,G,0,0);x.fill();x.strokeStyle='#ffffff55';x.lineWidth=1.5;x.beginPath();x.moveTo(0,0);x.lineTo(L*.9,0);x.stroke();x.restore();};
  const V=['#ffffff','#dfe6da','#c4d0bd','#a9b8a2'];
  for(let i=0;i<150;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*m*.38;f(m/2+Math.cos(a)*r,m/2+Math.sin(a)*r,34+rnd()*26,11+rnd()*5,a+rnd()*1.6-.8,V[3-Math.floor(i/38)%4]);}
  for(let i=0;i<9;i++)f(m*1.5,m*.96,m*(.5+rnd()*.4),26,-Math.PI/2+(i-4)*.27,V[i%4]);
  x.strokeStyle='#cfd8c4';x.lineWidth=7;x.beginPath();x.moveTo(m/2,m*1.985);x.lineTo(m/2,m*1.03);x.stroke();for(let i=0;i<34;i++){const y=m*1.96-i*m*.0265,L=m*.44*Math.sin(Math.PI*(.12+.82*i/34)),c=V[i%3];f(m/2,y,L,8,-.55,c);f(m/2,y,L,8,Math.PI+.55,c);}
  for(let i=0;i<46;i++)f(m*1.5+(rnd()-.5)*m*.5,m*1.99,m*(.4+rnd()*.5),7,-Math.PI/2+(rnd()-.5)*.8,V[i%4]);});
 t.wrapS=t.wrapT=T.ClampToEdgeWrapping;FOL.folha=fura(new T.MeshStandardMaterial({map:t,vertexColors:true,alphaTest:.42,side:T.DoubleSide,roughness:.8,emissive:'#1b2a12',emissiveIntensity:.5}),0);
 const s=tela(128,128,(x,w)=>{x.filter='blur(11px)';x.fillStyle='#0a1018';x.fillRect(w*.2,w*.2,w*.6,w*.6);});s.wrapS=s.wrapT=T.ClampToEdgeWrapping;FOL.tela=new T.MeshBasicMaterial({map:tela(256,160,TELAS),toneMapped:false,color:'#e6ecf0'});FOL.pe=new T.MeshBasicMaterial({map:s,vertexColors:false,transparent:true,opacity:.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
 Object.values(FOL).forEach(m=>m.userData.fixo=1);return FOL;}
const ATL=[[0,.5,.5,1],[.5,.5,1,1],[0,0,.5,.5],[.5,0,1,.5]];
/* sombra de contato embaixo dos móveis */
function pousa(k,x,z,w,d,y=.012){const e=1.55,a=w*e/2,b=d*e/2,n=new V3(0,1,0);k.uv('pe').add([k.pt(x-a,y,z+b),k.pt(x+a,y,z+b),k.pt(x+a,y,z-b),k.pt(x-a,y,z-b)],n,'#fff');}
/* moita: plaquinhas viradas para fora, com a normal da bola inteira */
function moita(k,X,Y,Z,r,n,c,o={}){const L=k.uv('folha'),d=new V3(),u=new V3(),w=new V3(),p=new V3(),C=k.pt(X,Y,Z),s0=o.tam||r*.95,E=o.e||[1,.85,1];for(let i=0;i<n;i++){const y=1-1.75*(i+.5)/n,q=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996+rnd()*.5;d.set(Math.cos(a)*q,y,Math.sin(a)*q);const f=.55+rnd()*.42;p.set(C.x+d.x*r*f*E[0],C.y+d.y*r*f*E[1],C.z+d.z*r*f*E[2]);w.set(d.x+rnd()*1.1-.55,d.y+rnd()*1.1-.55,d.z+rnd()*1.1-.55).normalize();u.set(rnd()-.5,rnd()-.5,rnd()-.5).cross(w).normalize();const vv=w.clone().cross(u),s=s0*(.75+rnd()*.5)/2,q4=(a1,b1)=>new V3(p.x+(u.x*a1+vv.x*b1)*s,p.y+(u.y*a1+vv.y*b1)*s,p.z+(u.z*a1+vv.z*b1)*s),nn=d.clone().setY(d.y+.35).normalize();
  L.add([q4(-1,-1),q4(1,-1),q4(1,1),q4(-1,1)],nn,mix(mix(c,'#0d2412',.55*(1-f)*2),'#eef7b8',Math.max(0,d.y)*.16+rnd()*.06),ATL[o.t||0]);}}
/* folha comprida que sai de um ponto e arqueia: palmeira, vaso, capim */
function fronde(k,X,Y,Z,a,L0,larg,sobe,cai,c,t=2,n=4){const L=k.uv('folha'),A=ATL[t],ca=Math.cos(a),sa=Math.sin(a);let p0=null;for(let i=0;i<=n;i++){const f=i/n,h=L0*f*Math.cos(sobe*(1-f)),y=L0*(Math.sin(sobe)*f-cai*f*f),w=larg/2,q=[k.pt(X+ca*h-sa*w,Y+y,Z+sa*h+ca*w),k.pt(X+ca*h+sa*w,Y+y,Z+sa*h-ca*w)];if(p0)L.add([p0[0],p0[1],q[1],q[0]],new V3(ca*.3,.95,sa*.3).normalize(),mix(c,'#eef7b8',f*.14),[A[0],A[1]+(A[3]-A[1])*(i-1)/n,A[2],A[1]+(A[3]-A[1])*f]);p0=q;}}
