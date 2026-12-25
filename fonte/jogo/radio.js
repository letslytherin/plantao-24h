/* Som do próprio jogo: a música calma e a Revisão falada, que usa a voz do aparelho. A música da pessoa fica em midia.js. */
(function(){'use strict';
const EST={
 calma:{nome:'Chuva calma',d:'A música de sempre, bem lenta'},
 lei:{nome:'Revisão falada',d:'Uma voz lê o que você já respondeu. As que você errou vêm primeiro.'},
 nada:{nome:'Sem música',d:'Só a chuva e os avisos'}};
/* Voz: um relógio só decide falar, calar ou esperar. */
let tv=null,falando=null,folga=0,op=null;const V=window.speechSynthesis;
function voz(){if(!V)return null;const L=V.getVoices().filter(v=>/^pt([-_]BR)?$/i.test(v.lang));return L.find(v=>v.localService)||L[0]||null;}
function cala(){if(falando){falando=null;V.cancel();}}
let curtas=0;function fala(o){op=o;curtas=0;clearInterval(tv);cala();folga=0;if(!V)return;tv=setInterval(()=>{
  if(op.pausa()||document.hidden){if(falando){op.volta&&op.volta();cala();}return;}
  if(falando||Date.now()<folga)return;const v=voz();if(!v)return;const t=op.texto();if(!t)return;
  const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=.95;u.volume=op.vol();falando=u;const t0=Date.now();u.onend=u.onerror=()=>{if(falando===u){falando=null;curtas=Date.now()-t0<250?curtas+1:0;if(curtas>2){clearInterval(tv);tv=null;op.falhou&&op.falhou();}folga=Date.now()+1800;}};V.speak(u);},500);}
function quieta(){clearInterval(tv);tv=null;cala();}
if(V)V.getVoices();
window.RADIO={EST,fala,quieta,voz};
})();
