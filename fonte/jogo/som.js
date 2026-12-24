/* Sons feitos por código (Web Audio). Nenhum arquivo externo. */
(function(){'use strict';let C=null,m,chuva,mus,ligado=true,tm=null,passo=0;
const AC=[[196,246.9,293.7,370],[164.8,207.7,246.9,329.6],[146.8,220,277.2,329.6],[130.8,196,246.9,329.6]],MEL=[587.3,493.9,440,370,329.6,293.7];
function ini(){if(C||!ligado)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{C=new A();}catch(e){return;}m=C.createGain();m.gain.value=.5;m.connect(C.destination);
 const n=C.createBuffer(1,C.sampleRate*3,C.sampleRate),d=n.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=.97*b+.03*(Math.random()*2-1);d[i]=b*5+(Math.random()*2-1)*.12;}
 const s=C.createBufferSource();s.buffer=n;s.loop=true;const f=C.createBiquadFilter();f.type='bandpass';f.frequency.value=1100;f.Q.value=.4;chuva=C.createGain();chuva.gain.value=.11;s.connect(f).connect(chuva).connect(m);s.start();mus=C.createGain();mus.gain.value=.32;mus.connect(m);toca();}
function nota(f,t,d,v,tipo,saida){const o=C.createOscillator(),g=C.createGain(),q=C.createBiquadFilter();q.type='lowpass';q.frequency.value=1400;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(d*.3,.9));g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(q).connect(g).connect(saida||mus);o.start(t);o.stop(t+d+.1);}
function toca(){clearTimeout(tm);if(!C||!ligado)return;const t=C.currentTime+.05,a=AC[passo++%4];a.forEach((f,i)=>nota(f/2,t+i*.12,6.4,.1,'sine'));for(let i=0;i<3;i++)if(Math.random()<.6)nota(MEL[Math.floor(Math.random()*6)],t+.8+i*1.6+Math.random()*.4,2.4,.055,'triangle');tm=setTimeout(toca,5600);}
const E={pagina:()=>nota(520,C.currentTime,.12,.05,'triangle',m),certo:()=>[523,659,784].forEach((f,i)=>nota(f,C.currentTime+i*.11,.7,.12,'sine',m)),erro:()=>[294,247].forEach((f,i)=>nota(f,C.currentTime+i*.18,.8,.12,'sine',m)),fita:()=>{for(let i=0;i<14;i++)nota(900-i*45,C.currentTime+i*.07,.1,.05,'sawtooth',m);},pista:()=>[660,880].forEach((f,i)=>nota(f,C.currentTime+i*.08,.35,.07,'triangle',m))};
window.SOM={ini,liga(b){ligado=b;if(!b){clearTimeout(tm);C&&C.suspend();}else if(C){C.resume();toca();}else ini();},ef(n){if(C&&ligado&&C.state==='running')try{E[n]();}catch(e){}}};
document.addEventListener('visibilitychange',()=>{if(!C)return;if(document.hidden){clearTimeout(tm);C.suspend();}else if(ligado){C.resume();toca();}});
})();
