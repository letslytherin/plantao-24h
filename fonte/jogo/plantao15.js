/* Extra 3: O caderno da padaria (Contabilidade). Fora da história dos doze. */
PLANTOES[15]={n:15,extra:1,nome:'O caderno da padaria',questoes:Array.from({length:14},(x,i)=>'p15q'+(i+1)),
resumo:'Moacir acha que alguém da padaria levou dinheiro. Antes de acusar, a equipe abre o caderno de contas.',
mudou:m=>[{desculpa:'Moacir pediu desculpas a Luzia na frente de todos. Ela aceitou e pediu um aumento.',tempo:'Moacir e Luzia conversaram sozinhos, depois que vocês saíram. No dia seguinte, ela abriu a padaria.'}[m.luzia]||''].filter(Boolean),
fontes:[{caso:'O caderno da padaria',rot:'comum',txt:'O dono confunde erro de anotação com furto e desconfia de quem trabalha com ele. A padaria e os números são inventados.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','manha','08:10');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('moacir',2.5,8.1,90);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão extra 3','O caderno da padaria','Balcão da delegacia. Oito e dez da manhã.');
 await j.narra('Moacir põe no balcão um caderno grosso, com farinha entre as folhas.');
 await j.fala('moacir','Vendi mais e tenho menos dinheiro. Alguém está me levando. Só pode ser a Luzia, que fica no caixa.');
 await j.fala('otavio','Antes do nome dela, o caderno. O senhor sabe para que ele serve?');
 await j.q('p15q1',{ok:async()=>{await j.fala('moacir','Para decidir? Eu achava que era para o imposto.');}});
 await j.fala('moacir','O banco também pediu para ver. Para me emprestar.');
 await j.q('p15q2',{x:async()=>{await j.fala('otavio','Quem está dentro já sabe. O relatório é para quem está do lado de fora e precisa confiar.');}});
 await j.fala('caique','E como a gente sabe se dá para confiar no caderno?');
 await j.q('p15q3',{});
 j.decide('Pedi o caderno antes de aceitar uma acusação.');
},
async j=>{
 await j.lugar('delegacia','manha','09:00');
 j.poe('eu',9,3.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('moacir',7.4,2.5,50);j.poe('caique',10.8,3,-140);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('09:00','Dois lados','Mesa de Otávio');
 await j.narra('Otávio traça um risco no meio da folha. De um lado, o que a padaria tem. Do outro, de onde veio.');
 await j.fala('moacir','O forno novo eu ainda estou pagando. É meu ou não é?');
 await j.q('p15q4',{x:async()=>{await j.fala('otavio','Quem usa, decide e fica com o ganho é o senhor. O papel vem depois.');}});
 await j.fala('caique','Aqui tem uma conta esquisita: “Depreciação acumulada”. Está no meio dos bens, mas parece ao contrário.');
 await j.q('p15q5',{ok:async()=>{await j.fala('caique','É o desgaste do forno. Mora com os bens, mas puxa para baixo.');}});
 await j.fala('otavio','Vamos anotar a compra do forno do jeito certo.');
 await j.q('p15q6',{x:async()=>{await j.fala('otavio','Os dois lados têm de empatar, e cada coisa do seu lado.');}});
 j.pista('A compra do forno','Custou 10 mil: 4 mil à vista e 6 mil a prazo.');
 await j.fala('moacir','Mas o meu contador fez um tal de balancete. E bateu!');
 await j.q('p15q7',{});
 await j.q('p15q8',{ok:async()=>{await j.narra('Otávio para o dedo em uma linha. Não diz nada. Vira o caderno para você.');},x:async()=>{await j.fala('otavio','Bater quer dizer que os lados empatam. Não quer dizer que cada coisa está no lugar.');}});
 j.pista('Linha estranha','O balancete fecha, mas pode haver compra anotada na conta errada.');
},
async j=>{
 await j.lugar('delegacia','manha','10:20');
 j.poe('eu',10.4,2.4,-120);j.poe('otavio',9,.95,0,{senta:1});j.poe('moacir',7.6,2.4,60);j.poe('luzia',5.6,2.2,60);j.poe('caique',11.4,4,-150);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('10:20','A linha errada','Luzia chegou');
 await j.fala('luzia','Ele me ligou perguntando se eu tinha algo para contar. Tenho: o caderno está errado desde o forno.');
 await j.narra('Ela aponta. O forno inteiro foi anotado como despesa do mês. Os 6 mil que faltam pagar nem aparecem.');
 await j.q('p15q9',{ok:async()=>{await j.fala('luzia','Foi o que eu disse em março. Ninguém ouviu.');}});
 await j.q('p15q10',{x:async()=>{await j.fala('otavio','Pense em uma emergência. O que o senhor usa primeiro: o caixa ou o forno?');}});
 await j.fala('otavio','Agora o resultado. Para treinar, uma loja com números redondos.');
 await j.q('p15q11',{x:async()=>{await j.fala('otavio','Um degrau por vez. Os salários moram mais embaixo.');}});
 await j.fala('caique','Então salário vai na foto ou no filme?');
 await j.q('p15q12',{ok:async()=>{await j.fala('caique','O gasto vai no filme. O que falta pagar vai na foto.');}});
 j.pista('O forno no lugar errado','Foi anotado como despesa do mês. Por isso o lucro pareceu sumir.');
 j.decide(j.certa('p15q8','p15q9')?'Achei no caderno o erro que parecia furto.':'Luzia mostrou o erro do caderno antes de mim.');
},
async j=>{
 await j.lugar('loja','tarde','15:30');
 j.poe('eu',5.5,7.2,180);j.poe('caique',6.6,7.3,180);j.poe('moacir',7.4,1.6,0);j.poe('luzia',3,3.4,140);
 await j.titulo('15:30','Fechando a conta','No comércio de um vizinho, conferindo as notas');
 await j.narra('Falta achar 50 reais. Moacir trouxe as notas numa caixa de bolo.');
 await j.explora('Procure os 50 reais que faltam',[
  {id:'nota',em:[8.4,2.9],alt:1.2,rot:'Caixa de notas',faz:async()=>{await j.narra('Um recibo do fornecedor de farinha: dívida de 1.000, paga com 1.050. O pagamento atrasou três dias.');j.pista('Os 50 reais','Foram juros por atraso, não furto.');j.ef({prova:4});}},
  {id:'luz',npc:'luzia',rot:'Luzia',faz:async()=>{await j.fala('luzia','Eu avisei que a conta vencia na sexta. Ele pagou na segunda.');j.ef({conf:2});}}]);
 await j.q('p15q13',{ok:async()=>{await j.fala('moacir','Então o ladrão era o atraso.');}});
 await j.fala('caique','E esta nota do mercado, com um imposto dentro do preço?');
 await j.q('p15q14',{});
 await j.narra('Moacir fecha o caderno. Luzia está de braços cruzados, perto da porta.');
 await j.humana('moacir','Não houve furto. Moacir sabe disso agora. Ele olha para você, como quem pede uma ideia.','O que você diz?',[
  {t:'O senhor a acusou em voz alta. Peça desculpas em voz alta.',ef:{conf:5},m:'desculpa',d:'Disse a Moacir que a desculpa devia ser tão alta quanto a acusação.',faz:async()=>{await j.fala('moacir','Luzia, eu errei. O caderno estava errado, e eu mais ainda.');}},
  {t:'Conversem com calma, sem plateia. Nós já vamos.',ef:{conf:3,ener:2},m:'tempo',d:'Deixei Moacir e Luzia conversarem sem plateia.',faz:async()=>{await j.narra('Vocês saem devagar. Pela vitrine, dá para ver Luzia descruzar os braços.');}}],'luzia');
 j.fim('Não houve furto: o forno estava na conta errada, e os 50 reais eram juros. Ninguém foi acusado no papel.');
}]};
