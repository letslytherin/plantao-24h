/* ---------- bonecos: peças moldadas (fonte/gente/molda.js) numa malha só, com ossos ---------- */
const mix=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString(T.SRGBColorSpace);
const CAB={curto:1,black:1,cachos:1,coque:1,longo:1,trancas:1,raspado:1,calvo:1};
const PADRAO={pele:'#b97a56',cab:'curto',corCab:'#2b1c16',camisa:'#4f8a8b',calca:'#39485a',sapato:'#2a2320',alt:1,larg:1};
const FORMA='iracema naira samira rosana luzia ivone zuleide iara renata alzira lucia neide celeste pmdan amb1 fig1 fig3 marina tereza joana dalva correg livia selma nilza'.split(' ');
const LETRA={P:['111','101','111','100','100'],M:['10001','11011','10101','10001','10001'],C:['111','100','100','100','111']};
function escreve(l,t,cor,x,y,z,p,ry=0){let w=0;[...t].forEach(c=>w+=LETRA[c][0].length+1);w--;let o=0;[...t].forEach(c=>{LETRA[c].forEach((ln,j)=>[...ln].forEach((v,i)=>{if(v==='1'){const u=(o+i-(w-1)/2)*p;l.add(rbox(p,p,.01,.002),cor,mtx(x+(ry?-u:u),y-j*p,z));}}));o+=LETRA[c][0].length+1;});}
function veste(a){if(a.roupa==='farda')return{...a,camisa:'#6f7f8c',calca:'#56636f',sapato:'#1b2024',saia:'',casaco:'',cracha:'',manga:0,farda:1};if(a.roupa==='colete')return{...a,colete:1};return a;}
let sombraMat=null;const sombraGeo=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
function sombra(){if(!sombraMat){sombraMat=new T.MeshBasicMaterial({map:tela(64,64,(x,w)=>{const g=x.createRadialGradient(w/2,w/2,2,w/2,w/2,w/2);g.addColorStop(0,'#1a1410aa');g.addColorStop(.45,'#1a141050');g.addColorStop(1,'#1a141000');x.fillStyle=g;x.fillRect(0,0,w,w);}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});}const m=new T.Mesh(sombraGeo,sombraMat);m.position.y=.016;m.scale.set(.8,1,.66);m.renderOrder=1;return m;}
const MO=window.MOLDES,RAW=(b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer;})(MO.b),PC={};MO.b=null;
const peca=n=>PC[n]||(PC[n]=(([nv,ni,p,q,e,t])=>({nv,ni,p:new Int16Array(RAW,p,nv*3),n:new Int8Array(RAW,q,nv*3),e:new Uint8Array(RAW,e,nv*6),i:new Uint16Array(RAW,t,ni)}))(MO.m[n]));
/* pele, pano e cabelo no mesmo material: cada ponto diz o que é (pano: 0 pele, 1 tecido, 2 cabelo) */
MT.gente=new T.MeshStandardMaterial({vertexColors:true,roughness:.68,metalness:0});
MT.gente.onBeforeCompile=q=>{q.vertexShader='attribute float pano;varying float vPano;varying vec3 vP0;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPano=pano;vP0=position;');
 q.fragmentShader='varying float vPano;varying vec3 vP0;\nfloat rg(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\nfloat ru(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(rg(i),rg(i+vec3(1,0,0)),f.x),mix(rg(i+vec3(0,1,0)),rg(i+vec3(1,1,0)),f.x),f.y),mix(mix(rg(i+vec3(0,0,1)),rg(i+vec3(1,0,1)),f.x),mix(rg(i+vec3(0,1,1)),rg(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+q.fragmentShader
 .replace('#include <color_fragment>','#include <color_fragment>\nif(vPano>2.5){float cc=ru(vP0*150.)*.6+ru(vP0*310.)*.4;diffuseColor.rgb*=.45+1.1*cc;}else if(vPano>1.5){float an=atan(vP0.x,vP0.z+.02);float fi=ru(vec3(an*46.+sin(vP0.y*26.)*1.3,vP0.y*9.,3.));diffuseColor.rgb*=.62+.85*fi;}else if(vPano>.5){diffuseColor.rgb*=.955+.09*ru(vP0*vec3(420.,420.,420.));}else{diffuseColor.rgb*=.965+.07*ru(vP0*95.);}')
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=vPano>2.5?.95:vPano>1.5?.46:vPano>.5?.9:.56;')
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(vPano>.5&&vPano<1.5){vec3 u=vP0*vec3(15.,10.,15.)+vec3(0.,vP0.x*9.,0.);float e=.09,h=ru(u)+.4*ru(u*2.3);vec3 gr=vec3(ru(u+vec3(e,0,0))+.4*ru((u+vec3(e,0,0))*2.3)-h,ru(u+vec3(0,e,0))+.4*ru((u+vec3(0,e,0))*2.3)-h,ru(u+vec3(0,0,e))+.4*ru((u+vec3(0,0,e))*2.3)-h)/e;normal=normalize(normal-(viewMatrix*vec4(gr,0.)).xyz*.17);}')
 .replace('#include <output_fragment>','float bei=1.-saturate(dot(normalize(vViewPosition),normal));outgoingLight+=diffuseColor.rgb*(vPano<.5?vec3(.10,.035,.02)*bei:vec3(.03))+vec3(.02)*bei*bei*bei;\n#include <output_fragment>');};
const gau=(x,c,l)=>Math.exp(-(((x-c)/l)**2)),arco=(R,r,a)=>cache['a'+[R,r,a]]||(cache['a'+[R,r,a]]=new T.TorusGeometry(R,r,6,14,a).rotateZ(Math.PI/2-a/2)),esp=cache.ep=new T.SphereGeometry(1,12,9);
const fioG=(k,pts,r)=>cache['f'+k]||(cache['f'+k]=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V3(...p))),12,r,6));
const OS=['raiz','corpo','tronco','cabeca','bE','cE','bD','cD','pE','jE','pD','jD','olhos','boca'],PAI=[-1,0,1,2,2,4,2,6,1,8,1,10,3,3];
function boneco(a0,fem){if(a0.modelo==='nova'&&NV.ok)return novo(a0);const a=veste({...PADRAO,...a0});fem=!!(fem||a.fem);const s=fem?'f':'m',L=a.larg,bar=(a.barriga||1)-1,an=MO.a[s],O=MO.o,ox=O.OMB[s],KH=O.KH;
 const lx=x=>x+Math.sign(x)*Math.min(Math.abs(x),.17)*(L-1),HC=O.CAB,hz=n=>HC[2]+an[n]*KH[2];
 const rep=[[0,0,0],[0,0,0],[0,.945,0],[0,1.488,-.008],[lx(-ox),O.OY,-.004],[0,-O.COT,0],[lx(ox),O.OY,-.004],[0,-O.COT,0],[lx(-.083),.90,0],[0,-.438,0],[lx(.083),.90,0],[0,-.438,0],[0,HC[1]+.003,hz('olho')],[0,HC[1]-.0675,hz('boca')]];
 const bs=OS.map((n,i)=>{const b=new T.Bone(),r=rep[i],p=PAI[i];b.name=n;if(p<0||[4,6,8,10].includes(p))b.position.set(...r);else b.position.set(r[0]-(rep[p]?rep[p][0]:0),r[1]-(p===1&&i>=8?0:rep[p][1]),r[2]-rep[p][2]);return b;});PAI.forEach((p,i)=>p>=0&&bs[p].add(bs[i]));bs[4].rotation.z=-O.AB;bs[6].rotation.z=O.AB;
 const P=[],Nn=[],C=[],PN=[],TM=mtx(0,.0497,0,{},1.07,1.1188,1.06),SI=[],SW=[],I=[],c1=new T.Color(),c2=new T.Color();
 const junta=(n,co,tinge,mexe,pa=1)=>{const q=peca(n),b=P.length/3;c1.set(co);for(let i=0;i<q.nv;i++){let x=q.p[i*3]/1e4,y=q.p[i*3+1]/1e4,z=q.p[i*3+2]/1e4;const e=i*6,A=q.e[e]/255,w1=q.e[e+4]/255,w2=q.e[e+5]/255,d=1-A;c2.copy(c1);if(tinge)tinge(x,y,z,c2);
   if(mexe){[x,y,z]=mexe(x,y,z,q.n[i*3]/127,q.n[i*3+1]/127,q.n[i*3+2]/127);}
   if(bar&&z>-.05&&y>.83&&y<1.4)z+=bar*.27*gau(y,1.1,.14)*Math.max(0,1-(x/.18)**2)*Math.min(1,(z+.05)/.1);if(bar&&y>.83&&y<1.4&&Math.abs(x)<.21)x*=1+bar*.5*gau(y,1.08,.15);
   P.push(lx(x),y,z);Nn.push(q.n[i*3]/127,q.n[i*3+1]/127,q.n[i*3+2]/127);C.push(c2.r*(1-d*.8),c2.g*(1-d),c2.b*(1-d*.96));SI.push(q.e[e+1],q.e[e+2],q.e[e+3],0);SW.push(1-w1-w2,w1,w2,0);PN.push(pa);}for(let i=0;i<q.ni;i++)I.push(b+q.i[i]);};
 const solto=(osso,f,pre)=>{if(osso===2)pre=TM;const l=new Lote();f(l);const b=P.length/3;for(let i=0;i<l.p.length;i+=3){v.set(l.p[i],l.p[i+1],l.p[i+2]);if(pre)v.applyMatrix4(pre);if(bar&&osso===2&&v.z>0)v.z+=bar*.27*gau(v.y,1.1,.14)*Math.max(0,1-(v.x/.18)**2);P.push(osso===2?lx(v.x):v.x,v.y,v.z);v.set(l.n[i],l.n[i+1],l.n[i+2]);if(pre)v.transformDirection(pre);Nn.push(v.x,v.y,v.z);C.push(l.c[i],l.c[i+1],l.c[i+2]);SI.push(osso,0,0,0);SW.push(1,0,0,0);PN.push(0);}l.i.forEach(i=>I.push(b+i));};
 const cor2=(h,t)=>(c)=>c.lerp(cor.set(h),t),rosa=cor2('#e2584a',.2),lab=cor2(mix(a.pele,'#b02a40',.6),fem?.62:.24),Hm=mtx(HC[0],HC[1],HC[2],{},...KH);
 /* pele */
 junta('cabeca_'+s,a.pele,(x,y,z,c)=>{const X=Math.abs(x)/KH[0],Y=(y-HC[1])/KH[1];if(z<.045)return;const b=gau(X,.074,.03)*gau(Y,-.046,.026);if(b>.05){cor.set('#e2584a');c.lerp(cor,b*.13*Math.min(1,.25+c1.r*1.2));}const l=Math.max(0,Math.min(1,(1-(X/.043)**2-((Y+.102)/(.0165-.1*X*X*4))**2)*2.2));if(l>.05&&!a.barba){cor.set(mix(a.pele,'#b8304a',.62));c.lerp(cor,l*(fem?.62:.26));}const so=gau(X,.056,.03)*gau(Y,.022,.013);if(so>.1){cor.set(mix(a.pele,'#3a1a14',.5));c.lerp(cor,so*.3);}},null,0);
 junta('mao_'+s,a.pele,null,null,0);if(!a.manga)junta('braco_'+s,a.pele,null,null,0);
 /* cabelo */
 junta(a.cab,a.corCab,(x,y,z,c)=>{const t=.5+.5*Math.sin(x*90+z*60);c.lerp(cor.set('#ffffff'),.035*t);},a.farda&&((x,y,z)=>{const Y=(y-HC[1])/KH[1],k=Math.max(0,Math.min(1,(Y-.03)/.03));if(!k)return[x,y,z];const X=x/KH[0],W=Y-.025,Q=(z-HC[2])/KH[2]+.012,l=Math.hypot(X,W,Q),f=1+(Math.min(l,.134)/l-1)*k;return[X*f*KH[0],HC[1]+(.025+W*f)*KH[1],HC[2]+(Q*f-.012)*KH[2]];}),/black|cachos|raspado|trancas/.test(a.cab)?3:2);if(a.barba)junta('barba',a.barba,null,null,3);if(a.farda)junta('bone','#22303d');
 /* roupa */
 const mg=a.casaco||a.camisa;junta((a.manga&&!a.casaco?'camisalonga_':'camisa_')+s,a.camisa,null,(a.casaco||a.colete||a.farda)&&((x,y,z,nx,ny,nz)=>{const d=.014*Math.min(1,Math.max(0,(Math.abs(x)-.045)/.03))*(a.casaco||Math.abs(x)<.16?1:0);return[x-nx*d,y-ny*d,z-nz*d];}));if(a.casaco)junta((a.jaleco?'jaleco_':'casaco_')+s,a.casaco);if(a.colete)junta('colete_'+s,'#20282e');if(a.farda)junta('colete_'+s,'#2b3a4a');
 if(a.saia){junta('pernas_f',a.pele,null,null,0);junta('saia_f',a.saia);}else junta('calca_'+s,a.calca);
 {const so=mix(a.sapato,'#ffffff',.16);junta(a.farda?'bota':'sapato',a.sapato,(x,y,z,c)=>{if(y<.02)c.set(so);},null,0);}
 /* rosto: olhos, sobrancelhas, boca */
 const iris={'#f0c9ab':'#4f7a5c','#e6b792':'#6b4a26','#e0ad86':'#54687a'}[a.pele]||'#4a2a16',zo=an.olho,cil1='#1a100d';
 const palp=cache.pal||(cache.pal=new T.SphereGeometry(1,18,8,0,Math.PI*2,0,Math.PI*.5)),pc=mix(a.pele,'#5a2a1c',.16);
 solto(12,l=>[-1,1].forEach(k=>{const ry=k*.3,x=k*.056;l.add(esp,'#f1ece4',mtx(x,.0015,zo-.0085,{ry},.0265,.0125,.0135));l.add(esp,iris,mtx(x-k*.001,.002,zo+.0022,{ry:ry*.7},.0112,.0108,.0036));l.add(esp,'#0b0605',mtx(x-k*.001,.002,zo+.0046,{ry:ry*.7},.0054,.0052,.0018));l.add(esp,'#ffffff',mtx(x+.0035,.0058,zo+.0062,{},.0022,.0021,.0008));
  l.add(palp,pc,mtx(x,.0035,zo-.0098,{ry,rx:-.36,rz:-k*.07},.0295,.0135,.0168));l.add(palp,pc,mtx(x,-.0045,zo-.0105,{ry,rx:Math.PI+.3,rz:k*.04},.0285,.0092,.0152));
  l.add(arco(.0285,fem?.0024:.0015,2.3),cil1,mtx(x,-.0085,zo+.0042,{ry,rz:-k*.09,rx:-.2},.98,.72,1));}),Hm);
 solto(3,l=>{const cs=a.corSob||mix(a.corCab,'#1a100c',.4);[-1,1].forEach(k=>l.add(fioG('s'+s+k,an.cenho.map(p=>[p[0]*k,p[1],p[2]]),fem?.0028:.0045),cs,mtx(0,0,-.0004)));
  if(a.barba){[-1,1].forEach(k=>l.add(esf,a.barba,mtx(k*.021,-.079,.139,{rz:-k*.26,ry:k*.35},.027,.0085,.0095)));}
  if(a.oculos){[-1,1].forEach(k=>{l.add(arco(.036,.0026,6.283),a.oculos,mtx(k*.058,-.003,zo+.017,{ry:k*.2},1.05,.86,1));l.add(rbox(.006,.007,.13,.002),a.oculos,mtx(k*.121,.008,zo-.06,{ry:-k*.36}));});l.add(arco(.021,.0024,1.9),a.oculos,mtx(0,-.012,zo+.026));}
  if(a.brinco)[-1,1].forEach(k=>{l.add(esp,a.brinco,mtx(k*.153,-.052,-.008,{},.0095,.0095,.0095));l.add(esp,a.brinco,mtx(k*.154,-.071,-.008,{},.007,.012,.007));});
  if(a.implante){l.add(cil(.024,.024,.012,16),'#e9f1f2',mtx(.158,.062,-.058,{rz:Math.PI/2}));l.add(rbox(.012,.05,.02,.005),'#4f8a8b',mtx(.163,.004,-.034));}
  if(a.farda)l.add(cil(.016,.016,.008,16),'#e2b04b',mtx(0,.108,.1535,{rx:1.3}));},Hm);
 {const zb=an.boca+(a.barba?.0065:.0008),zl=an.bocal+(a.barba?.0085:.0004),r=(x,y)=>[x,y,zb-(zb-zl)*(x/.036)**2],w=.037;solto(13,l=>{l.add(fioG('b'+s+(a.barba?1:0),[r(-w,.0035),r(-w*.55,.0002),r(0,-.0022),r(w*.55,.0002),r(w,.0035)],.0016),mix(a.pele,'#4a0f14',.78),mtx(0,-.0995,0));},Hm);}
 /* detalhes da roupa */
 solto(2,l=>{const gola=a.farda?a.camisa:a.gola||mix(a.camisa,'#ffffff',a.casaco?.1:.22);l.add(cache.go||(cache.go=new T.TorusGeometry(.0655,.0068,8,30).rotateX(Math.PI/2+.3)),gola,mtx(0,1.258,.002,{},fem?.93:1.08,1,fem?.92:1.02));
  const zf=y=>(fem?[.109,.121,.09]:[.106,.118,.096])[y>1.14?2:y>1.03?1:0]+(a.casaco?.004:0);
  if(a.casaco&&!a.jaleco)[.86,.95].forEach(y=>l.add(esp,mix(a.casaco,'#000000',.4),mtx(.03,y,zf(.9)+.022,{},.0085,.0085,.004)));
  if(a.cracha&&!a.colete&&!a.farda){const c=a.cracha===1?'#22313a':a.cracha,z=a.casaco?.006:0;[-1,1].forEach(k=>l.add(fioG('c'+s+k+z,[[k*.056,1.262,.05],[k*.046,1.205,fem?.088:.092],[k*.03,1.12,fem?.127:.121],[k*.012,1.05,fem?.127:.118],[0,1.02,fem?.122:.115]],.0036),c,mtx(0,0,z)));l.add(rbox(.062,.082,.008,.006),'#fffaf0',mtx(0,.978,(fem?.113:.114)+z));l.add(rbox(.062,.018,.01,.004),'#14555f',mtx(0,1.009,(fem?.114:.115)+z));l.add(esp,a.pele,mtx(0,.985,(fem?.118:.119)+z,{},.0125,.0145,.003));}
  if(a.colete||a.farda){const z=fem?.152:.147,o='#f0c23f';if(a.colete){escreve(l,'PC',o,.07,1.17,z-.022,.0095);escreve(l,'PC',o,0,1.14,-(fem?.122:.134),.021,1);}else{escreve(l,'PM','#f6ead2',0,1.165,z-.012,.0115);escreve(l,'PM','#f6ead2',0,1.14,-(fem?.122:.134),.018,1);}
   [-1,1].forEach(k=>{l.add(rbox(.072,.078,.03,.01),a.farda?'#22303d':'#161c21',mtx(k*.072,.985,z-.008,{ry:k*.18}));l.add(rbox(.074,.02,.034,.007),a.farda?'#1a2630':'#0f1417',mtx(k*.072,1.018,z-.007,{ry:k*.18}));});}
  if(a.farda){const c=cache.ci||(cache.ci=new T.CylinderGeometry(1,1,.042,28,1,true));l.add(c,'#171b1f',mtx(0,.815,0,{},fem?.171:.164,1,fem?.124:.121));l.add(rbox(.045,.036,.012,.005),'#d9c27a',mtx(0,.815,fem?.124:.121));}});
 if(a.farda)[-1,1].forEach(k=>solto(k<0?4:6,l=>{l.add(rbox(.012,.06,.05,.006),'#e2b04b',mtx(k*.053,-.1,0));l.add(rbox(.015,.042,.034,.005),'#2b3a4a',mtx(k*.053,-.1,0));},mtx(rep[k<0?4:6][0],O.OY,0,{rz:k*O.AB})));
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));geo.setAttribute('color',new T.Float32BufferAttribute(C,3));geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(SI,4));geo.setAttribute('skinWeight',new T.Float32BufferAttribute(SW,4));geo.setAttribute('pano',new T.Float32BufferAttribute(PN,1));geo.setIndex(I);
 const g=new T.Group(),o=new T.SkinnedMesh(geo,MT.gente);o.add(bs[0]);o.updateMatrixWorld(true);o.bind(new T.Skeleton(bs),new T.Matrix4());o.frustumCulled=false;o.castShadow=o.receiveShadow=true;g.add(o,sombra());g.scale.setScalar(a.alt*ESC);
 const [,corpo,tronco,cabeca,bE,cE,bD,cD,pE,jE,pD,jD,olhos,boca]=bs;bE.rotation.z=-.11;bD.rotation.z=.11;bE.dobra=cE;bD.dobra=cD;pE.dobra=jE;pD.dobra=jD;
 return{g,corpo,tronco,cabeca,olhos,boca,bE,bD,pE,pD,ap:a0,f:0,vel:0,gir:0,senta:false,fala:false,rota:null,pisca:rnd()*4,des:rnd()*9};}
function poe(id,ap,x,z,gr=0,o={}){let a=atores[id];if(!a){a=atores[id]=boneco(ap||(window.ELENCO[id]||{}).ap||{},FORMA.includes(id));a.id=id;cena.add(a.g);}a.rota&&a.fim&&a.fim();a.rota=null;a.g.position.set(x,0,z);a.gir=gr*Math.PI/180;a.g.rotation.y=a.gir;a.senta=!!o.senta;a.rotina=o.rotina||null;a.ronda=o.ronda||null;a.lento=!!o.ronda;a.ri=o.ri||0;a.prox=o.ronda?.2:4+rnd()*8;return a;}
/* aparelho na mão direita: 'fone' vai ao ouvido, 'ht' vai à frente da boca */
const POSE={fone:{bD:[-1.5,-2.3,-.12],cx:.05},ht:{bD:[-.95,-2.05,-.62],cx:.12}};
function segura(id,t){const a=atores[id];if(!a)return;if(a.apar){(a.nova?a.apar.parent:a.apar).removeFromParent();a.apar.traverse(o=>o.isMesh&&(o.geometry.dispose(),o.material.dispose()));a.apar=null;}a.tel=t||null;if(!t)return;
 const g=new T.Group(),p=(w,h,d,c,x,y,z,e)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:c,emissive:e||'#000000'}));m.position.set(x,y,z);g.add(m);};
 if(t==='fone'){p(.05,.2,.036,'#1d2a33',0,0,0);p(.062,.05,.056,'#1d2a33',-.02,.085,0);p(.062,.05,.056,'#1d2a33',-.02,-.085,0);}
 else{p(.062,.13,.04,'#20282e',0,0,0);p(.012,.11,.012,'#0e1316',.02,.115,0);p(.044,.03,.006,'#8fe0b0',0,.03,.022,'#2f7a50');p(.044,.045,.006,'#39454d',0,-.03,.022);}
 g.position.set(...(t==='fone'?[-.03,-.33,0]:[0,-.33,.05]));g.rotation.set(...(t==='fone'?[.25,0,0]:[2.6,0,0]));if(a.nova)a.nova.pega(g,t);else a.bD.dobra.add(g);a.apar=g;}
function tira(id){const a=atores[id];if(!a)return;a.fim&&a.fim();cena.remove(a.g);if(a.nova)a.nova.fora();else a.g.traverse(o=>o.isMesh&&o.geometry.dispose());delete atores[id];const b=document.getElementById('hum-'+id);b&&b.remove();}
function anda(id,x,z,exato){const a=atores[id];if(!a)return Promise.resolve();a.fim&&a.fim();a.senta=false;if(rapido){const c=caminho(a.g.position.x,a.g.position.z,x,z).pop();if(c)a.g.position.set(c[0],0,c[1]);return Promise.resolve();}
 a.rota=caminho(a.g.position.x,a.g.position.z,x,z);if(exato)a.rota.push([x,z]);return new Promise(r=>{let feito=false;a.fim=()=>{if(feito)return;feito=true;a.fim=null;clearTimeout(tm);r();};const tm=setTimeout(()=>{const u=a.rota&&a.rota[a.rota.length-1];if(u)a.g.position.set(u[0],0,u[1]);a.rota=null;a.fim&&a.fim();},a.lento?30000:12000);if(!a.rota.length)a.fim();});}
function vira(id,o){const a=atores[id],b=atores[o];if(a&&b&&a!==b&&!a.senta)a.gir=Math.atan2(b.g.position.x-a.g.position.x,b.g.position.z-a.g.position.z);}
/* quem está por perto, de pé, se volta para quem fala */
function ouve(id){const a=atores[id];if(a)Object.values(atores).forEach(b=>{if(b===a||b.senta||b.rota||b.ronda)return;const dx=a.g.position.x-b.g.position.x,dz=a.g.position.z-b.g.position.z;if(Math.hypot(dx,dz)<3.2&&Math.abs(volta1(Math.atan2(dx,dz)-b.gir))>1.3)b.gir=Math.atan2(dx,dz);});}
function humor(id,s){const a=atores[id];if(!a||rapido)return;let e=document.getElementById('hum-'+id);if(!e){e=document.createElement('i');e.id='hum-'+id;e.className='hum';lab.appendChild(e);}e.textContent=s;a.hum=2.6;}
const foto=()=>({n:nome,h:hora,a:Object.values(atores).map(a=>({id:a.id,ap:a.ap,x:a.g.position.x,z:a.g.position.z,gr:a.gir*180/Math.PI,o:{senta:a.senta,rotina:a.rotina,ronda:a.ronda,ri:a.ri}}))});
function volta(f){poeCena(f.n,f.h);Object.keys(atores).forEach(i=>{if(!f.a.some(a=>a.id===i))tira(i);});f.a.forEach(a=>poe(a.id,a.ap,a.x,a.z,a.gr,a.o));}

