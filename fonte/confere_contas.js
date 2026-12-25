/* Confere contas.js: refaz cada conta escrita no texto e recalcula por fora o gabarito das questões. */
global.window=global;const fs=require('fs');(0,eval)('var QUESTOES={},CONTAS;');(0,eval)(fs.readFileSync(__dirname+'/jogo/contas.js','utf8'));
let n=0,ruim=0;const mau=(i,m)=>{ruim++;console.log('RUIM',i,m);},num=s=>parseFloat(s.replace(/\.(?=\d{3})/g,'').replace(',','.')),N='\\d+(?:\\.\\d{3})*(?:,\\d+)?',re=new RegExp(`${N}(?: [+−×÷] ${N})+ = ${N}`,'g');
const conta=(i,t)=>{for(const m of t.match(re)||[]){n++;const [a,b]=m.split(' = '),v=eval(a.split(' ').map(x=>({'+':'+','−':'-','×':'*','÷':'/'}[x]||num(x))).join(' '));if(Math.abs(v-num(b))>1e-6)mau(i,m+' daria '+v);}};
const comb=(a,b)=>b?a*comb(a-1,b-1)/b:1,med=L=>L.reduce((a,b)=>a+b)/L.length;
const G={p1q91:360/9*4,p1q92:1500*.8*.9,p2q91:120/5*8,p2q92:20/80*100,p3q91:12*5-46,p4q91:50+30-45,p6q91:50-(30+25-10),p6q92:2**3,p8q91:90-(20+50-15),p8q92:80-(80-20)/5*3,p9q92:6*5*4,p10q91:Math.round(comb(8,3)),p11q91:med([1,5,5,9].map(x=>(x-5)**2)),p11q92:15/20*100,p12q91:6*10/15,p12q92:150/500*40,p20q91:45-8,p20q92:6+3*800/40,p20q93:(1/.05)**2,p20q94:40*200*5/(100*6+400*1+200*5),p20q95:.5+.4-.2,p20q96:.6+.5-.6*.3,p21q91:(10+8)/(5-3),p21q92:(86-30*2)/2,p21q93:(5+5+9*4)*10/2,p21q94:5*3**4,p21q95:(20-8)/4*10+8,p21q96:20/2,p21q97:3*2*1.5*1000*.6,p21q98:6*2/3,p22q91:5000*(1+.08+.2),p22q92:20000-20000*.015*4-100,p22q93:20*10+20*12,p22q94:5000-800+300,p22q95:8000*.18-5000*.18,p22q96:(36-12)*1000},frac={p7q91:'7/12',p7q92:'7/8'},letras=[0,0,0,0,0];
for(const i in CONTAS){const C=CONTAS[i],Q=QUESTOES[i];letras[Q.g]++;if(Q.o.length!==5||Q.p.length!==5||new Set(Q.o).size!==5||!Q.pg||!Q.dica)mau(i,'questão incompleta');
 [...C.passos.flatMap(p=>[p[0],p[2],p[3]]),...Q.p,C.sit,Q.pg].forEach(t=>conta(i,t));
 C.passos.forEach((p,k)=>{if(typeof p[1]==='number'){const s=(p[3].match(new RegExp(N,'g'))||[]).map(num);if(!s.includes(p[1]))mau(i,'passo '+(k+1)+' não mostra '+p[1]);}else if(!(p[1][1]<p[1][0].length))mau(i,'passo '+(k+1));});
 const v=Q.o[Q.g].match(new RegExp(N));if(i in G){if(!v||Math.abs(num(v[0])-G[i])>1e-9)mau(i,'gabarito '+Q.o[Q.g]+' x '+G[i]);}else if(i in frac){if(!Q.o[Q.g].startsWith(frac[i]))mau(i,'fração');}else console.log('conceito, conferir lendo:',i,'→',Q.o[Q.g]);
 const L=Q.o.map(x=>x.length);if(i in G===false&&L[Q.g]===Math.max(...L)&&L.filter(x=>x===L[Q.g]).length===1)console.log('  (certa é a mais comprida)',i);}
/* lógica por força bruta */
const T=[true,false];let eq=1,ne=1;for(const a of T)for(const b of T){if((!a||b)!==(b||!a))eq=0;const x=!(a&&b);if(x!==(!a||!b))ne=0;}if(!eq||!ne)mau('lógica','');
const m=[2,4,4,7,9,10];if((m[2]+m[3])/2!==5.5)mau('p3q92','');
console.log(Object.keys(CONTAS).length,'contas,',Object.values(CONTAS).reduce((s,c)=>s+c.passos.length,0),'passos,',n,'expressões refeitas,',ruim,'problemas. Letras certas:',letras.join(' '));process.exit(ruim?1:0);
