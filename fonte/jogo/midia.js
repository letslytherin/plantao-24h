/* Sua música: toca um link do YouTube ou do Spotify no quadro oficial de cada site. Precisa de internet.
 O jogo só fala com esses sites depois que a pessoa escolhe um link. A lista fica neste aparelho e vale para os jogos deste endereço.
 Regra do YouTube: o quadro tem pelo menos 200x200 e nada do jogo pode ficar na frente dele. */
(function(){'use strict';
const CH='musica-minha',$=(s,r=document)=>r.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
let caixa=null,at=null,yt=null,sp=null,tocando=false,volta=false,presos=new Set(),tm=null,td=null,vez=0,vol=60,falhas=0,aoMudar=()=>{};
const lista=()=>{try{const l=JSON.parse(localStorage.getItem(CH));return Array.isArray(l)?l.filter(x=>x&&typeof x.u==='string'&&typeof x.nome==='string'&&ler(x.u)).slice(0,6):[];}catch(e){return [];}};
const guarda=l=>{try{localStorage.setItem(CH,JSON.stringify(l.slice(0,6)));}catch(e){}};
/* entende o link: devolve {t:'yt',v,l} ou {t:'sp',uri} */
function ler(s){s=String(s).trim();let m=s.match(/^spotify:(playlist|album|track|artist|episode|show):([A-Za-z0-9]{10,40})$/);if(m)return {t:'sp',uri:s,url:`https://open.spotify.com/${m[1]}/${m[2]}`};
 let u;try{u=new URL(/^https?:\/\//i.test(s)?s:'https://'+s);}catch(e){return null;}const h=u.hostname.replace(/^(www|m|music)\./,'');
 if(h==='open.spotify.com'){m=u.pathname.match(/(?:^|\/)(playlist|album|track|artist|episode|show)\/([A-Za-z0-9]{10,40})/);return m?{t:'sp',uri:`spotify:${m[1]}:${m[2]}`,url:`https://open.spotify.com/${m[1]}/${m[2]}`}:null;}
 if(h==='youtube.com'||h==='youtu.be'||h==='youtube-nocookie.com'){let v=h==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v')||(u.pathname.match(/^\/(?:shorts|live|embed)\/([\w-]{11})/)||[])[1]||'',l=u.searchParams.get('list')||'';if(!/^[\w-]{11}$/.test(v))v='';
  if(!/^(PL|OLAK5uy_|UU|FL)[\w-]{8,}$/.test(l))l='';return v||l?{t:'yt',v,l,url:l?`https://www.youtube.com/playlist?list=${l}`:`https://www.youtube.com/watch?v=${v}`}:null;}
 return null;}
function motivo(s){if(/spotify\.(link|app\.link)/i.test(s))return 'Esse é o link curto do Spotify. Abra-o no navegador e copie o endereço que começa com open.spotify.com.';if(/list=(LL|WL|RD)/.test(s))return 'Essa lista é particular ou automática do YouTube, e só abre lá. Use uma playlist sua, pública ou “não listada”.';return 'Não reconheci esse link. Copie o link de compartilhar de uma playlist, um vídeo ou uma música do YouTube ou do Spotify.';}
const API={};function carrega(src,gancho){return API[src]||(API[src]=new Promise((ok,no)=>{const s=document.createElement('script'),t=setTimeout(()=>s.onerror(),15000);window[gancho]=x=>{clearTimeout(t);ok(x);};s.src=src;s.onerror=()=>{clearTimeout(t);delete API[src];s.remove();no();};document.head.append(s);}));}
function diz(t){const e=caixa&&$('.mdiz',caixa);if(e){e.textContent=t||'';e.hidden=!t;}}
function pinta(){if(!caixa)return;const b=$('[data-m=toca]',caixa);b.textContent=tocando?'❚❚':'►';b.setAttribute('aria-label',tocando?'Pausar a música':'Tocar a música');}
function estado(b){tocando=b;if(b){falhas=0;diz('');if(presos.size){volta=true;manda(false);}}pinta();}
function manda(b){try{if(yt)b?yt.playVideo():yt.pauseVideo();else if(sp)b?sp.resume():sp.pause();}catch(e){}}
function fecha(){vez++;clearTimeout(tm);try{yt&&yt.destroy();}catch(e){}try{sp&&sp.destroy();}catch(e){}yt=sp=at=null;tocando=volta=false;clearTimeout(td);if(caixa)caixa.remove();caixa=null;document.body.classList.remove('musica','m-yt','m-sp');aoMudar();}
async function abre(link){const x=ler(link);if(!x)return motivo(link);if(!/^https?:$/.test(location.protocol))return 'Pelo arquivo baixado não funciona. Abra o jogo pelo site para usar a sua música.';if(!navigator.onLine)return 'Sem internet agora. A sua música precisa de internet.';
 fecha();const n=vez;at=x;caixa=document.createElement('div');caixa.id='musica';caixa.setAttribute('role','region');caixa.setAttribute('aria-label','Sua música');
 caixa.innerHTML=`<div class="mq"><div></div></div><div class="mb"><button type="button" data-m="toca">►</button>${x.t==='yt'?'<button type="button" data-m="prox" aria-label="Próxima música">►▏</button><button type="button" data-m="menos" aria-label="Abaixar a música">−</button><button type="button" data-m="mais" aria-label="Aumentar a música">+</button>':'<span>Spotify</span>'}<button type="button" data-m="sai" aria-label="Fechar a música">✕</button></div><p class="mdiz" role="status">Abrindo…</p>`;
 document.body.append(caixa);document.body.classList.add('musica','m-'+x.t);aoMudar();
 caixa.onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;const k=b.dataset.m;if(k==='sai')fecha();else if(k==='toca'){volta=false;manda(!tocando);}else if(yt&&yt.setVolume){if(k==='prox')yt.nextVideo();else{vol=Math.max(5,Math.min(100,vol+(k==='mais'?15:-15)));yt.setVolume(vol);}}};
 td=setTimeout(()=>{if(n===vez&&!tocando&&$('.mdiz',caixa).textContent==='Abrindo…')diz('Está demorando. Confira a internet, ou feche e abra de novo.');},12000);
 const alvo=$('.mq div',caixa),trava=()=>n!==vez,dica=()=>{tm=setTimeout(()=>{if(!trava()&&!tocando&&!presos.size)diz('Toque no play dentro do quadro.');},4000);};
 try{if(x.t==='yt'){if(!(window.YT&&YT.Player))await carrega('https://www.youtube.com/iframe_api','onYouTubeIframeAPIReady');if(trava())return '';
   const pv={playsinline:1,rel:0,origin:location.origin};if(x.l){pv.listType='playlist';pv.list=x.l;}
   const o={width:'100%',height:'100%',playerVars:pv,events:{onReady:e=>{if(trava())return;diz('');yt.setVolume(vol);if(x.l)yt.setLoop(true);presos.size?volta=true:yt.playVideo();dica();},onStateChange:e=>{if(trava())return;if(e.data===1)estado(true);else if(e.data===2)estado(false);else if(e.data===0){if(x.l)estado(false);else yt.playVideo();}},onError:e=>{if(trava())return;const c=e.data;if(x.l&&(c===101||c===150||c===100)&&++falhas<6){yt.nextVideo();return;}diz(c===101||c===150?'Este vídeo não toca fora do YouTube, ou saiu do ar. Escolha outro.':c===100?'Esse vídeo não existe mais ou é particular.':'O YouTube não abriu este link aqui.');}}};if(x.v&&!x.l)o.videoId=x.v;
   yt=new YT.Player(alvo,o);
  }else{const A=await carrega('https://open.spotify.com/embed/iframe-api/v1','onSpotifyIframeApiReady');if(trava())return '';
   A.createController(alvo,{url:x.url,width:'100%',height:152},c=>{if(trava()){c.destroy();return;}sp=c;c.addListener('ready',()=>{if(trava())return;diz('');presos.size?volta=true:c.play();dica();});c.addListener('playback_update',e=>{if(!trava()&&e&&e.data)estado(!e.data.isPaused);});});const q=$('#musica iframe');if(q)q.loading='eager';}
 }catch(e){if(!trava())diz('Não consegui abrir. Confira a internet e tente de novo.');}
 if(trava())return '';nomeia(x);return '';}
/* o nome da playlist vem do próprio site; sem ele, fica um nome simples */
async function nomeia(x){let nome=x.t==='yt'?(x.l?'Playlist do YouTube':'Vídeo do YouTube'):'Spotify';const l=lista(),ja=l.find(i=>i.u===x.url);if(ja)nome=ja.nome;const poe=()=>{guarda([{u:x.url,nome},...lista().filter(i=>i.u!==x.url)]);aoMudar();};poe();
 try{const r=await fetch((x.t==='yt'?'https://www.youtube.com/oembed?format=json&url=':'https://open.spotify.com/oembed?url=')+encodeURIComponent(x.url)),d=await r.json();if(d&&typeof d.title==='string'&&d.title){nome=d.title.slice(0,60);poe();}}catch(e){}}
/* o jogo segura a música (telefone tocando, ligação) e devolve depois */
let tv=null;function segura(k,b){b?presos.add(k):presos.delete(k);clearTimeout(tv);if(b){if(tocando){volta=true;manda(false);}}else tv=setTimeout(()=>{if(!presos.size&&volta){volta=false;manda(true);}},900);}
/* quadro pronto para a tela da rádio */
const html=()=>`<h2>Sua música</h2><p>Cole o link de uma playlist, um vídeo ou uma música do YouTube ou do Spotify. Quando o telefone toca no jogo, ela pausa e depois volta sozinha.</p><p class="nota">No Spotify, se aparecer “Prévia” no quadro, só toca um trecho de cada música: falta entrar na sua conta do Spotify neste navegador.</p><div class="mcola"><input type="url" id="mlink" autocomplete="off" placeholder="Cole o link aqui" aria-label="Link do YouTube ou do Spotify"><button type="button" class="ok" data-mt>Tocar</button></div><p class="nota" id="mav" role="status"></p><div class="mlista"></div>`;
function liga(raiz){const av=$('#mav',raiz),L=$('.mlista',raiz),i=$('#mlink',raiz);const vai=async u=>{av.textContent='Abrindo…';const e=await abre(u);if(av.isConnected)av.textContent=e||'';};
 const mostra=()=>{if(!L.isConnected)return;L.innerHTML=lista().map((x,k)=>`<div><button type="button" data-k="${k}" aria-pressed="${!!at&&at.url===x.u}"><b>${esc(x.nome)}</b><small>${ler(x.u).t==='yt'?'YouTube':'Spotify'}</small></button><button type="button" data-t="${k}" aria-label="Tirar ${esc(x.nome)} da lista">✕</button></div>`).join('');};
 mostra();MIDIA.aoMudar=()=>{base();mostra();};L.onclick=e=>{const b=e.target.closest('button');if(!b)return;const l=lista();if(b.dataset.t!==undefined){l.splice(+b.dataset.t,1);guarda(l);mostra();}else if(l[b.dataset.k])vai(l[b.dataset.k].u);};$('[data-mt]',raiz).onclick=()=>vai(i.value);i.onkeydown=e=>{if(e.key==='Enter')vai(i.value);};}
let base=()=>{};
window.MIDIA={ler,abre,fecha,segura,html,liga,get ativa(){return !!caixa;},get tocando(){return tocando;},set aoMudar(f){aoMudar=f;},set base(f){base=f;aoMudar=f;}};
})();
