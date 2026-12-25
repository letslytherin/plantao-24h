/* Esculpe as pessoas do Plantão 24h por fórmula (campos de distância) e grava as peças prontas em jogo/moldes.js.
   node molda.js            Formas próprias, feitas do zero. Unidade: metro; pessoa olhando para +z; braços abertos em A. */
const fs=require('fs'),path=require('path');
const {hypot,min,max,abs,sin,cos,atan2,sqrt,exp}=Math,cl=(x,a=0,b=1)=>min(b,max(a,x)),ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t);};
const un=(a,b,k)=>{if(!k)return min(a,b);const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25;},ti=(a,b,k)=>-un(-a,b,k||0),it=(a,b,k)=>-un(-a,-b,k||0);
const el=(p,c,r)=>{const x=p[0]-c[0],y=p[1]-c[1],z=p[2]-c[2],k=hypot(x/r[0],y/r[1],z/r[2]);if(k<1e-6)return -min(...r);return k*(k-1)/hypot(x/(r[0]*r[0]),y/(r[1]*r[1]),z/(r[2]*r[2]));};
const elr=(p,c,r,a)=>{const x=p[0]-c[0],y=p[1]-c[1],s=sin(-a),o=cos(-a);return el([c[0]+x*o-y*s,c[1]+x*s+y*o,p[2]],c,r);};
const cap=(p,a,b,ra,rb=ra)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],q=[p[0]-a[0],p[1]-a[1],p[2]-a[2]],t=cl((q[0]*d[0]+q[1]*d[1]+q[2]*d[2])/(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]));return hypot(q[0]-d[0]*t,q[1]-d[1]*t,q[2]-d[2]*t)-(ra+(rb-ra)*t);};
const cx=(p,c,h,r)=>{const q=[0,1,2].map(i=>abs(p[i]-c[i])-h[i]+r);return hypot(max(q[0],0),max(q[1],0),max(q[2],0))+min(max(...q),0)-r;};
/* esqueleto de repouso */
const AB=.75,OMB={m:.178,f:.152},OY=1.375,COT=.285,CAB=[0,1.612,.014],KH=[.56,.665,.62];
/* proporção real: as roupas são desenhadas num corpo de referência; W leva o ponto do corpo real para ele */
const OMO={m:.178,f:.156},wy=y=>y<.90?y*.8444:.76+(y-.90)*.8938,W=p=>[p[0]/1.07,wy(p[1]),p[2]/1.06];
const TR={m:[[.6,.13,.1,0],[.70,.14,.104,-.004],[.80,.15,.108,-.004],[.89,.141,.1,0],[.98,.139,.099,.002],[1.08,.157,.109,.004],[1.16,.163,.103,-.002],[1.22,.128,.082,-.008],[1.265,.075,.062,-.01],[1.33,.056,.056,-.006]],
 f:[[.6,.135,.1,0],[.70,.146,.108,-.006],[.79,.157,.111,-.006],[.88,.131,.096,0],[.965,.115,.088,.002],[1.065,.134,.109,.012],[1.15,.139,.093,.002],[1.215,.108,.075,-.008],[1.26,.062,.054,-.008],[1.33,.047,.047,-.004]]};
function perfil(T,y){let i=1;while(i<T.length-1&&T[i][0]<y)i++;const A=T[i-1],B=T[i],P=T[max(0,i-2)],Q=T[min(T.length-1,i+1)],t=cl((y-A[0])/(B[0]-A[0])),t2=t*t,t3=t2*t;return [1,2,3].map(j=>.5*(2*A[j]+(B[j]-P[j])*t+(2*P[j]-5*A[j]+4*B[j]-Q[j])*t2+(3*A[j]-P[j]-3*B[j]+Q[j])*t3));}
const tor=(p,s,e=0)=>{const [a,b,c]=perfil(TR[s],p[1]),z=p[2]-c;return (((abs(p[0])/a)**2.3+(abs(z)/b)**2.3)**(1/2.3)-1)*min(a,b)*.97-e;};
/* braço: u ao longo do braço, w para fora, z para a frente */
const bra=(p,s)=>{const x=abs(p[0])-OMB[s],y=p[1]-OY;return [x*sin(AB)-y*cos(AB),x*cos(AB)+y*sin(AB),p[2]+.004];};
const br=(p,s,ra,rb,ini,fim)=>{const q=bra(p,s),t=cl((q[0]-ini)/(fim-ini));return hypot(q[1],q[2]-(q[0]>COT?(q[0]-COT)*.06:0),q[0]<ini?q[0]-ini:0)-(ra+(rb-ra)*t);};
const manga=(p,s,fim,e)=>{const g=s==='f'?.9:1,d=br(p,s,(.057+e)*g,(fim>.3?.036:.054)*g+e,.0,fim);return it(d,bra(p,s)[0]-fim,.02);};
/* ---- cabeça (coordenadas a partir do centro) ---- */
const H=p=>[p[0]/KH[0],(p[1]-CAB[1])/KH[1],(p[2]-CAB[2])/KH[2]],esp=p=>[abs(p[0]),p[1],p[2]];
const cran=(q,e=0)=>el(q,[0,.026,-.012],[.142+e,.142+e,.152+e]);
function rosto(q,s){const m=s==='m',a=esp(q);let d=cran(q);
 d=un(d,el(q,[0,-.066,.024],m?[.113,.108,.11]:[.102,.106,.106]),.07);d=un(d,el(q,[0,-.142,.086],m?[.043,.03,.04]:[.031,.028,.036]),.05);
 d=un(d,el(a,[.07,-.04,.082],[.038,.034,.034]),.04);d=ti(d,el(a,[.058,.004,.176],[.038,.026,.034]),.04);d=un(d,el(a,[.05,.043,.114],m?[.046,.013,.02]:[.044,.01,.013]),.035);
 d=un(d,cap(q,[0,.016,.133],[0,-.046,.153],.0085,.0135),.022);d=un(d,el(q,[0,-.054,.157],[.0175,.0135,.0165]),.014);d=un(d,el(a,[.0205,-.058,.143],[.0115,.0105,.0125]),.012);
 d=un(d,el(q,[0,-.104,.112],[.05,.03,.026]),.03);
 d=un(d,el(a,[.013,-.0945,.1335],m?[.029,.0062,.011]:[.029,.0075,.012]),.008);d=un(d,el(q,[0,-.1105,.1315],m?[.031,.0085,.0125]:[.031,.0098,.0135]),.008);
 let o=el(a,[.146,-.018,-.016],[.016,.04,.026]);o=ti(o,el(a,[.163,-.014,-.006],[.009,.024,.014]),.008);return un(d,o,.014);}
const cabeca=s=>p=>{const q=H(p),w=W(p);let d=rosto(q,s)*.6;d=un(d,cap(p,[0,1.36,-.034],[0,1.56,-.014],s==='m'?.057:.047,s==='m'?.05:.041),.026);const t=max(tor(w,s,-.006),1.13-w[1],w[1]-1.3);return un(d,t,.045);};
/* ---- cabelos ---- */
const face=(q,b=0,l=.112)=>el(q,[0,-.05+b,.175],[l,.135,.15]);
const fio=(q,n,a,i=0)=>a*sin(n*atan2(q[0],q[2]+.35)+i*q[1]+3*sin(q[1]*19));
const mecha=(q,n,a)=>a*sin(n*q[0]+9*sin(q[2]*17)+14*q[1]);
const casco=(q,e,y0=-.075,b=0,l)=>{let d=cran(q,e);d=ti(d,face(q,b,l),.03);const c=y0+ss(-.02,.1,q[2])*.09;return it(d,c-q[1],.03);};
const CABELO={
curto:q=>{let d=casco(q,.018,-.082,.006);d=un(d,elr(q,[-.05,.143,.07],[.1,.042,.075],.22),.03);d=un(d,elr(q,[.065,.13,.072],[.068,.036,.066],-.45),.022);d=un(d,elr(q,[-.02,.16,.0],[.105,.036,.1],.05),.03);return d+mecha(q,52,.0036);},
black:q=>{const f=.011*sin(q[0]*42+1)*sin(q[1]*44)*sin(q[2]*40+.7);let d=el(q,[0,.082,-.035],[.206,.168,.195]);d=ti(d,el(q,[0,-.055,.18],[.118,.15,.155]),.03);d=it(d,-.085-q[1]+ss(0,.1,q[2])*.06,.04);return d+f;},
cachos:q=>{let d=casco(q,.02,-.09,.006);for(let i=0;i<17;i++){const a=1.02+i*.265,x=sin(a),z=cos(a);[[.16,.085,.052],[.176,.01,.055],[.172,-.07,.056],[.15,-.142,.05]].forEach((r,j)=>{if(z>.15&&j>0&&abs(x)<.97)return;if(z>.0&&j===3&&abs(x)<.8)return;const o=a+j*.13;d=un(d,el(q,[sin(o)*r[0],r[1],cos(o)*r[0]-.02],[r[2],r[2],r[2]*.95]),.014);});}
 [[-.1,.142,.075],[-.035,.158,.095],[.04,.155,.095],[.105,.135,.07],[0,.185,.02],[-.08,.175,-.01],[.085,.175,-.01]].forEach(c=>d=un(d,el(q,c,[.052,.044,.05]),.012));return ti(d,face(q,-.012,.098),.012);},
coque:q=>{let d=casco(q,.014,-.09,.012);d=un(d,elr(q,[-.045,.125,.085],[.088,.032,.052],.38),.03);d=un(d,elr(q,[.055,.122,.084],[.08,.03,.05],-.45),.03);d+=.0026*sin(20*atan2(q[0],q[1]+.12));let b=el(q,[0,.18,-.118],[.07,.066,.066]);b+=.004*sin(9*atan2(q[1]-.18,q[0])+30*q[2]);return un(d,b,.012);},
longo:q=>{const a=esp(q);let d=casco(q,.02,-.09,.008,.104);d=un(d,elr(q,[-.05,.136,.082],[.1,.036,.06],.36),.03);d=un(d,elr(q,[.07,.126,.078],[.075,.034,.058],-.55),.02);
 d=un(d,el(q,[0,-.115,-.085],[.158,.2,.072]),.05);d=un(d,cap(a,[.142,.04,.02],[.142,-.21,.012],.036,.03),.035);d=un(d,cap(a,[.09,-.1,-.08],[.085,-.3,-.07],.055,.035),.05);return d+.0034*sin(34*atan2(q[0],.34-q[2])+1.2*sin(q[1]*9));},
trancas:q=>{const a=esp(q);let d=casco(q,.014,-.09,.01)+.0065*abs(sin(q[0]*62))-.003;for(let i=0;i<13;i++){const g=1.62+i*.253,x=sin(g)*.158,z=cos(g)*.148-.022,f=-.27-.05*((i*5)%3)/2,r=.0205+.0042*sin(q[1]*95+i);d=un(d,cap(q,[x*.94,.03,z],[x*1.03,f,z*.96-.004],r,r*.82),.008);}return d;},
raspado:q=>it(ti(cran(q,.0045),face(q,.012,.116),.012),-.06-q[1]+ss(-.03,.08,q[2])*.1,.012),
calvo:q=>{const a=esp(q);let d=cran(q,.02);d=it(d,q[1]-.03+ss(-.1,.05,q[2])*.03,.02);d=it(d,-.085-q[1],.02);d=it(d,q[2]-.012,.02);return d+mecha(q,60,.003);}};
const barba=q=>{let d=rosto(q,'m')-.0095;d=it(d,q[1]+.066+ss(.045,.115,abs(q[0]))*-.03,.02);d=it(d,-q[2]+.005,.02);d=it(d,-.17-q[1],.01);d=ti(d,el(q,[0,-.084,.15],[.036,.015,.04]),.014);return d+mecha(q,80,.0022);};
/* ---- roupas ---- */
const gola=p=>el(p,[0,1.305,.03],[.079,.066,.078]);
const camisa=(s,fim)=>p=>{const w=W(p);let d=tor(w,s,.0095);d=it(d,.785-w[1],.03);d=it(d,w[1]-1.29,.02);d=un(d,manga(p,s,fim,0),.05);return ti(d,gola(w),.03)+.0024*sin(w[1]*55+p[0]*20)*ss(.98,.86,w[1])+.0016*sin(p[0]*38+p[1]*24)*sin(p[1]*31-p[0]*9);};
const casaco=(s,y0,e=.026)=>p0=>{const p=W(p0);const b=ss(.95,y0,p[1])*(y0<.6?.03:.012);let t=tor([p[0],max(p[1],.62),p[2]],s,e+b);t=it(t,y0-p[1],.03);t=it(t,p[1]-1.285,.02);let d=un(t,manga(p0,s,.53,.008),.05)+.0018*sin(p0[0]*34+p0[1]*22)*sin(p0[1]*27-p0[0]*8);d=ti(d,el(p,[0,1.315,.02],[.083,.07,.09]),.03);
 const ab=.012+ss(.98,1.25,p[1])*.062+ss(.9,y0,p[1])*.035;return ti(d,max(abs(p[0])-ab,.0-p[2]),.03);};
const colete=s=>p0=>{const p=W(p0);let d=tor(p,s,.028);d=it(d,.865-p[1],.034);d=it(d,p[1]-1.262,.016);d=ti(d,el(esp(p),[OMO[s]+.028,1.15,0],[.055,.105,.2]),.02);return ti(d,el(p,[0,1.32,.03],[.09,.09,.1]),.016);};
const perna=(a,ra,rj,rt,fim)=>un(cap(a,[.076,.74,-.002],[.079,.39,.004],ra,rj),cap(a,[.079,.39,.004],[.08,fim,-.008],rj,rt),.02);
const calca=s=>p0=>{const p=W(p0),a=esp(p);let l=perna(a,.077,.06,.05,.09);const q=it(tor([p[0],max(p[1],.68),p[2]],s,.002-.012*ss(.79,.84,p[1])),.715-p[1],.05);let d=un(l,q,.045);d=it(d,.07-p[1],.006);return it(d,p[1]-.87,.02)+.002*sin(p[1]*60)*(ss(.5,.42,p[1])*ss(.3,.36,p[1])+ss(.2,.1,p[1]));};
const pernas=s=>p0=>{const p=W(p0);return it(it(perna(esp(p),.066,.049,.032,.05),p[1]-.66,.01),.04-p[1],.004);};
const saia=s=>p0=>{const p=W(p0),y=p[1],t=ss(.86,.44,y),[a,b,c]=perfil(TR[s],max(y,.79)),A=a+.004-.012*ss(.79,.84,y)+t*.036,B=b+.005-.012*ss(.79,.84,y)+t*.05,g=atan2(p[0],p[2]);let d=(hypot(p[0]/A,(p[2]-c)/B)-1)*min(A,B)+.004*sin(g*11)*t;d=it(d,.415-y,.03);return it(d,y-.87,.02);};
const antebraco=(s,ini)=>p=>{const q=bra(p,s),g=s==='f'?.86:1;return it(it(br(p,s,.045*g,.0285*g,ini,.545),ini-q[0],.006),q[0]-.548,.004);};
const mao=s=>p=>{const g=s==='f'?1:1.13,o=bra(p,s),q=[(o[0]-.535)/g,o[1]/g,(o[2]-.014)/g];let d=cap(q,[-.03,0,0],[.02,0,0],.027,.03);d=un(d,el(q,[.035,-.003,0],[.04,.0165,.034]),.02);
 for(let i=0;i<4;i++){const z=.026-i*.0172,L=[.036,.043,.04,.03][i];d=un(d,un(cap(q,[.06,-.002,z],[.06+L*.55,-.006,z*.95],.0092),cap(q,[.06+L*.55,-.006,z*.95],[.06+L,-.017,z*.9],.0092,.0078),.004),.005);}
 return un(d,un(cap(q,[.014,-.004,.024],[.04,-.012,.046],.0115,.0105),cap(q,[.04,-.012,.046],[.066,-.018,.05],.0102,.0086),.004),.012)*g;};
const sapato=p0=>{const p=W(p0),a=esp(p),x=a[0]-.082;let d=el(a,[.082,.04,-.012],[.043,.05,.062]);d=un(d,el(a,[.084,.034,.075],[.044,.036,.075]),.05);d=un(d,cap(a,[.08,.05,-.014],[.08,.1,-.01],.04,.042),.02);d=un(d,cx(a,[.083,.012,.035],[.045,.013,.112],.012),.01);d=it(d,p[1]-.108,.006);return it(d,-p[1],.002);};
const bota=p0=>{const p=W(p0);return it(un(sapato(p0),cap(esp(p),[.08,.09,-.01],[.079,.25,-.002],.052,.06),.02),p[1]-.25,.01);};
/* boné e quepe */
const bone=q=>{let d=el(q,[0,.075,-.012],[.166,.128,.172]);d=it(d,.062-q[1]+q[2]*.06,.008);const g=el(q,[0,.058,.135],[.112,.0125,.112]);return un(d,it(g,.06-q[2],.01),.008);};
const cb=f=>p=>f(H(p))*.6;
/* ---- ossos: raiz corpo tronco cabeca bE cE bD cD pE jE pD jD ---- */
const PB={bra:(p,s)=>{const [u,pp]=bra(p,s),e=p[0]<0,w=ss(-.035,.085,u)*ss(.06,.13,abs(p[0]))*(u>.16?ss(-.12,-.07,pp):ss(-.13,-.06,pp)),c=ss(COT-.045,COT+.045,u);return [2,e?4:6,e?5:7,w*(1-c),w*c];},
 per:p0=>{const p=W(p0),e=p[0]<0,w=ss(.8,.66,p[1]),j=ss(.44,.34,p[1]);return [1,e?8:10,e?9:11,w*(1-j),w*j];},
 sai:p0=>{const p=W(p0),w=ss(.82,.62,p[1])*.92,d=ss(-.09,.09,p[0]);return [1,8,10,w*(1-d),w*d];},cab:p=>{const w=ss(1.45,1.545,p[1]);return [2,3,3,w,0];},so:i=>()=>[i,i,i,0,0],jal:(p,s)=>{const y=wy(p[1]);if(abs(p[0])>.18&&y>.8||y>.86)return PB.bra(p,s);return PB.sai(p);}};
const BX={cab:[[-.2,1.3,-.2],[.2,1.76,.19]],chap:[[-.18,1.3,-.2],[.18,1.87,.17]],tro:[[-.74,.88,-.19],[.74,1.52,.19]],bai:[[-.27,-.01,-.21],[.27,1.07,.25]],pe:[[-.17,-.01,-.1],[.17,.32,.21]]};
const P={};
for(const s of 'mf'){const k=(n,f,b,c,w)=>P[n+'_'+s]=[f,BX[b],c,q=>w(q,s),s];
 k('cabeca',cabeca(s),'cab',.0073,PB.cab);k('camisa',camisa(s,.205),'tro',.0165,PB.bra);k('camisalonga',camisa(s,.53),'tro',.0165,PB.bra);k('casaco',casaco(s,.735),'tro',.0165,PB.jal);P['casaco_'+s][1]=[[-.74,.8,-.2],[.74,1.52,.2]];k('jaleco',casaco(s,.46,.028),'tro',.018,PB.jal);P['jaleco_'+s][1]=[[-.74,.48,-.23],[.74,1.52,.23]];
 k('colete',colete(s),'tro',.0165,PB.so(2));k('calca',calca(s),'bai',.0175,PB.per);k('braco',antebraco(s,.17),'tro',.0145,PB.bra);k('mao',mao(s),'tro',.0092,PB.bra);}
P.saia_f=[saia('f'),BX.bai,.018,PB.sai,'f'];P.pernas_f=[pernas('f'),BX.bai,.0155,PB.per,'f'];P.sapato=[sapato,BX.pe,.0125,PB.per,'m'];P.bota=[bota,BX.pe,.0125,PB.per,'m'];
for(const c in CABELO)P[c]=[cb(CABELO[c]),BX.chap,c==='trancas'?.0078:.0086,PB.so(3),'m'];P.barba=[cb(barba),BX.cab,.0074,PB.so(3),'m'];P.bone=[cb(bone),BX.chap,.0086,PB.so(3),'m'];
/* ---- superfície: "surface nets", com cada ponto puxado para a casca exata ---- */
function malha([f,[A,B],h0,peso,s],esc=1.27){const h=h0*esc;const n=[0,1,2].map(i=>Math.ceil((B[i]-A[i])/h)+2),X=n[0],Y=n[1],Z=n[2],V=new Float32Array(X*Y*Z),id=(i,j,k)=>i+X*(j+Y*k);
 for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)V[id(i,j,k)]=f([A[0]+(i-.5)*h+1e-5,A[1]+(j-.5)*h,A[2]+(k-.5)*h]);
 const vi=new Int32Array(X*Y*Z).fill(-1),pos=[],nor=[],ao=[],pw=[],ix=[],e=.0012,gr=p=>{const g=[0,1,2].map(i=>{const a=[...p],b=[...p];a[i]+=e;b[i]-=e;return f(a)-f(b);}),l=hypot(...g)||1;return [g[0]/l,g[1]/l,g[2]/l,l/(2*e)];};
 for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){let c=0,s0=[0,0,0],m=0;const w=[];for(let q=0;q<8;q++){w[q]=V[id(i+(q&1),j+(q>>1&1),k+(q>>2))];if(w[q]<0)m|=1<<q;}if(!m||m===255)continue;
  for(let q=0;q<8;q++)for(const b of [1,2,4])if(!(q&b)){const r=q|b;if((w[q]<0)!==(w[r]<0)){const t=w[q]/(w[q]-w[r]);s0[0]+=(q&1)+(b===1?t:0);s0[1]+=(q>>1&1)+(b===2?t:0);s0[2]+=(q>>2)+(b===4?t:0);c++;}}
  let p=[A[0]+(i-.5+s0[0]/c)*h,A[1]+(j-.5+s0[1]/c)*h,A[2]+(k-.5+s0[2]/c)*h];for(let r=0;r<2;r++){const g=gr(p),d=cl(f(p)/max(g[3],.4),-h*.45,h*.45);p=[p[0]-g[0]*d,p[1]-g[1]*d,p[2]-g[2]*d];}
  vi[id(i,j,k)]=pos.length;pos.push(p);nor.push(gr(p));}
 const q=(a,b,c,d,v)=>{if(a<0||b<0||c<0||d<0)return;v?ix.push(a,b,c,a,c,d):ix.push(a,c,b,a,d,c);};
 for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const a=V[id(i,j,k)]<0;if(a!==(V[id(i+1,j,k)]<0))q(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],a);if(a!==(V[id(i,j+1,k)]<0))q(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],a);if(a!==(V[id(i,j,k+1)]<0))q(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],a);}
 return{pos,nor,ix,s,w:pos.map(p=>peso(p))};}
/* sombra de contato: quanto o corpo inteiro tapa cada ponto */
const todo={};for(const s of 'mf'){const c=cabeca(s),b=camisa(s,.53),l=calca(s);todo[s]=p=>min(c(p),b(p),l(p),sapato(p));}
const so=process.argv[2]&&process.argv[2].split(','),M={},buf=[];let tam=0;const guarda=a=>{const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength),f=(4-b.length%4)%4,o=tam;buf.push(b,Buffer.alloc(f));tam+=b.length+f;return o;};let tv=0;
for(const n in P){const m=malha(P[n],/^cabeca/.test(n)?1.34:/^(casaco|jaleco)/.test(n)?1.62:/^(mao|barba|bone)|curto|black|cachos|coque|longo|trancas|raspado|calvo/.test(n)?1.5:1.75),nv=m.pos.length,F=todo[m.s],po=new Int16Array(nv*3),no=new Int8Array(nv*3),ex=new Uint8Array(nv*6);
 m.pos.forEach((p,i)=>{let o=0;for(const [d,g] of [[.02,1],[.05,.8],[.1,.5]])o+=max(0,d*.8-F([p[0]+m.nor[i][0]*d,p[1]+m.nor[i][1]*d,p[2]+m.nor[i][2]*d]))/d*g;for(let j=0;j<3;j++){po[i*3+j]=Math.round(p[j]*1e4);no[i*3+j]=Math.round(m.nor[i][j]*127);}const w=m.w[i];ex.set([Math.round(255*cl(1-o*.42)),w[0],w[1],w[2],Math.round(w[3]*255),Math.round(w[4]*255)],i*6);});
 M[n]=[nv,m.ix.length,guarda(po),guarda(no),guarda(ex),guarda(new Uint16Array(m.ix))];tv+=nv;if(nv>65535)throw n;}
/* onde olhos e boca encostam no rosto */
const anc={};for(const s of 'mf'){const f=cabeca(s),z=(x,y)=>{let k=.2;const X=x*KH[0]+CAB[0],Y=y*KH[1]+CAB[1];while(k>0&&f([X,Y,CAB[2]+k])>0)k-=.0002;return +(k/KH[2]).toFixed(4);};anc[s]={olho:z(.056,.004),olhof:z(.08,.004),olhod:z(.034,.004),boca:z(0,-.102),bocal:z(.036,-.1),sobr:z(.056,.047),sobrf:z(.09,.044),bochecha:z(.078,-.045),cenho:[.027,.041,.056,.071,.085].map((x,i)=>{const y=(s==='f'?[.041,.049,.0525,.0505,.0435]:[.043,.0475,.049,.0465,.041])[i];return [x,y,z(x,y)];})};}
fs.writeFileSync(path.join(__dirname,'..','jogo','moldes.js'),'/* gerado por fonte/gente/molda.js: não editar à mão */\nwindow.MOLDES='+JSON.stringify({m:M,a:anc,o:{OMB,OY,COT,AB,CAB,KH},b:Buffer.concat(buf).toString('base64')})+';\n');
console.log(Object.entries(M).map(([k,v])=>k+':'+v[0]).join(' '),'\nvértices',tv,'KB',Math.round(tam*4/3/1024),JSON.stringify(anc));
