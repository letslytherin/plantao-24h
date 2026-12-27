/* ---------- Sala de Estudos: o plano do dia do app PC-PE Estudo dentro do jogo ----------
 O jogo e o app moram no mesmo endereço, então o jogo abre o app em um quadro e usa o plano, as folhas, os livros e o progresso dele.
 Nada é copiado: o que o app atualiza aparece aqui, e o que se marca aqui fica marcado lá. */
const PASTA='../pcpe-estudo/',APPURL='https://letslytherin.github.io/pcpe-estudo/',JOGOURL='https://letslytherin.github.io/plantao-24h/',CURSOGRAN='https://www.grancursosonline.com.br/aluno/curso/s/pc-pe-policia-civil-do-estado-de-pernambuco-agente-de-policia-diferenciais-exclusivos-pos-edital';
const EST={aba:'hoje',aberto:null,q:null,modo:'',velho:false,w:null,prom:null,mat:''};
let voltaEst=null;
const plural=(n,a,b)=>n+' '+(n===1?a:b),hmin=m=>{m=Math.max(0,Math.round(m));return m<60?m+' min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');};
const curtoD=d=>d.replace('Direito Processual Penal','Processo Penal').replace('Direito ','').replace(' Geral',''),nomeC=c=>c.c.replace(/^\d+[ab]?\.\s*/,'');
const mdF=s=>esc(s==null?'':s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>'),lsJ=k=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};
const hojeL=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
/* resumo para a tela inicial, sem precisar abrir o app */
function resumoEst(){const st=lsJ('pcpe-progresso-plano'),D=st&&st.dia;if(!D||D.d!==hojeL()||!Array.isArray(D.p))return'Veja o que estudar hoje, com folhas, livros, 3D e questões. Depois, um plantão para fixar.';
 const f=D.p.filter(p=>(D.ok||{})[p.i]).length;return f===D.p.length?'Estudo de hoje concluído. Agora é plantão para fixar.':`Hoje: ${f} de ${D.p.length} passos feitos. Depois, um plantão para fixar.`;}
const cartaoEst=()=>`<button type="button" class="chama est" data-a="est"><b>Sala de Estudos</b><span>${resumoEst()}</span></button>`;

/* ---------- o app dentro do jogo ---------- */
const CSSAPP='.wrap>.tabs,.wrap>header,.wrap>footer{display:none!important}.wrap{display:block!important;max-width:1000px!important;margin-inline:auto!important;padding-top:14px!important}#hoje:not([hidden]){display:flex!important;flex-direction:column;gap:14px}#hoje>#passos{order:-1}#ponte-card,#gran-card{display:none!important}.lv-top{top:0!important}#folha .fo-x{display:none}[data-p24=passo] #hoje>:not(#passos),[data-p24=passo] .ps-i:not(:has(>[aria-expanded=true])),[data-p24=noite] #hoje>:not(#noite){display:none!important}';
function quadroEst(){let e=$('#estudo');if(e)return e;e=document.createElement('section');e.id='estudo';e.setAttribute('aria-label','Material de estudo');e.innerHTML='<div class="ebar"><button type="button" class="ok" data-ev>Voltar</button><b></b></div><div class="equa"></div>';document.body.append(e);$('[data-ev]',e).onclick=()=>fechaVer();return e;}
function abreApp(){
 if(EST.velho&&EST.prom)largaApp();
 if(EST.prom)return EST.prom;
 return EST.prom=new Promise((ok,no)=>{
  if(!/^https?:$/.test(location.protocol))return no('arquivo');
  const f=document.createElement('iframe');f.className='eapp';f.title='App PC-PE Estudo';f.allow='autoplay';f.src=PASTA;let t0=Date.now(),carregou=0;
  f.addEventListener('load',()=>{carregou=Date.now();try{const w=f.contentWindow;if(/3d-[a-z-]+\.html/.test(w.location.pathname))return;veste(w);}catch(e){}});
  $('.equa',quadroEst()).append(f);
  const v=setInterval(()=>{let w=null;try{w=f.contentWindow;if(w.__plano&&w.__crono&&w.__folhas&&w.__tab&&w.document.readyState==='complete'){clearInterval(v);EST.w=w;EST.velho=false;veste(w);return ok(w);}}catch(e){}
   if((carregou&&Date.now()-carregou>8000)||Date.now()-t0>45000){clearInterval(v);largaApp();no(navigator.onLine?'falha':'semnet');}},120);
 }).catch(e=>{EST.prom=null;throw e;});
}
function largaApp(){const f=$('#estudo .eapp');if(f)f.remove();EST.prom=null;EST.w=null;EST.velho=false;}
function veste(w){const d=w.document;if(!d||d.getElementById('p24css'))return;const s=d.createElement('style');s.id='p24css';s.textContent=CSSAPP;d.head.append(s);
 /* na trilha, sair ou fechar volta direto para o jogo */
 d.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tr]');if(b&&EST.modo==='trilha'&&b.dataset.tr==='fecha'&&EST.tri)EST.tri.fim=1;},true);d.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tr]');EST.sair=!!b&&EST.modo==='trilha'&&/^(sai|fecha)$/.test(b.dataset.tr);if(EST.sair)setTimeout(fechaVer,0);});
 /* mudou no app aberto em outra janela: o quadro daqui ficou velho e abre de novo na próxima vez */
 w.addEventListener('storage',e=>{if(/^(pcpe-(progresso|erros|rodadas|questoes|simulados)|crono-pcpe)/.test(e.key||''))EST.velho=true;});}
/* mostra o quadro em tela cheia */
function ver(tit,modo,faz){const e=quadroEst();$('.ebar b',e).textContent=tit;EST.modo=modo;EST.abaApp=null;try{EST.abaApp=localStorage.getItem('pcpe-aba');}catch(x){}e.classList.add('on');e.classList.toggle('em3d',modo==='3d');W3.para(true);TL.inert=true;if(EST.w)EST.w.document.documentElement.dataset.p24=modo;const a=document.activeElement;EST.foco=a&&a.dataset&&a.dataset.m||'';if(faz)faz(EST.w);$('[data-ev]',e).focus();}
function fechaVer(){const e=$('#estudo');if(!e||!e.classList.contains('on'))return;const w=EST.w;
 if(EST.modo==='3d'){const f=$('.e3d',e);if(f)f.remove();}
 else{let fora=true;try{fora=/3d-[a-z-]+\.html/.test(w.location.pathname);}catch(x){}
  if(fora)largaApp();else{try{const b=w.document.querySelector('#folha:not([hidden]) .fo-x');if(b)b.click();w.document.querySelectorAll('audio').forEach(a=>a.pause());}catch(x){}}}
 try{if(EST.abaApp)localStorage.setItem('pcpe-aba',EST.abaApp);}catch(x){}
 if(EST.modo==='trilha')voltaTri();EST.modo='';e.classList.remove('on','em3d');W3.para(false);TL.inert=false;if(EST.redes)EST.redes();}
addEventListener('keydown',e=>{if(e.key==='Escape')fechaVer();});
const toca=(w,at,v)=>{const b=w.document.createElement('button');b.hidden=true;b.setAttribute(at,v);w.document.body.append(b);b.click();b.remove();};
const abrir={
 folha(id){ver('Folha de revisão','folha',w=>w.__folhaAbre(id));},
 livro(v){ver('Livro','livro',w=>toca(w,'data-livro',v));},
 aba(k,t,sel){ver(t,sel==='#noite'?'noite':'aba',w=>{(w.document.getElementById('tb-'+k)||{click(){w.__tab(k)}}).click();if(sel)setTimeout(()=>{const x=w.document.querySelector(sel);if(x){const d=x.querySelector('details');if(d)d.open=true;x.scrollIntoView({block:'start'});}},120);});},
 passo(i,t){ver(t,'passo',w=>{w.__tab('hoje');const b=()=>w.document.querySelector(`#passos [data-abre="${i}"]`);if(b()&&b().getAttribute('aria-expanded')!=='true')b().click();setTimeout(()=>b()&&b().scrollIntoView({block:'start'}),120);});},
 tresd(id){const x=EST.w.__motor.T3[id];ver('Assunto em 3D','3d',()=>{const f=document.createElement('iframe');f.className='e3d';f.title='Assunto em 3D';f.allow='autoplay; fullscreen';f.src=`${PASTA}3d-${x[0]}.html#r=${x[1].join(',')}`;f.addEventListener('load',()=>{try{if(!/3d-[a-z-]+\.html/.test(f.contentWindow.location.pathname))fechaVer();}catch(e){}});$('.equa',quadroEst()).append(f);});}
};
/* no Android, o Gran abre no aplicativo dele, como no app de estudo */
function gran(u){const P={'www.grancursosonline.com.br':'app.grancursosonline.com.br','questoes.grancursosonline.com.br':'br.com.grancursosonline.questoes.app'};let x;try{x=new URL(u);}catch(e){return u;}
 let pref='app';try{pref=localStorage.getItem('pcpe-gran')||'app';}catch(e){}const U=navigator.userAgent,an=(/Android/.test(U)||(/Linux/.test(U)&&navigator.maxTouchPoints>1))&&!/Firefox/.test(U);if(!P[x.hostname]||!an||pref!=='app')return u;x.hash='';
 return'intent://'+x.href.slice(8)+'#Intent;scheme=https;package='+P[x.hostname]+';S.browser_fallback_url='+encodeURIComponent(x.href)+';end';}
const linkG=(u,t)=>u?`<a class="ok sec" href="${esc(gran(u))}" target="_blank" rel="noopener">${t}</a>`:'';

/* ---------- capítulos ---------- */
const caps=()=>{const o={};EST.w.__crono.weeks.forEach(k=>k.items.forEach(i=>{if(i.kind==='cap')o[i.id]=i;}));return o;};
const vistas3=id=>{const x=EST.w.__motor.T3[id];if(!x)return[0,0];const k={contabilidade:'contab',estatistica:'estat',constitucional:'consti',administrativo:'adm','legislacao-estadual':'leg',informatica:'info'}[x[0]]||x[0],s=(lsJ('pcpe3d-'+k)||{}).cenas||{};return[x[1].filter(c=>s[c]).length,x[1].length];};
const bm=(m,t,cls='sec')=>`<button type="button" class="ok ${cls}" data-m="${m}">${t}</button>`;
function materiais(id,so){const w=EST.w,lv=w.__livros&&w.__livros.map[id],[v,n]=vistas3(id),pod=w.__pod&&w.__pod[id];
 return`<div class="emat">${w.__folhas[id]?bm('folha:'+id,'Folha de revisão',so==='3d'?'sec':''):''}${lv?bm('livro:'+lv[0]+':'+lv[1],'Capítulo do livro'):''}${n?bm('tresd:'+id,`Ver em 3D${v?` (${v} de ${n})`:''}`,so==='3d'?'':'sec'):''}</div>${pod?`<p class="epod"><span>Podcast, ${Math.round(pod.s/60)} min</span><audio controls preload="none" src="${PASTA}podcast/${id}.mp3"></audio></p>`:''}`;}
const doJogo=id=>(CAPQ[id]||[]).filter(i=>QUESTOES[i]);
const feitasHoje=id=>{const q=S.estudo&&S.estudo.q;return q&&q.d===hojeL()?q.n[id]||0:0;};
function soma(id,n){S.estudo=S.estudo||{};const h=hojeL();if(!S.estudo.q||S.estudo.q.d!==h)S.estudo.q={d:h,n:{}};S.estudo.q.n[id]=(S.estudo.q.n[id]||0)+n;grava();}
/* onde aquele assunto aparece na história: plantões primeiro, do que tem mais perguntas para o que tem menos */
function ondeFixa(id){const L=doJogo(id),P={},Mi={};L.forEach(i=>{const m=/^p(\d+)/.exec(i);if(m){const n=+m[1];if(!CONTAS[i]||PLANTOES[n])P[n]=(P[n]||0)+1;}else{const k=i.split('q')[0];Mi[k]=(Mi[k]||0)+1;}});
 return{p:Object.entries(P).filter(([n])=>PLANTOES[n]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).map(([n,k])=>({n:+n,k})),m:Object.entries(Mi).map(([k,n])=>({m:MISSOES.find(x=>x.id===k),k:n})).filter(x=>x.m)};}
const certasDe=id=>doJogo(id).filter(i=>{const h=(S.hist||{})[i];return h?h[0]>=h[1]&&h[0]>0:S.prim[i]===QUESTOES[i].g;}).length;
function questoesCap(id){const w=EST.w,L=doJogo(id),f=w.__folhas[id],fl=(S.estudo&&S.estudo.f||{})[id],bq=w.__bancoCap?w.__bancoCap(id):0;
 return`<div class="emat">${L.length?bm('jogo:'+id,`${plural(L.length,'pergunta','perguntas')} do jogo`,''):''}${f?bm('sim:'+id,`Simulado da folha (${f.sim.length})${fl?` · ${fl.ac} de ${fl.n}`:''}`,L.length?'sec':''):''}${bq?bm('banco:'+id,`Meu banco de questões (${bq} do assunto)`):''}${linkG(w.__gqUrl?w.__gqUrl(id):'','Mais no Gran, já filtrado')}</div>`;}
function fixaCap(id,c){const o=ondeFixa(id),L=doJogo(id),ct=L.filter(i=>CONTAS[i]),ok=certasDe(id);
 return`<div class="efix"><h3>${esc(nomeC(c))}</h3><small>${esc(curtoD(c.d))}${L.length?` · ${ok} de ${L.length} ${L.length===1?'certa':'certas'} no jogo`:''}</small><div class="emat">${o.p.slice(0,2).map((x,i)=>bm('plant:'+x.n,`${x.n>12?'Extra E'+(x.n-12):'Plantão '+x.n}: ${esc(PLANTOES[x.n].nome)} <small>${plural(x.k,'pergunta','perguntas')} disto${S.feitos[x.n]?' · já jogado':''}</small>`,i?'sec':'')).join('')}${o.m.slice(0,2).map(x=>bm('miss:'+x.m.id,`Missão: ${esc(x.m.nome)} <small>${plural(x.k,'pergunta','perguntas')} disto</small>`)).join('')}${ct.slice(0,3).map(i=>bm('conta:'+i,`Conta: ${esc(CONTAS[i].tema)}`)).join('')}${!o.p.length&&!o.m.length&&EST.w.__folhas[id]?bm('sim:'+id,'Simulado da folha <small>este assunto não aparece em plantão</small>',''):''}</div></div>`;}

/* ---------- textos de cada passo do plano ---------- */
function passoEst(p,K){const w=EST.w,M=w.__motor,c=p.c&&!Array.isArray(p.c)?K[p.c]:null,s=c?curtoD(c.d)+': '+nomeC(c):'',app=t=>bm('passo:'+p.i,t,'');
 switch(p.t){
 case'rev':return{t:'Revisar erros antigos',d:'Responda de cabeça e só depois vire o cartão. Passou de 10 minutos, pare: o resto volta amanhã.',x:`<div class="emat">${app('Abrir os cartões de hoje')}${vencidos().length?bm('casos',`Casos em Aberto do jogo (${vencidos().length})`):''}</div>`};
 case't3d':{const[v,n]=vistas3(p.c);return{t:'Ver o assunto em 3D',s,d:`Dê o seu palpite, veja a cena acontecer e leia a frase em voz alta. São ${plural(n,'cena','cenas')}${v?`, ${v} já ${v===1?'vista':'vistas'}`:''}. Passou do tempo? Pare e marque como feito.`,x:materiais(p.c,'3d')};}
 case'aula':{const A={};Object.values(M.AULAS).forEach(L=>L.forEach(x=>{A[M.ak(x)]=x;}));return{t:`Assistir ${plural(p.a.length,'aula','aulas')} no Gran`,s,d:'Veja em 1,5x, com papel na mão. No fim de cada aula, pause e explique em voz alta, como se fosse para uma criança.',x:`<ul class="eaul">${p.a.map(k=>{const x=A[k];return x?`<li><b>${esc(x[3])}</b><small>Tópico ${x[1]}, aula ${x[2]} · ${M.vmin(x)} min em 1,5x</small></li>`:'';}).join('')}</ul><div class="emat">${linkG(CURSOGRAN,'Abrir o curso no Gran')}</div>${materiais(p.c)}`};}
 case'ler':return{t:'Estudar o capítulo',s,d:'Comece pela aula da trilha, que explica do zero. Ficou dúvida? Aí sim abra a folha ou o capítulo do livro.',x:`<div class="emat">${btTri(p.c,'Começar pela trilha')}</div>`+materiais(p.c)};
 case'q':{const f=feitasHoje(p.c);return{t:`Fazer ${p.n} questões`,s,d:`Pela trilha: aula curta e uma bateria só deste assunto. Depois, as perguntas do jogo e o simulado da folha. Faltou número para fechar as ${p.n}? Complete no banco ou no Gran.${f?` Você já fez ${f} aqui hoje.`:''}`,x:`<div class="emat">${btTri(p.c,'Abrir na trilha')}</div>`+questoesCap(p.c)+`<div class="emat">${bm('passo:'+p.i,'Anotar meus acertos e motivos')}${bm('folha:'+p.c,'Rever a folha')}</div>`};}
 case'treino':return p.k==='port'?{t:'Fazer 10 questões de Português',d:'É a sua melhor matéria: mantenha quente para garantir esses pontos.',x:`<div class="emat">${bm('mat:Português','Treinar Português no jogo','')}${app('Abrir no app, com o link do Gran').replace('class="ok "','class="ok sec"')}</div>`}
  :p.k==='casos'?{t:'Resolver 3 casos de Direito',d:'Siga os passos sem pular nenhum. Três casos bastam.',x:`<div class="emat">${app('Abrir os casos')}</div>`}
  :{t:'Fazer 3 contas passo a passo',d:'Uma conta por vez, escrevendo cada passo. Três bastam.',x:`<div class="emat">${bm('contas','Contas do jogo','')}${bm('passo:'+p.i,'Contas do app')}</div>`};
 case'corr':return{t:'Entender o que você errou hoje',d:'Para cada erro, escreva uma frase no papel: “Errei porque…”. Não errou nada? Marque como feito.',x:`<div class="emat">${bm('aba:raiox','Abrir o Raio-X dos erros','')}${bm('casos','Casos em Aberto do jogo')}${bm('tut','Tutores')}</div>`};
 case'disc':return{t:'Escrever a discursiva da semana',d:'Um tema, até 30 linhas. O passo a passo leva você pela mão.',x:`<div class="emat">${bm('aba:red','Abrir a Redação','')}</div>`};
 case'erros':return{t:'Refazer os erros da semana',d:'Refaça as questões prontas, sem olhar o gabarito.',x:`<div class="emat">${bm('caderno','Abrir o caderno de erros','')}${bm('casos','Casos em Aberto do jogo')}</div>`};
 case'sim':return{t:'Fazer o simulado',s:p.n,d:'60 questões em até 3 horas, sem consulta e sem celular. Comece por Português e deixe as contas longas para o fim.',x:`<div class="emat">${linkG('https://questoes.grancursosonline.com.br/','Abrir o Gran Questões')}${app('Ver as instruções no app')}</div>`};
 case'nota':return{t:'Anotar a nota do simulado',d:'Registre os acertos da P1 e da P2. Os erros entram na revisão.',x:`<div class="emat">${bm('aba:notas','Abrir Notas','')}</div>`};
 case'folhas':return{t:`Reler ${plural(p.c.length,'folha','folhas')} de revisão`,d:'Cubra a resposta, tente lembrar, confira. Não é para decorar tudo.',x:`<div class="emat">${p.c.map(i=>K[i]?bm('folha:'+i,esc(curtoD(K[i].d)+': '+nomeC(K[i]))):'').join('')}</div>`};
 case'mix':return{t:`Fazer ${p.n} questões misturadas`,d:'De assuntos que você já estudou, como na prova.',x:`<div class="emat">${bm('prova','Modo Prova do jogo','')}${bm('passo:'+p.i,'Abrir no app, com o link do Gran')}</div>`};
 case'vesp':return{t:'Preparar a prova e descansar',d:'Separe documento com foto e caneta preta transparente, confira o local e o horário. Nada de matéria nova. Durma cedo.',x:''};}
 return{t:'Estudar',d:'',x:`<div class="emat">${app('Abrir no app')}</div>`};}

/* ---------- tela ---------- */
async function telaEstudo(aba){
 run=null;barra();if(aba)EST.aba=aba;EST.redes=null;voltaEst=null;EST.so=null;const espera=!EST.w||EST.velho;
 if(espera){tela('<h1>Sala de Estudos</h1><p role="status">Abrindo o seu plano de hoje…</p><div class="ecar"><i></i></div>');doca('est');}
 const vez=EST.vez=(EST.vez||0)+1;
 try{await abreApp();}catch(e){if(vez!==EST.vez||run||!$('.ecar',TL))return;
  tela(`<h1>Sala de Estudos</h1><p>${e==='arquivo'?'A Sala de Estudos usa os materiais do app PC-PE Estudo. Ela só funciona no jogo aberto pelo site, não no arquivo baixado.':e==='semnet'?'Você está sem internet, e o app de estudo ainda não ficou guardado neste aparelho. Abra uma vez com internet: depois ele funciona sem ela.':'Não consegui abrir o app de estudo agora.'}</p><div class="pe">${e==='arquivo'?`<a class="ok" href="${JOGOURL}" target="_blank" rel="noopener">Abrir o jogo no site</a>`:'<button type="button" class="ok" id="denovo">Tentar de novo</button>'}<a class="ok sec" href="${APPURL}" target="_blank" rel="noopener">Abrir só o app</a></div>`);doca('est');const b=$('#denovo');if(b)b.onclick=()=>telaEstudo();return;}
 if(vez!==EST.vez||run||espera&&!$('.ecar',TL))return;
 pintaEst();
}
const topoEst=()=>`<div class="eabas" role="tablist" aria-label="Sala de Estudos">${[['hoje','Hoje'],['trilha','Trilha'],['fixar','Fixar'],['assuntos','Assuntos'],['mais','Materiais']].map(([k,t])=>`<button type="button" role="tab" aria-selected="${EST.aba===k}" data-ab="${k}">${t}</button>`).join('')}</div>`;
function pintaEst(){
 const y=TL.scrollTop,w=EST.w,K=caps();let h='';EST.redes=()=>telaEstudo();
 const D=w.__plano.dia(),f=D.p.filter(p=>D.ok[p.i]).length,falta=D.p.filter(p=>!D.ok[p.i]).reduce((a,p)=>a+p.m,0),at=D.p.find(p=>!D.ok[p.i]),F=w.__motor.dif(D.d,w.__motor.PROVA),fr=w.document.querySelector('#ps-topo .ps-f');
 const doDia=[...new Set(D.p.flatMap(p=>p.c||[]))].filter(i=>K[i]);
 if(EST.aba==='hoje'){
  const ab=EST.aberto===null?(at?at.i:''):EST.aberto;
  h=`<div class="recebe"><img src="${ret('iracema')}" alt=""><div><h1>Sala de Estudos</h1><p class="diz">${esc(fr?fr.textContent:'Um passo por vez. Comece pelo primeiro.')}</p><div class="ebarra"><i style="width:${D.p.length?f/D.p.length*100:0}%"></i></div><small>${f} de ${D.p.length} passos feitos${falta?` · faltam ${hmin(falta)}`:''}${F>1?` · ${F} dias para a prova`:F===1?' · a prova é amanhã':''}</small></div></div>${topoEst()}
  ${F>1?`<div class="etemp" role="group" aria-label="Quanto tempo você tem hoje?"><b>Quanto tempo você tem hoje?</b><div class="sw">${[[30,'30 min'],[60,'1h'],[120,'2h'],[180,'3h'],[240,'4h']].map(([m,t])=>`<button type="button" class="txt" data-tp="${m}" aria-pressed="${D.T===m}">${t}</button>`).join('')}</div></div>`:''}
  <ol class="epas">${D.p.map((p,n)=>{const x=passoEst(p,K),ok=!!D.ok[p.i],on=ab===p.i;return`<li class="${ok?'ok1':''}${at&&at.i===p.i?' vez1':''}"><button type="button" class="ecab" data-p="${p.i}" aria-expanded="${on}"><i>${ok?'✓':n+1}</i><span><b>${esc(x.t)}</b>${x.s?`<small>${esc(x.s)}</small>`:''}</span><em>${ok?'feito':(at&&at.i===p.i?'agora · ':'')+p.m+' min'}</em></button>${on?`<div class="ecor"><p>${esc(x.d)}</p>${x.x}<div class="efim"><button type="button" class="ok${ok?' sec':''}" data-${ok?'des':'fei'}="${p.i}">${ok?'Desmarcar':'Feito, próximo passo'}</button></div></div>`:''}</li>`;}).join('')}</ol>
  ${!at&&D.p.length?`<div class="chama vez"><b>Estudo de hoje concluído</b><span>Agora jogue um plantão com o que você estudou. Ou pare sem culpa: descansar também faz parte.</span></div><div class="pe solto"><button type="button" class="ok" data-ab="fixar">Escolher o plantão</button><button type="button" class="ok sec" data-mais="30">Estudar mais 30 min</button></div>`:doDia.length?'<button type="button" class="chama" data-ab="fixar"><b>Depois de estudar: fixar no plantão</b><span>Os plantões e missões que cobram os assuntos de hoje.</span></button>':''}
  ${F>1?`<button type="button" class="chama" data-m="passo:fisico"><b>Treino do TAF</b><span>Em outro horário, fora do tempo de estudo.</span></button>`:''}`;
 }else if(EST.aba==='trilha')h=abaTrilha();
 else if(EST.aba==='fixar'){
  const ja=Object.keys(K).filter(i=>w.__crono.done[i]&&!doDia.includes(i)&&doJogo(i).length).sort((a,b)=>certasDe(a)/doJogo(a).length-certasDe(b)/doJogo(b).length).slice(0,6);
  h=`<h1>Fixar no plantão</h1>${topoEst()}<p>Estudou? Agora use no trabalho. Cada assunto mostra onde ele aparece na história.</p><h2>Assuntos de hoje</h2>${doDia.length?doDia.map(i=>fixaCap(i,K[i])).join(''):'<p class="nota">Hoje o plano é só de revisão. Escolha um assunto abaixo ou siga a história.</p>'}${ja.length?`<h2>Já estudados, para reforçar</h2>${ja.map(i=>fixaCap(i,K[i])).join('')}`:''}`;
 }else if(EST.aba==='assuntos'){
  const by={};Object.values(K).forEach(c=>(by[c.d]=by[c.d]||[]).push(c));const num=c=>parseInt(c.c)+(/^\d+b/.test(c.c)?.5:0);
  h=`<h1>Todos os assuntos</h1>${topoEst()}<p>Os ${Object.keys(K).length} capítulos do edital. Cada um abre com folha, livro, 3D, questões e o plantão que fixa.</p>${Object.keys(by).map(d=>`<details class="p1 emt" data-d="${esc(d)}"${EST.mat===d?' open':''}><summary><span>${esc(curtoD(d))}<small>${by[d].filter(c=>w.__crono.done[c.id]).length} de ${by[d].length} fechados</small></span></summary>${by[d].sort((a,b)=>num(a)-num(b)).map(c=>`<button type="button" class="ecap" data-cap="${c.id}"><b>${esc(nomeC(c))}</b><small>${w.__crono.done[c.id]?'✓ fechado':c.pr==='A'?'cai muito':''}</small></button>`).join('')}</details>`).join('')}`;
 }else h=`<h1>Mais materiais</h1>${topoEst()}<div class="emais">${[['caderno','Caderno de erros','Seus erros explicados por disciplina, com cartões e padrões.'],['noite','Leitura antes de dormir','Um resumo curto do que você mais erra.'],['aba:banco','Meu banco de questões','Provas da Cebraspe e inéditas, com comentário.'],['aba:livros','Livros','Os 10 guias, do ponto em que você parou.'],['aba:red','Redação','Modelos e discursiva passo a passo.'],['aba:anim','Animações e 3D','Cenas curtas das 10 disciplinas.'],['aba:feed','Feed','Lembretes rápidos para rolar.'],['aba:crono','Plano até a prova','Semana a semana, até 7 de março.'],['aba:notas','Notas','Metas, simulados e evolução.'],['aba:taf','TAF','Marcas e treinos.'],['qq','Qual é qual?','Dez pistas de termos que a banca troca.'],['tut','Tutores do jogo','Aula curta sobre cada assunto.'],['contas','Contas passo a passo','Lógica, Estatística e Contabilidade, do zero.']].map(([m,t,s])=>`<button type="button" class="chama" data-m="${m}"><b>${t}</b><span>${s}</span></button>`).join('')}</div>`;
 tela(h,'sala');doca('est');TL.scrollTop=EST.fica?y:0;EST.fica=false;liga(D);
}
function telaCap(id){const c=caps()[id],w=EST.w;if(!c)return pintaEst();EST.redes=()=>telaCap(id);
 tela(`<h1>${esc(nomeC(c))}</h1><p class="nota">${esc(curtoD(c.d))}${c.pr==='A'?' · cai muito na prova':''}${w.__crono.done[id]?' · fechado':''}</p><h2>1. Estudar</h2><div class="emat">${btTri(id)}</div>${materiais(id)}<h2>2. Responder</h2>${questoesCap(id)}<h2>3. Fixar no plantão</h2>${fixaCap(id,c)}<div class="pe"><button type="button" class="ok sec" id="vas">Voltar aos assuntos</button></div>`,'sala');doca('est');EST.mat=c.d;$('#vas').onclick=()=>telaEstudo('assuntos');liga(null,()=>telaCap(id));}
function liga(D,volta){const w=EST.w,re=()=>{EST.fica=true;pintaEst();},V=volta||(()=>telaEstudo());
 $$('[data-ab]',TL).forEach(b=>b.onclick=()=>{EST.aba=b.dataset.ab;pintaEst();});
 $$('[data-p]',TL).forEach(b=>b.onclick=()=>{EST.aberto=b.getAttribute('aria-expanded')==='true'?'':b.dataset.p;const i=b.dataset.p;re();const n=$(`[data-p="${i}"]`,TL);if(n)n.focus({preventScroll:true});});
 $$('[data-fei],[data-des]',TL).forEach(b=>b.onclick=()=>{const v=!!b.dataset.fei;w.__plano.marca(b.dataset.fei||b.dataset.des,v);if(v)SOM.ef('certo');EST.aberto=null;re();const n=$('.vez1',TL)||$('.chama.vez',TL);if(n)n.scrollIntoView({block:'center'});});
 $$('[data-tp]',TL).forEach(b=>b.onclick=()=>{const x=w.document.querySelector(`#ps-topo [data-tempo="${b.dataset.tp}"]`);if(x)x.click();EST.aberto=null;re();});
 $$('[data-mais]',TL).forEach(b=>b.onclick=()=>{const x=w.document.querySelector('#passos [data-mais]');if(x)x.click();EST.aberto=null;pintaEst();});
 $$('[data-d]',TL).forEach(b=>b.addEventListener('toggle',()=>{if(b.open)EST.mat=b.dataset.d;}));
 $$('[data-trd]',TL).forEach(b=>b.onclick=()=>{EST.trd=b.dataset.trd;re();const n=$('#trmapa');if(n)n.scrollIntoView({block:'start'});});
 $$('[data-cap]',TL).forEach(b=>b.onclick=()=>telaCap(b.dataset.cap));
 $$('audio',TL).forEach(a=>{a.onplay=()=>MIDIA.segura('pod',true);a.onpause=a.onended=()=>MIDIA.segura('pod',false);a.onerror=()=>aviso('<span>Não consegui tocar o podcast. Ele precisa de internet.</span>');});
 $$('[data-m]',TL).forEach(b=>b.onclick=()=>{SOM.ini();EST.fica=true;$$('audio',TL).forEach(a=>a.pause());const m=b.dataset.m,i=m.indexOf(':'),k=i<0?m:m.slice(0,i),v=i<0?'':m.slice(i+1),sair=r=>{W3.desloca(0,0);some();r();};
  const TIT={raiox:'Erros',red:'Redação',notas:'Notas',banco:'Questões',livros:'Livros',anim:'Animações e 3D',feed:'Feed',crono:'Plano',taf:'TAF'};
  ({tri:()=>{const j=v.lastIndexOf(':'),g=v.slice(j+1);if(!D&&volta)EST.redes=volta;abreTri(v.slice(0,j),g==='r'?'r':+g);},folha:()=>abrir.folha(v),livro:()=>abrir.livro(v),tresd:()=>abrir.tresd(v),aba:()=>abrir.aba(v,TIT[v]||''),caderno:()=>abrir.aba('raiox','Caderno de erros','#err-card'),noite:()=>abrir.aba('hoje','Leitura antes de dormir','#noite'),banco:()=>abrir.aba('banco','Meu banco de questões'),
   passo:()=>{if(D)w.__plano.render();abrir.passo(v,v==='fisico'?'Treino do TAF':'Passo do plano');},
   casos:()=>telaQuadro().then(V),qq:()=>QQ.jogo('',V),tut:()=>{voltaEst=V;telaTutores();},contas:()=>{voltaEst=V;telaContas();},conta:()=>{EST.so=V;contaSolta(v).catch(falha);},prova:()=>telaProva(),mat:()=>telaTreino({mat:v}),
   jogo:()=>{const p=i=>S.prim[i]===undefined?0:S.prim[i]!==QUESTOES[i].g?1:2;treina(mistura(doJogo(v)).sort((a,c)=>p(a)-p(c)),{volta:V,conta:n=>soma(v,n)});},sim:()=>simFolha(v,V),
   plant:()=>sair(()=>pronta(S.cks[v]||novoRun(+v))),miss:()=>{if(bloqueio())return telaCidade();sair(()=>missao(MISSOES.find(x=>x.id===v)).catch(falha));}}[k]||(()=>{}))();});
}
/* simulado da folha de revisão, uma questão por vez */
function simFolha(id,volta,so){const f=EST.w.__folhas[id],c=caps()[id],ids=so||f.sim.map((_,i)=>i),err=[];let k=0,ac=0;
 const passo=()=>{if(k>=ids.length){soma(id,ids.length);S.estudo.f=S.estudo.f||{};if(!so)S.estudo.f[id]={ac,n:ids.length,d:hojeL()};grava();
   tela(`<h1>${so?'Erradas refeitas':'Simulado feito'}</h1><p class="nota10"><b>${ac} de ${ids.length}</b> certas</p><p>${esc(nomeC(c))}</p>${err.length?'<p>Releia a folha só nos pontos que você errou e refaça essas questões.</p>':'<p>Tudo certo. Agora leve isso para um plantão.</p>'}<div class="pe">${err.length?'<button type="button" class="ok" id="ref">Refazer as que errei</button><button type="button" class="ok sec" id="rl">Reler a folha</button>':''}<button type="button" class="ok${err.length?' sec':''}" id="vol">Voltar aos estudos</button></div>`);
   if(err.length){$('#ref').onclick=()=>simFolha(id,volta,err);EST.redes=null;$('#rl').onclick=()=>abrir.folha(id);}$('#vol').onclick=volta;return;}
  const i=ids[k],q=f.sim[i];let sel=-1;const cab=(t,cl)=>`<div class="cab ${cl}"><b>${t}</b><span class="selo">${q.orig?mdF(q.orig):'Criada para treino'}</span></div>`;
  tela(`<div class="folha">${cab('Simulado: '+(k+1)+' de '+ids.length,'lei')}<p class="en">${mdF(q.e)}</p><div class="ops" role="radiogroup">${q.alts.map((t,j)=>`<button type="button" class="op" role="radio" aria-checked="false" data-i="${j}"><b>${LET[j]}</b><span>${mdF(t)}</span></button>`).join('')}</div><div class="pe"><button type="button" class="ok sec" id="para">Parar</button><button type="button" class="ok" id="resp" disabled>Responder</button></div></div>`);
  $$('.op',TL).forEach(b=>b.onclick=()=>{sel=+b.dataset.i;$$('.op',TL).forEach(x=>x.setAttribute('aria-checked',x===b));$('#resp').disabled=false;});$('#para').onclick=()=>{if(k)soma(id,k);volta();};
  $('#resp').onclick=()=>{if(sel<0)return;const ok=sel===q.g;if(ok)ac++;else err.push(i);SOM.ef(ok?'certo':'erro');tela(`<div class="folha">${cab(ok?'Resposta certa':'Não é essa',ok?'certo':'erro')}<p class="en">${mdF(q.e)}</p>${ok?'':`<p><b>Você marcou ${LET[sel]}.</b> ${mdF(q.alts[sel])}</p>`}<p class="res"><b>Certa: ${LET[q.g]}.</b> ${mdF(q.alts[q.g])}</p><p>${mdF(q.com)}</p><div class="pe"><button type="button" class="ok" id="prox">${k+1<ids.length?'Próxima':'Ver o resultado'}</button></div></div>`);$('#prox').onclick=()=>{k++;passo();};};};
 EST.redes=null;passo();}
