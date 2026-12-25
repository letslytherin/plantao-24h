/* Rádio Maré Alta. Músicas compostas por código, na hora, sem arquivo e sem internet. A estação Revisão usa a voz do próprio aparelho.
 Cada estação de música: bpm, n (dezesseis avos por compasso), ac (acordes em número MIDI), esc (notas da melodia), rit (ritmos da melodia), bat (percussão por passo). */
(function(){'use strict';
const EST={
 calma:{nome:'Chuva calma',d:'A música de sempre, bem lenta'},
 bossa:{nome:'Beira do cais',d:'Violão macio, para ler sem pressa',bpm:112,n:16,vol:.8,ac:[[45,60,64,67,71],[50,60,65,69,72],[43,59,62,65,69],[48,59,64,67,71]],esc:[67,69,71,72,74,76,79],rit:[[0,6,10],[2,8,14],[0,4,11]],mel:'sine',dur:3.2,
  bat:{b:[0,6,8,14],a:[0,5,8,13],c:[0,6,12],s:[0,2,4,6,8,10,12,14]}},
 forro:{nome:'Sala de reboco',d:'Sanfona, zabumba e triângulo',bpm:104,n:16,vol:.75,ac:[[43,59,62,67],[43,59,62,65],[48,60,64,67],[50,57,62,66]],esc:[67,69,71,72,74,76,77,79],rit:[[0,2,3,6,8,10,11,14],[0,3,6,8,11,12,14],[0,2,4,6,8,11]],mel:'sawtooth',dur:1.5,
  bat:{b:[0,3,8,11],z:[0,3,8,11],r:[6,14],t:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],ta:[2,6,10,14],a:[2,6,10,14]}},
 frevo:{nome:'Ladeira acima',d:'Frevo ligeiro, para acordar',bpm:138,n:16,vol:.62,ac:[[45,60,64,69],[52,59,64,68],[50,60,65,69],[52,59,62,68]],esc:[69,71,72,74,76,77,79,81],rit:[[0,2,4,5,6,8,10,12,13,14],[0,3,4,6,8,11,12,14],[0,1,2,4,6,8,9,10,12]],mel:'sawtooth',dur:1.1,
  bat:{b:[0,4,8,12],z:[0,8],r:[2,3,4,6,7,10,11,12,14,15],ta:[4,12],a:[2,6,10,14]}},
 lei:{nome:'Revisão falada',d:'Uma voz lê o que você já respondeu. As que você errou vêm primeiro.'},
 nada:{nome:'Sem música',d:'Só a chuva e os avisos'}};
const hz=n=>440*Math.pow(2,(n-69)/12);let ru=null;
function sopro(C){if(!ru){ru=C.createBuffer(1,C.sampleRate*.5,C.sampleRate);const d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}return ru;}
function som(C,s,f,t,d,v,tipo,corte){const o=C.createOscillator(),g=C.createGain(),q=C.createBiquadFilter();q.type='lowpass';q.frequency.value=corte;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(q).connect(g).connect(s);o.start(t);o.stop(t+d+.05);}
function chiado(C,s,t,d,v,corte){const b=C.createBufferSource(),g=C.createGain(),q=C.createBiquadFilter();b.buffer=sopro(C);q.type='bandpass';q.frequency.value=corte;q.Q.value=.9;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);b.connect(q).connect(g).connect(s);b.start(t);b.stop(t+d+.02);}
function surdo(C,s,t,v){const o=C.createOscillator(),g=C.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(52,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+.24);o.connect(g).connect(s);o.start(t);o.stop(t+.3);}
/* A melodia nasce de uma frase de dois compassos, repetida no molde A A B A, para soar como canção e não como sorteio. */
function frase(e){const r=[];let k=Math.floor(Math.random()*e.esc.length);for(let c=0;c<2;c++){const rt=e.rit[Math.floor(Math.random()*e.rit.length)];r.push(rt.map(p=>{k=Math.max(0,Math.min(e.esc.length-1,k+[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)]));return [p,k];}));}return r;}
function banda(id){const e=EST[id];let c=0,A,B;return function(C,s,t){const p=60/e.bpm/4,ac=e.ac[c%e.ac.length],h=e.bat;if(c%16===0){A=frase(e);B=frase(e);}
  (h.b||[]).forEach((x,i)=>som(C,s,hz(ac[0]+(i%2?7:0)-(ac[0]>47?12:0)),t+x*p,p*3.2,.26,'triangle',700));
  (h.a||[]).forEach(x=>ac.slice(1).forEach((n,i)=>som(C,s,hz(n),t+x*p+i*.007,p*(id==='bossa'?3.4:1.3),.045,id==='bossa'?'triangle':'sawtooth',id==='bossa'?1800:1300)));
  (h.z||[]).forEach(x=>surdo(C,s,t+x*p,.34));(h.r||[]).forEach(x=>chiado(C,s,t+x*p,.06,(h.ta||[]).includes(x)?.16:.07,2100));
  (h.c||[]).forEach(x=>som(C,s,820,t+x*p,.05,.05,'triangle',2400));(h.s||[]).forEach(x=>chiado(C,s,t+x*p,.04,.022,6000));
  (h.t||[]).forEach(x=>som(C,s,4100,t+x*p,(h.ta||[]).includes(x)?.16:.04,(h.ta||[]).includes(x)?.022:.011,'square',7000));
  const bl=Math.floor(c/4)%4,F=(bl===2?B:A)[c%2];if(id!=='bossa'||bl!==1)F.forEach(([x,k])=>{let n=e.esc[k];if(x%8===0){const cl=ac.slice(1).map(y=>y%12);n=e.esc.slice().sort((a,b)=>Math.abs(a-n)-Math.abs(b-n)).find(y=>cl.includes(y%12))||n;}som(C,s,hz(n),t+x*p,p*e.dur+.08,id==='bossa'?.13:.075,e.mel,id==='bossa'?1800:2300);});
  c++;return e.n*p;};}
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
window.RADIO={EST,banda,fala,quieta,voz};
})();
