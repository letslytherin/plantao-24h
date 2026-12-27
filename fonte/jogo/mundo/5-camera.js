/* ---------- câmera ---------- */
let seg=null,giro=0,tg=0,ultG=-9;const POF=1.42;
function foco(ids,d){const p=ids.map(i=>atores[i]).filter(Boolean);if(!p.length)return;
 if(p.length>1&&(p[0].g.position.distanceTo(p[p.length-1].g.position)>(W<H?4.6:6)||divisas.some(w=>w.cheia&&separa(w,p[0].g.position,p[p.length-1].g.position))))p.length=1;/* longe demais ou com parede cheia no meio: só quem fala */
 seg=null;emFoco=p;const c=orb.alvo.c.set(0,0,0);p.forEach(a=>c.add(a.g.position));c.multiplyScalar(1/p.length);c.y=(p[0].senta?1.02:1.2)*ESC;if(d)c.y=.95*ESC;const re=W<H?1.12:1;orb.alvo.d=(d?d*.62*ESC:p.length>1?Math.max(3.1*ESC,p[0].g.position.distanceTo(p[p.length-1].g.position)*1.15+1.5*ESC):2.7*ESC)*re;orb.alvo.po=POF;angulo(p,c,d);if(rapido)corta();}
/* escolhe de que lado filmar a conversa: rosto de quem fala à vista, ninguém na frente. Só muda quando muda o grupo. */
/* mapa grosso (cubos de 20 cm) do que fica na altura das pessoas; feito uma vez por cenário, sem as paredes, que já somem sozinhas */
const EY0=.7,EY1=2.98,vox=(x,y,z)=>(Math.floor(x*5)+400)*1000+(Math.floor(z*5)+400)+Math.floor(y*5)*1e6;let estN=null,estG=null;
function estorvos(){if(estN===cena)return estG;estN=cena;const g=estG=new Set(),fora=new Set();paredes.forEach(w=>{fora.add(w.A);fora.add(w.B);});portais.forEach(p=>fora.add(p.g));divisas.forEach(p=>fora.add(p.g));Object.values(atores).forEach(a=>fora.add(a.g));const A=new V3(),B=new V3(),C=new V3();cena.updateMatrixWorld();
 const anda1=o=>{if(fora.has(o)||o===anel||!o.visible)return;const G=o.geometry,l=N.l;if(o.isMesh&&!o.isSkinnedMesh&&G&&G.attributes.position&&!(o.material.transparent&&o.material.opacity<.6)){const P=G.attributes.position,I=G.index,N3=I?I.count:P.count;for(let i=0;i<N3;i+=3){const q=k=>I?I.getX(i+k):i+k;A.fromBufferAttribute(P,q(0)).applyMatrix4(o.matrixWorld);B.fromBufferAttribute(P,q(1)).applyMatrix4(o.matrixWorld);C.fromBufferAttribute(P,q(2)).applyMatrix4(o.matrixWorld);if(Math.max(A.y,B.y,C.y)<EY0||Math.min(A.y,B.y,C.y)>EY1||Math.max(A.x,B.x,C.x)<l[0]-3||Math.min(A.x,B.x,C.x)>l[2]+3||Math.max(A.z,B.z,C.z)<l[1]-3||Math.min(A.z,B.z,C.z)>l[3]+3)continue;
   const n=Math.min(60,Math.ceil(Math.max(A.distanceTo(B),A.distanceTo(C),B.distanceTo(C))/.17));for(let u=0;u<=n;u++)for(let w=0;w<=n-u;w++){const f=u/n,h=w/n,e=1-f-h,y=A.y*e+B.y*f+C.y*h;if(y>EY0&&y<EY1)g.add(vox(A.x*e+B.x*f+C.x*h,y,A.z*e+B.z*f+C.z*h));}}}
  o.children.forEach(anda1);};anda1(cena);return g;}
function angulo(p,c,solto){const k=nome+p.map(a=>a.id).sort().join()+Math.round(c.x)+','+Math.round(c.z);if(k===orb.par)return;orb.par=k;if(orb.antes==null)orb.antes=orb.az;const b0=CENAS[nome].ini.az,L=[],outros=Object.values(atores);
 const bx=CENAS[nome].casa;for(let i=-24;i<=24;i++){const az=b0+i*.12,sx=Math.sin(az),cz=Math.cos(az);let n=Math.abs(volta1(az-orb.az))*.14;if(bx){const X=c.x+sx*orb.alvo.d,Z=c.z+cz*orb.alvo.d;n+=(Math.max(0,bx[0]+.3-X,X-bx[2]+.3)+Math.max(0,bx[1]+.3-Z,Z-bx[3]+.3))*.9;}
  p.forEach((a,j)=>{const q=a.g.position,ol=Math.sin(a.gir)*sx+Math.cos(a.gir)*cz;n+=solto?Math.max(0,.12-ol)*.5:j?Math.max(0,.05-ol)*1.3:Math.max(0,.2-ol)*6;
   outros.forEach(o=>{if(o===a)return;const dx=o.g.position.x-q.x,dz=o.g.position.z-q.z,f=dx*sx+dz*cz,l=Math.abs(dx*cz-dz*sx);if(f>0&&f<3.2&&l<.75)n+=(.75-l)*(p.includes(o)?4.6:3.4);if(!p.includes(o)&&f>.9&&f<4&&l<2.2)n+=.3;});});L.push([n,az]);}
 /* placa, mural ou árvore na frente do rosto ou do peito conta contra; para quando nada pode ganhar do melhor */
 L.sort((a,b)=>a[0]-b[0]);const D=orb.alvo.d,g=estorvos();let bom=L[0],mn=1e9;
 for(const x of L){if(x[0]>=mn)break;ondeCam(PCAM,c,D,x[1],POF);const ex=PCAM.x,ey=PCAM.y,ez=PCAM.z;let n=x[0];
  p.forEach((a,j)=>{for(const [y,m] of a.senta?[[1.15,2.4],[.95,1]]:[[1.5,2.4],[1.1,1.4]]){let dx=ex-a.g.position.x,dy=ey-y*ESC,dz=ez-a.g.position.z;const l=Math.hypot(dx,dy,dz);dx/=l;dy/=l;dz/=l;for(let r=.45;r<l-.3;r+=.12){const Y=y*ESC+dy*r;if(Y>=EY1)break;if(g.has(vox(a.g.position.x+dx*r,Y,a.g.position.z+dz*r))){n+=m*(j?.8:1);break;}}}});
  if(n<mn){n+=genteNaFrente(PCAM,p,outros)+naFrente(PCAM,c,g,p)*(W<H?8:9)+foraDaTela(PCAM,c,p);}
  if(n<mn){mn=n;bom=x;}}
 orb.alvo.az=orb.az+volta1(bom[1]-orb.az);}
const PCAM=new V3();
/* outra pessoa entre a lente e quem fala */
function genteNaFrente(o,p,outros){let n=0;p.forEach((a,j)=>{const dx=a.g.position.x-o.x,dz=a.g.position.z-o.z,L=Math.hypot(dx,dz)||1;outros.forEach(b=>{if(b===a||b.senta&&!a.senta)return;const x=b.g.position.x-o.x,z=b.g.position.z-o.z,f=(x*dx+z*dz)/L,l=Math.abs(x*dz-z*dx)/L;if(f>.1&&f<L-.2&&l<.34)n+=(j?2.2:6)*(1-l/.6);});});return n;}
/* gente na borda ou fora da tela conta contra o ângulo */
function foraDaTela(o,c,p){const hx=c.x-o.x,hz=c.z-o.z,h=Math.hypot(hx,hz)||1,f=Math.tan((W<H?60:47)*Math.PI/360)*W/H;let n=0;p.forEach(a=>{const x=a.g.position.x-o.x,z=a.g.position.z-o.z,fr=(x*hx+z*hz)/h,la=Math.abs(x*hz-z*hx)/h;n+=fr<.6?4:Math.max(0,la/(fr*f)-.8)*9;});return n;}
/* quanto da tela fica tapado por móvel, árvore ou divisória na metade do caminho até as pessoas (0 a 1) */
function naFrente(o,c,g,p){const L=o.distanceTo(c),f=Math.tan((W<H?60:47)*Math.PI/360),as=W/H,dx=(c.x-o.x)/L,dy=(c.y-o.y)/L,dz=(c.z-o.z)/L,h=Math.hypot(dx,dz)||1,rx=-dz/h,rz=dx/h,m=L*.55;let n=0,k=0;
 const dv=divisas.filter(d=>!cobre(d,p,o));
 for(const u of [-.85,-.55,-.25,0,.25,.55,.85])for(const w of [-.3,.05,.45]){k++;let X=dx+rx*u*f*as,Y=dy+w*f,Z=dz+rz*u*f*as;const l=Math.hypot(X,Y,Z);X/=l;Y/=l;Z/=l;let b=false;
  for(let r=.12;r<m&&!b;r+=.14){const y=o.y+Y*r;if(y>EY0&&y<EY1&&g.has(vox(o.x+X*r,y,o.z+Z*r)))b=true;}
  if(!b)b=dv.some(d=>{const q=d.hz?Z:X;if(Math.abs(q)<1e-5)return false;const r=(d.p-(d.hz?o.z:o.x))/q;if(r<=0||r>m)return false;const e=(d.hz?o.x+X*r:o.z+Z*r),y=o.y+Y*r;return !d.grade&&e>d.a&&e<d.b&&(d.cheia||y<.95||y>2.4);});
  if(b)n++;}return n/k;}
const volta1=d=>Math.atan2(Math.sin(d),Math.cos(d));
function livraAz(){orb.par=null;if(orb.antes!=null){if(orb.alvo.az!=null)orb.alvo.az=orb.az+volta1(orb.antes-orb.az);orb.antes=null;}}
function segue(id,d){seg=id;emFoco=[];livraAz();if(atores[id]){orb.alvo.c.copy(atores[id].g.position);orb.alvo.c.y=1.12*ESC;}orb.alvo.po=1.3;orb.alvo.d=(d?d*.5:5.1)*ESC*(W<H?1.15:1);const e=atores[id];if(id==='eu'&&e)orb.alvo.az=orb.az+volta1(costas(e)-orb.az);}
/* atrás de quem joga, desviando de parede próxima */
function costas(e){const b=CENAS[nome].casa,a0=e.gir+Math.PI+.12;if(!b)return a0;const c=e.g.position,D=orb.alvo.d*.96;let bom=a0,mn=9;for(const i of [0,.3,-.3,.6,-.6,.9,-.9,1.25,-1.25,1.6,-1.6]){const X=c.x+Math.sin(a0+i)*D,Z=c.z+Math.cos(a0+i)*D,n=Math.abs(i)*.75+Math.max(0,b[0]+.28-X,X-b[2]+.28)+Math.max(0,b[1]+.28-Z,Z-b[3]+.28);if(n<mn){mn=n;bom=a0+i;}}return bom;}
function corta(){if(orb.alvo.az!=null)orb.az=orb.alvo.az;if(orb.alvo.po!=null)orb.po=orb.alvo.po;orb.c.copy(orb.alvo.c);orb.d=orb.alvo.d;orb.ox=orb.tox;orb.oy=orb.toy;orb.zz=orb.tz;}
function desloca(x,y,z=1){orb.tox=x;orb.toy=y;orb.tz=z;}
/* lugar da câmera para um ângulo, sem atravessar as paredes de fora */
function ondeCam(p,t,D,az,po){const s=Math.sin(po);p.set(t.x+D*s*Math.sin(az),t.y+D*Math.cos(po),t.z+D*s*Math.cos(az));{const b=CENAS[nome].casa;if(b){const m=.28,de=t.x>b[0]&&t.x<b[2]&&t.z>b[1]&&t.z<b[3];if(de){p.x=Math.max(b[0]+m,Math.min(b[2]-m,p.x));p.z=Math.max(b[1]+m,Math.min(b[3]-m,p.z));const h=Math.hypot(p.x-t.x,p.z-t.z),q=1.5*ESC;if(h<q)p.y+=(q-h)*.55;p.y=Math.min(TETO-.2,p.y);}else if(p.x>b[0]-m&&p.x<b[2]+m&&p.z>b[1]-m&&p.z<b[3]+m){const c=[[Math.abs(p.x-b[0]+m),0,b[0]-m],[Math.abs(b[2]+m-p.x),0,b[2]+m],[Math.abs(p.z-b[1]+m),1,b[1]-m],[Math.abs(b[3]+m-p.z),1,b[3]+m]].filter(q=>[t.x<b[0],t.x>b[2],t.z<b[1],t.z>b[3]][q[1]*2+(q[2]>b[q[1]]?1:0)]).sort((a,b)=>a[0]-b[0])[0];if(c)p[c[1]?'z':'x']=c[2];}}}return p;}
function camera(dt){const k=1-Math.exp(-dt*3.6);if(seg&&atores[seg]){orb.alvo.c.copy(atores[seg].g.position);orb.alvo.c.y=1.12*ESC;if(seg==='eu'&&rot.livre&&atores.eu.vel>.3&&t0-ultG>1.2){const d=volta1(atores.eu.gir+Math.PI-orb.az);orb.alvo.az=null;orb.az+=Math.sin(d)*Math.min(1,atores.eu.vel)*dt*1.25;}}orb.c.lerp(orb.alvo.c,k);orb.d+=(orb.alvo.d-orb.d)*k;orb.ox+=(orb.tox-orb.ox)*k;orb.oy+=(orb.toy-orb.oy)*k;orb.zz+=(orb.tz-orb.zz)*k;const D=orb.d*orb.zz;if(orb.alvo.po!=null){orb.po+=(orb.alvo.po-orb.po)*k;}if(orb.alvo.az!=null)orb.az+=(orb.alvo.az-orb.az)*k*.8;
 if(giro){tg+=dt;orb.az=CENAS[nome].ini.az+Math.sin(tg*.16)*giro*.7;}ondeCam(cam.position,orb.c,D,orb.az,orb.po);
 cam.lookAt(orb.c);cam.setViewOffset(W,H,orb.ox*W,orb.oy*H,W,H);
 paredes.forEach(p=>{const f=p.n.x*(cam.position.x-p.m.x)+p.n.z*(cam.position.z-p.m.z)>0;p.A.visible=!f;p.B.visible=f;});
 {const q=emFoco.length?emFoco:rot.livre&&atores.eu?[atores.eu]:[];divisas.forEach(d=>{const v=d.g.visible=!cobre(d,q);d.kids.forEach(m=>m.visible=v);});portais.forEach(p=>{p.g.visible=!q.length||!tapa(p,q)&&!divisas.some(d=>!d.g.visible&&(d.hz?Math.abs(d.p-p.c.z)<.1&&p.c.x>d.a&&p.c.x<d.b:Math.abs(d.p-p.c.x)<.1&&p.c.z>d.a&&p.c.z<d.b));});}}
function separa(d,A,B){const p=d.hz?A.z:A.x,q=d.hz?B.z:B.x;if((p-d.p)*(q-d.p)>=0)return false;const u=(d.p-p)/(q-p),e=d.hz?A.x+(B.x-A.x)*u:A.z+(B.z-A.z)*u;return e>d.a&&e<d.b;}
/* a divisória some se estiver colada na lente ou, numa conversa, entre a câmera e as pessoas (com folga para os lados) */
function cobre(d,q,o=cam.position){const op=d.hz?o.z:o.x,oa=d.hz?o.x:o.z,l=Math.abs(op-d.p),f=Math.max(0,d.a-oa,oa-d.b);if(Math.hypot(l,f)<(emFoco.length?.75:.3))return true;if(!emFoco.length)return false;
 if(d.grade){let mx=0,n=0,X=0,Z=0;q.forEach(a=>{X+=a.g.position.x;Z+=a.g.position.z;n++;});mx=Math.hypot(X/n-o.x,Z/n-o.z);if(Math.hypot(l,f)<mx)return true;}
 return q.some(a=>{const g=a.g.position,ap=d.hz?g.z:g.x,aa=d.hz?g.x:g.z;if((op-d.p)*(ap-d.p)>=0)return false;const u=(d.p-op)/(ap-op),x=oa+(aa-oa)*u,w=.35+u*1.5;return x>d.a-w&&x<d.b+w;});}
/* a porta com a placa da sala some enquanto estiver entre a câmera e quem conversa ou anda */
function tapa(p,q0){const o=cam.position,b=p.b;if(q0===emFoco&&o.distanceTo(p.c)<o.distanceTo(orb.c)*.72)return true;
 return q0.some(a=>[.2,.8,1.5].some(y=>{const q=a.g.position;let t0=0,t1=.97;for(const [s,e,l,h] of [[o.x,q.x,b[0]-.3,b[1]+.3],[o.y,y,0,2.75],[o.z,q.z,b[2]-.3,b[3]+.3]]){const d=e-s;if(Math.abs(d)<1e-6){if(s<l||s>h)return false;continue;}const u=(l-s)/d,w=(h-s)/d;t0=Math.max(t0,Math.min(u,w));t1=Math.min(t1,Math.max(u,w));}return t0<t1;}));}
function gira(a,p=0){ultG=t0;if(p)orb.alvo.po=null;orb.alvo.az=null;orb.az+=a;orb.po=Math.max(.8,Math.min(1.52,orb.po+p));}
function zoom(f){orb.alvo.d=Math.max(1.9,Math.min(9,orb.alvo.d*f));}
const pts=new Map();let mov=0,pin=null;
function gestos(){cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1)mov=0;else mov=99;pin=null;});
 cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];if(pts.size===1){mov+=Math.abs(dx)+Math.abs(dy);if(mov>10)gira(-dx*.006,-dy*.004);}pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0]),my=(a[1]+b[1])/2;if(pin){zoom(pin.d/d);let da=an-pin.an;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;gira(da,-(my-pin.my)*.004);}pin={d,an,my};}});
 const sobe=e=>{const t=pts.size===1&&mov<=10&&e.type==='pointerup';pts.delete(e.pointerId);pin=null;if(t)toque(e.clientX,e.clientY);};cv.addEventListener('pointerup',sobe);cv.addEventListener('pointercancel',sobe);
 cv.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY>0?1.1:.9);},{passive:false});}
const raio=new T.Raycaster(),plano=new T.Plane(new V3(0,1,0),0);
function toque(px,py){const r=cv.getBoundingClientRect(),m=new T.Vector2((px-r.left)/r.width*2-1,-(py-r.top)/r.height*2+1);cam.updateMatrixWorld();raio.setFromCamera(m,cam);
 for(const id in atores){if(id==='eu')continue;v.copy(atores[id].g.position);v.y=.85*ESC;if(raio.ray.distanceToPoint(v)<.55&&aoAlvo&&aoAlvo('@'+id))return;}
 let best=null,bd=.6;alvos.forEach(a=>{const p=posAlvo(a);p.y=a.alt??1;const d=raio.ray.distanceToPoint(p);if(d<bd){bd=d;best=a;}});if(best&&aoAlvo&&aoAlvo(best.id))return;
 const q=raio.ray.intersectPlane(plano,new V3());if(q&&aoChao)aoChao(q.x,q.z);}

/* ---------- marcas dos alvos ---------- */
const posAlvo=a=>a.npc&&atores[a.npc]?atores[a.npc].g.position.clone():new V3(a.em?a.em[0]:0,0,a.em?a.em[1]:0);
function marca(l){alvos.forEach(a=>a.el.remove());alvos=l;l.forEach(a=>{const b=document.createElement('button');b.type='button';b.className='alvo'+(a.livre?' livre':'')+(a.feito?' feito':'');b.innerHTML='<b></b><span></span>';const E=a.npc&&(window.ELENCO||{})[a.npc];b.querySelector('span').textContent=a.rot;if(E&&E.cargo){b.classList.add('npc');const s=document.createElement('small');s.textContent=E.cargo;b.querySelector('span').appendChild(s);}b.onclick=()=>aoAlvo&&aoAlvo(a.id);a.el=b;lab.appendChild(b);});}
function rotulos(dt){const postos=[];const pj=(p,el,y,prende)=>{p.y=y;p.project(cam);let f=p.z<1&&Math.abs(p.x)<1.02&&Math.abs(p.y)<1.02;el.classList.toggle('longe',!!prende&&(Math.abs(p.x)>.86||p.y>.72||p.y<-.8));if(prende){p.x=Math.max(-.8,Math.min(W<700?.55:.78,p.x));p.y=Math.max(-.8,Math.min(.6,p.y));f=true;}el.style.display=f?'':'none';if(f){let X=(p.x+1)/2*W,Y=(1-p.y)/2*H;if(prende!==undefined){for(let i=0;i<9;i++){const c=postos.find(q=>Math.abs(q[0]-X)<q[2]&&Math.abs(q[1]-Y)<36);if(!c)break;Y=c[1]+37;}postos.push([X,Y,46+el.textContent.length*5]);}el.style.transform=`translate(-50%,-100%) translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;}};
 const pt=rot.livre&&M.perto();alvos.forEach(a=>{a.el.classList.toggle('perto',a===pt);});const ac=document.getElementById('usar');if(ac)ac.classList.toggle('sim',!!pt);
 alvos.forEach(a=>pj(posAlvo(a),a.el,a.npc?1.86*ESC:((a.alt??1)+.35)*(ESC<1?.9:1),(!a.livre||!!a.fixo)&&!a.feito));
 for(const id in atores){const a=atores[id];if(a.hum>0){a.hum-=dt;const e=document.getElementById('hum-'+id);if(e){if(a.hum<=0)e.remove();else pj(a.g.position.clone(),e,1.9*ESC);}}}nomes(pj);}

/* nome e função de quem está por perto, para dar vida ao lugar */
const NOMES={};function limpaNomes(){for(const i in NOMES){NOMES[i].remove();delete NOMES[i];}}
function nomes(pj){const e=atores.eu,com=new Set(alvos.map(a=>a.npc)),L=!e||!rot.livre?[]:Object.values(atores).filter(a=>a!==e&&!com.has(a.id)&&!(a.hum>0)&&((window.ELENCO||{})[a.id]||{}).cargo).map(a=>[a.g.position.distanceTo(e.g.position),a]).filter(q=>q[0]<8).sort((a,b)=>a[0]-b[0]).slice(0,4).map(q=>q[1]),vi=new Set(L.map(a=>a.id));
 for(const i in NOMES)if(!vi.has(i)){NOMES[i].remove();delete NOMES[i];}L.forEach(a=>{let n=NOMES[a.id];if(!n){n=NOMES[a.id]=document.createElement('div');n.className='nome';const E=window.ELENCO[a.id];n.innerHTML='<b></b><small></small>';n.firstChild.textContent=E.nome;n.lastChild.textContent=E.cargo;lab.appendChild(n);}pj(a.g.position.clone(),n,1.84*ESC);});
 if(++nq%8===0){const R1=[...lab.querySelectorAll('.alvo span')].map(q=>q.getBoundingClientRect());L.forEach(a=>{const n=NOMES[a.id],r=n.getBoundingClientRect(),b=R1.some(q=>q.left<r.right&&q.right>r.left&&q.top<r.bottom&&q.bottom>r.top);n.style.opacity=b?0:1;if(!b)R1.push(r);});}}
/* ---------- quadro a quadro ---------- */
const dirv={x:0,y:0},CASA=new Set(['iracema','otavio','naira','jurandir','caique']);
function reage(ok){if(rapido)return;CASA.forEach(i=>{const a=atores[i];if(a){a.re=2.6;a.rk=ok?'bom':'mau';}});}
const vago=(x,z)=>{const l=N.l;if(x<l[0]||z<l[1]||x>=l[2]||z>=l[3])return false;const c=cel(x,z);return !N.g[c[1]*N.w+c[0]];};
function empurra(a,dt){const m=Math.min(1,Math.hypot(dirv.x,dirv.y));if(m<.15||!rot.livre)return 0;if(a.rota){a.rota=null;a.fim&&a.fim();}a.senta=false;const sn=Math.sin(orb.az),cs=Math.cos(orb.az),vx=dirv.x*cs-dirv.y*sn,vz=-dirv.x*sn-dirv.y*cs,L=Math.hypot(vx,vz),v=2.7*m*dt,p=a.g.position;a.gir=Math.atan2(vx,vz);
 if(!vago(p.x,p.z)){const q=pos(...livre(cel(p.x,p.z)));p.x+=(q[0]-p.x)*Math.min(1,dt*10);p.z+=(q[1]-p.z)*Math.min(1,dt*10);return m;}
 const nx=p.x+vx/L*v,nz=p.z+vz/L*v;if(vago(nx,nz)){p.x=nx;p.z=nz;}else if(vago(nx,p.z)&&Math.abs(vx/L)>.2)p.x=nx;else if(vago(p.x,nz)&&Math.abs(vz/L)>.2)p.z=nz;else return .25;return m;}
const GESTOS={cruza:{bE:[-.75,-1.5,.95],bD:[-.75,-1.35,-.95]},relogio:{bE:[-.95,-1.35,.7],cx:.32},coca:{bD:[-2.35,-1.75,-.25],cx:.08},cintura:{bE:[.35,-1.35,1.1],bD:[.35,-1.35,-1.1]},caderno:{bE:[-.75,-1.05,.45],bD:[-.8,-1.2,-.55],cx:.3}},NG=Object.keys(GESTOS);
function gesto(a,dt,parado){if(!parado||a.fala){a.gt=0;a.gp=2+Math.random()*4;return null;}if(a.gt>0){a.gt-=dt;return GESTOS[a.gn];}a.gp=(a.gp??1+Math.random()*7)-dt;if(a.gp<0){a.gn=NG[Math.floor(Math.random()*NG.length)];a.gt=2.4+Math.random()*2.6;a.gp=4+Math.random()*9;}return null;}
function olhar(a){let b=null,m=3.6;const q=Object.values(atores).find(x=>x.fala&&x!==a);if(q&&q.g.position.distanceTo(a.g.position)<7)b=q;else if(a.id!=='eu'&&atores.eu&&(m=atores.eu.g.position.distanceTo(a.g.position))<3.2)b=atores.eu;if(!b)return null;let d=Math.atan2(b.g.position.x-a.g.position.x,b.g.position.z-a.g.position.z)-a.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));return Math.abs(d)>1.7?null:Math.max(-.85,Math.min(.85,d));}
function passo(a,dt,t){const p=a.g.position;let andando=0;
 if(a.id==='eu')andando=empurra(a,dt);
 if(a.rota&&a.rota.length){let falta=0,ax=p.x,az=p.z;for(const r of a.rota){falta+=Math.hypot(r[0]-ax,r[1]-az);ax=r[0];az=r[1];}const q=a.rota[0],dx=q[0]-p.x,dz=q[1]-p.z,d=Math.hypot(dx,dz),cor=a.id==='eu'&&falta>4,s=(a.id==='eu'?(cor?3.6:2.6):a.lento?1.05:1.8)*dt;a.gir=Math.atan2(dx,dz);andando=cor?1.35:a.lento?.62:1;if(d<=s){p.x=q[0];p.z=q[1];a.rota.shift();if(!a.rota.length){a.rota=null;a.fim&&a.fim();}}else{p.x+=dx/d*s;p.z+=dz/d*s;}}
 if(a.ronda)for(const i in atores){const b=atores[i];if(b===a||b.ronda&&b.id<a.id)continue;const ex=p.x-b.g.position.x,ez=p.z-b.g.position.z,e=Math.hypot(ex,ez)||.01;if(e<.95){const f=(.95-e)*3.4*dt/e,X=p.x+(ex-ez)*f,Z=p.z+(ez+ex)*f;if(vago(X,Z)){p.x=X;p.z=Z;}}}
 let dg=a.gir-a.g.rotation.y;dg=Math.atan2(Math.sin(dg),Math.cos(dg));a.g.rotation.y+=dg*Math.min(1,dt*9);
 a.vel+=(andando-a.vel)*Math.min(1,dt*9);a.f+=dt*(4.6+4.2*a.vel)*Math.min(1,a.vel*3);const v=a.vel,s=Math.sin(a.f)*v,co=Math.cos(a.f),u=t+a.des,k=Math.min(1,dt*11),par=v<.08;
 const G=gesto(a,dt,par&&!a.senta),ol=par?olhar(a):null;a.ol=(a.ol||0)+(((ol??Math.sin(u*.5)*.16*(1-Math.min(1,v)))-(a.ol||0))*Math.min(1,dt*5));
 const al={pE:s*.62,pD:-s*.62,jE:.06+Math.max(0,-co)*.95*v,jD:.06+Math.max(0,co)*.95*v,bE:-s*.62,bD:s*.62,cE:-.12-.42*v,cD:-.12-.42*v,yE:0,yD:0,y:Math.abs(co)*.04*v,cx:0,inc:.055*v+(v>1.1?.08:0),bal:par&&!a.senta?Math.sin(u*.55)*.022:0};
 if(a.senta){al.pE=al.pD=-1.45;al.jE=al.jD=1.42;al.y=-.36;al.bE=-.42;al.bD=-.42;al.cE=al.cD=-.85;if(!a.fala&&Math.sin(u*.37)>.1){al.bD=-.62+Math.sin(u*5)*.05;al.yD=-.3+Math.sin(u*7)*.12;al.cx=.14;}}
 if(G){['bE','bD'].forEach(b=>{if(G[b]){al[b]=G[b][0];al['c'+b[1]]=G[b][1];al['y'+b[1]]=G[b][2];}});al.cx=G.cx||0;}
 if(a.re>0){a.re-=dt;if(a.rk==='bom'){al.bD=-1.15;al.cD=-1.75+Math.sin(u*9)*.12;al.cx=Math.sin(u*8)*.1;}else if(a.rk==='mau'){al.cx=.26;a.ol=Math.sin(u*4)*.22;al.bD=al.bE=-.2;al.cD=al.cE=-.35;}else{al.bD=-2.55;al.cD=-.45+Math.sin(u*11)*.35;al.yD=.25;}}
 else if(rot.livre&&nome==='delegacia'&&CASA.has(a.id)&&par&&!a.oi){const e=atores.eu;if(e&&e!==a&&e.vel>.3&&e.g.position.distanceTo(p)<2.4){a.oi=1;a.re=1.5;a.rk='oi';humor(a.id,'Oi!');}}
 if(a.fala){al.bD=-.55+Math.sin(u*2.6)*.4;al.cD=-1+Math.sin(u*3.3)*.45;al.bE=-.25+Math.sin(u*1.9+1)*.25;al.cE=-.7+Math.sin(u*2.4)*.35;al.cx=Math.sin(u*4)*.06;}
 if(a.tel){const q=POSE[a.tel];al.bD=q.bD[0];al.cD=q.bD[1];al.yD=q.bD[2];al.cx=q.cx+Math.sin(u*2.1)*.02;}
 const w=(o,e,x)=>{o.rotation[e]+=(x-o.rotation[e])*k;};w(a.pE,'x',al.pE);w(a.pD,'x',al.pD);w(a.bE,'x',al.bE);w(a.bD,'x',al.bD);w(a.pE.dobra,'x',al.jE);w(a.pD.dobra,'x',al.jD);w(a.bE.dobra,'x',al.cE);w(a.bD.dobra,'x',al.cD);w(a.bE,'y',al.yE);w(a.bD,'y',al.yD);w(a.corpo,'x',al.inc);w(a.corpo,'z',al.bal);w(a.tronco,'y',-s*.16);a.corpo.position.y+=(al.y-a.corpo.position.y)*k;al.cy=a.ol;
 a.tronco.scale.set(1,1+Math.sin(u*1.7)*.008,1+Math.sin(u*1.7)*.02);a.cabeca.rotation.set(al.cx,al.cy,Math.sin(u*.7)*.03);
 a.pisca-=dt;if(a.pisca<0)a.pisca=2+rnd()*4;a.olhos.scale.y=a.pisca<.12?.12:1;a.boca.scale.set(1,a.fala?.9+Math.abs(Math.sin(u*9))*1.3:a.re>0?(a.rk==='mau'?-.7:1.5):1,1);
 if(a.nova)animaNova(a,dt,u);
 if(a.ronda&&!a.rota){a.prox-=dt;if(a.prox<0){a.prox=1+Math.random()*3;a.ri=((a.ri||0)+1)%a.ronda.length;const q=a.ronda[a.ri];anda(a.id,q[0],q[1]).then(()=>{});}}
 if(a.rotina&&!a.rota&&rot.livre){a.prox-=dt;if(a.prox<0){a.prox=9+rnd()*12;const q=a.rotina[Math.floor(rnd()*a.rotina.length)];if(rnd()<.35)humor(a.id,['♪','…','café?','hm…'][Math.floor(rnd()*4)]);else if(q)anda(a.id,q[0],q[1]);}}}
let ult=0,ac=0,parado=false;
function laco(ts){requestAnimationFrame(laco);if(document.hidden||parado||!cena){ult=ts;return;}let dt=(ts-ult)/1000;ult=ts;if(leve){ac+=dt;if(ac<.03)return;dt=ac;ac=0;}const real=dt;dt=Math.min(dt,.06);t0+=dt;desenha(dt);
 if(!leve&&real<.5){quadros++;if(real>.05)lento++;if(quadros>=150){if(lento>95){if(R.getPixelRatio()>1){R.setPixelRatio(1);mede();}else M.aoLento&&M.aoLento();}quadros=lento=0;}}}
function desenha(dt){for(const id in atores)passo(atores[id],dt,t0);camera(dt);{const e=atores.eu,al=e&&rot.livre?1.05:0;if(aro){aro.visible=!!al;if(e)aro.position.set(e.g.position.x,.02,e.g.position.z);}if(e)FURO.uP.value.copy(e.g.position).setY(ESC);FURO.uR.value+=(al-FURO.uR.value)*Math.min(1,dt*6);if(FURO.uR.value<.05)FURO.uR.value=0;}
 if(chuva){const P=chuva.geometry.attributes.position,b=chuva.userData.b;b.forEach((g,i)=>{g[1]-=g[3]*dt;if(g[1]<0)g[1]=9;P.setXYZ(i*2,g[0],g[1],g[2]);P.setXYZ(i*2+1,g[0]+.03,g[1]+.32,g[2]);});P.needsUpdate=true;}
 if(anel.visible){anel.userData.v-=dt;anel.scale.setScalar(1+Math.sin(t0*8)*.1);if(anel.userData.v<0)anel.visible=false;}
 /* a sombra é refeita um quadro sim, outro não: metade do trabalho, sem diferença à vista */
 R.shadowMap.autoUpdate=false;if((vez=!vez))R.shadowMap.needsUpdate=true;R.render(cena,cam);rotulos(dt);}
let vez=false,nq=0;
function mede(){W=cv.clientWidth||innerWidth;H=cv.clientHeight||innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.fov=W<H?60:47;cam.updateProjectionMatrix();}
function modoLeve(b){leve=b;if(!R)return;R.setPixelRatio(leve?1:Math.min(devicePixelRatio||1,1.75));R.shadowMap.enabled=!leve;MT.liso.needsUpdate=MT.cen.needsUpdate=MT.espelho.needsUpdate=MT.gente.needsUpdate=true;if(luzes.s)luzes.s.castShadow=!leve;if(cena)cena.traverse(o=>{if(o.material&&(o.material.map||o.isSkinnedMesh))o.material.needsUpdate=true;});mede();}
/* so=1: só prepara o desenho em segundo plano, para o primeiro retrato não travar a tela */
function retrato(ap,fundo='#2c4a52',n=208,fem=false,corpo=0,so=0){const s=new T.Scene();s.background=new T.Color(fundo);s.add(new T.HemisphereLight('#fff6e6','#8a6a50',.85));const d=new T.DirectionalLight('#ffe3b8',.9);d.position.set(-2,3,4);s.add(d);const e0=ESC;ESC=1;const b=boneco(ap.modelo==='nova'?{...ap,quieta:1}:ap,fem);ESC=e0;s.add(b.g);const e=ap.alt||1,c=new T.PerspectiveCamera(17,1,.1,20);c.position.set(.34,1.64*e,1.42);c.lookAt(0,1.575*e,0);if(corpo){c.fov=25;c.updateProjectionMatrix();c.position.set(4.3*Math.sin(corpo),1.35,4.3*Math.cos(corpo));c.lookAt(0,.88,0);}b.g.updateMatrixWorld(true);
 const rt=new T.WebGLRenderTarget(n,n,{samples:4});rt.texture.encoding=T.sRGBEncoding;const sh=R.shadowMap.enabled;R.setRenderTarget(rt);if(so){R.compile(s,c);R.setRenderTarget(null);rt.dispose();b.g.traverse(o=>o.isMesh&&o.geometry.dispose());return'';}R.render(s,c);const px=new Uint8Array(n*n*4);R.readRenderTargetPixels(rt,0,0,n,n,px);R.setRenderTarget(null);const k=document.createElement('canvas');k.width=k.height=n;const x=k.getContext('2d'),im=x.createImageData(n,n);for(let y=0;y<n;y++)im.data.set(px.subarray((n-1-y)*n*4,(n-y)*n*4),y*n*4);x.putImageData(im,0,0);rt.dispose();if(b.nova)b.nova.fora();else b.g.traverse(o=>o.isMesh&&o.geometry.dispose());return k.toDataURL();}
const M=window.MUNDO={carregaNova,get nova(){return NV.ok?1:NV.erro?-1:0;},para(b){parado=b;},SALAS,reage,ehF:id=>FORMA.includes(id),giro(a){giro=a;tg=0;},inicia(c,l,o={}){cv=c;lab=l;rapido=!!o.rapido;R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.debug.checkShaderErrors=false;R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.06;if(document.fonts&&document.fonts.load)Promise.all([500,600,700].map(p=>document.fonts.load(p+' 40px "Saira Semi Condensed"','Aç'))).then(()=>REFAZ.forEach(f=>f()));R.physicallyCorrectLights=false;R.shadowMap.type=T.PCFSoftShadowMap;cam=new T.PerspectiveCamera(47,1,.12,190);modoLeve(!!o.leve);gestos();addEventListener('resize',mede);new ResizeObserver(mede).observe(cv);requestAnimationFrame(laco);},
 cena:poeCena,seco,clima,poe,tira,segura,anda,vira,humor,foto,volta,ouve,foco,segue,corta,desloca,gira,olha:p=>{orb.po=orb.alvo.po=p<1?1.3:1.4;},zoom,marca,retrato,modoLeve,desenha:(dt=.016)=>{mede();desenha(dt);},corta2:()=>{corta();},
 fala(id){for(const k in atores)atores[k].fala=k===id;},livre(b){rot.livre=b;document.body.classList.toggle('anda',!!b);if(!b)dirv.x=dirv.y=0;},dir(x,y){dirv.x=x;dirv.y=y;},perto(){const e=atores.eu;if(!e)return null;let m=1.7,b=null;alvos.forEach(a=>{const p=posAlvo(a),d=Math.hypot(p.x-e.g.position.x,p.z-e.g.position.z);if(d<m){m=d;b=a;}});return b;},usa(){const b=M.perto();if(b&&aoAlvo)aoAlvo(b.id);return !!b;},anel(x,z){anel.position.set(x,.025,z);anel.visible=true;anel.userData.v=1.2;},aoTocarChao(f){aoChao=f;},aoTocarAlvo(f){aoAlvo=f;},
 get nome(){return nome;},SUB,frente(id){const a=atores[id];if(a)orb.alvo.az=orb.az=a.gir+.22;},atores,onde:id=>atores[id]&&atores[id].g.position,CAB:Object.keys(CAB),alcanca(x,z){const a=atores.eu.g.position,p=caminho(a.x,a.z,x,z).pop();return p?Math.hypot(p[0]-x,p[1]-z):Math.hypot(a.x-x,a.z-z);},set rapido(b){rapido=b;},interno:()=>({divisas,N,R,cam,cena,orb,portais,paredes,K,T,emFoco,ESC}),info:()=>({calls:R.info.render.calls,tri:R.info.render.triangles,leve})};
})();

