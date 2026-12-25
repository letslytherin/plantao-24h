/* Extra 10: A folha que falta (Contabilidade). Fora da história dos doze. As contas p22q91 a p22q96 ficam em contas.js. */
PLANTOES[22]={n:22,extra:1,nome:'A folha que falta',questoes:Array.from({length:13},(x,i)=>'p22q'+(i+1)),
resumo:'No livro da associação dos feirantes, a página 41 é seguida pela 43. Metade da feira já escolheu um culpado.',
mudou:m=>[{mural:'As contas da associação agora ficam no mural, todo dia 5. Gilson é quem prega o papel.',aula:'Luzia ensina os feirantes a ler o livro, às segundas. Gilson senta na primeira fila.'}[m.gilson]||''].filter(Boolean),
fontes:[{caso:'A folha que falta',rot:'comum',txt:'Livro mal explicado gera suspeita, mesmo sem desvio. A associação, os números e as pessoas são inventados.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','manha','08:40');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('joana',2.5,8.1,90);j.poe('gilson',3,9.6,70);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão extra 10','A folha que falta','Balcão da delegacia. Oito e quarenta.');
 await j.fala('joana','O livro da associação pula da página 41 para a 43. A 42 é a do mês da festa. E o presidente é ele.');
 await j.fala('gilson','Eu nem sabia que tinha número na página!');
 await j.narra('O livro é de capa dura, com as pontas gastas. Cheira a café.');
 await j.q('p22q3',{ok:async()=>{await j.fala('otavio','É o Diário. Dia após dia. Por isso um dia que falta chama atenção.');}});
 await j.fala('joana','Alguém arrancou. Para esconder um erro. Ou coisa pior.');
 await j.q('p22q5',{x:async()=>{await j.fala('otavio','Em livro contábil, errar pode. Apagar, não.');}});
 j.decide('Pedi o livro inteiro para exame antes de falar em desvio.');
 j.pista('O livro','Da página 41, passa para a 43.');
},
async j=>{
 await j.lugar('delegacia','manha','10:00');
 j.poe('eu',9,3.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('luzia',7.4,2.5,50);j.poe('caique',10.8,3,-140);j.poe('gilson',1.3,10,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('10:00','Luzia lê o livro','Mesa de Otávio');
 await j.fala('luzia','Depois do caderno da padaria, fui estudar contabilidade. Posso olhar?');
 await j.fala('luzia','Primeiro, a lista de contas que eles usam. Sem ela, a gente lê o livro no escuro.');
 await j.q('p22q1',{});
 await j.fala('caique','Dá para refazer a página 42 por outro caminho? Pelo outro livro?');
 await j.q('p22q4',{ok:async()=>{await j.fala('luzia','Isso! O que falta na data aparece na conta. São dois caminhos para o mesmo lugar.');},x:async()=>{await j.fala('luzia','O Razão. O que falta na data aparece na conta.');}});
 await j.narra('No Razão, a conta Mesas tem uma entrada de mil reais no mês da festa.');
 await j.q('p22q6',{ok:async()=>{await j.fala('luzia','Mil de um lado, quatrocentos e seiscentos do outro. Empatou.');}});
 await j.fala('caique','E por que as vendas da festa não aparecem mais neste ano?');
 await j.q('p22q2',{});
 j.pista('O outro caminho','O Razão mostra a compra de mesas feita no mês da página 42.');
},
async j=>{
 await j.lugar('feira','tarde','14:20');
 j.poe('eu',-3.4,2.8,-160);j.poe('joana',-2.2,1.2,30);j.poe('luzia',-6.4,3,120);j.poe('gilson',2.6,1.9,180);j.poe('fig2',4.4,3,-160);
 await j.titulo('14:20','Conta por conta','A barraca da associação');
 await j.fala('joana','E o salário da moça da limpeza? Ela recebe menos do que está no livro. Para onde vai o resto?');
 await j.q('p22q7',{ok:async()=>{await j.fala('luzia','O resto foi para a previdência dela. Está aqui o comprovante.');}});
 await j.q('p22q8',{x:async()=>{await j.fala('luzia','O FGTS não sai do bolso dela. Sai da associação.');}});
 await j.explora('Procure o que ainda não bate',[
  {id:'ext',em:[-5.5,1],alt:1.3,rot:'Pasta do banco',faz:async()=>{await j.narra('O extrato tem 300 reais a mais que o livro. No canhoto, um cheque de 300 para o eletricista.');j.pista('O cheque do eletricista','Emitido no dia 30. Ainda não foi descontado.');j.ef({prova:4});}},
  {id:'gil',npc:'gilson',rot:'Gilson',faz:async()=>{await j.fala('gilson','Eu levo o livro para casa, para entender. Leio na cozinha, tomando café. Não entendo nada.');j.pista('O café','Gilson lê o livro na cozinha.');j.ef({prova:4});}}]);
 await j.q('p22q13',{ok:async()=>{await j.fala('joana','Então o banco não está errado. E ele também não.');}});
 await j.fala('joana','E a venda da festa? O livro diz um valor em cima e outro embaixo.');
 await j.q('p22q11',{});
},
async j=>{
 await j.lugar('delegacia','tarde','16:30');
 j.poe('eu',9,6.4,180);j.poe('naira',8,8.4,150);j.poe('luzia',10.4,7.6,-150);j.poe('gilson',12.4,10.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('16:30','A folha','Bancada de Naira');
 await j.fala('gilson','Para pagar o palco, eu troquei uns papéis no banco. Peguei o dinheiro antes. Isso é crime?');
 await j.q('p22q9',{ok:async()=>{await j.fala('luzia','Não é crime. É só caro. E está anotado.');}});
 await j.q('p22q10',{});
 await j.fala('gilson','E o caminhão da associação? Vou pagar por cinco anos.');
 await j.q('p22q12',{x:async()=>{await j.fala('luzia','O que vence no ano que vem fica de um lado. O resto espera do outro.');}});
 await j.narra('Naira passa o livro por cima da luz. A página 41 é mais grossa que as outras.');
 await j.fala('naira','Duas folhas coladas. O cheiro é de café com açúcar.');
 await j.narra('Com vapor e paciência, a folha se abre. No canto, o número 42. Nada riscado, nada faltando.');
 j.pista('A página 42','Estava colada na 41, com café. Os números batem com o Razão.');
 j.decide(j.certa('p22q4','p22q6')?'Refiz a página pelo Razão antes de ela aparecer.':'A página 42 apareceu inteira, colada na 41.');
 await j.humana('gilson','Gilson olha a mancha de café. A feira inteira ainda acha que ele roubou.','O que você sugere?',[
  {t:'Ponha as contas no mural, todo mês, para qualquer um ler.',ef:{conf:5,leg:2},m:'mural',d:'Sugeri a Gilson publicar as contas no mural da feira.',faz:async()=>{await j.fala('gilson','Com letra grande. E longe do café.');}},
  {t:'Peça a Luzia que ensine a turma a ler o livro.',ef:{conf:5},m:'aula',d:'Sugeri que Luzia ensinasse os feirantes a ler o livro.',faz:async()=>{await j.fala('luzia','Às segundas, que a feira é fraca. Eu levo o bolo.');}}],'gilson');
 await j.narra('Joana está na porta. Ouviu tudo.');
 await j.fala('joana','Gilson, eu falei alto que foi você. Amanhã eu falo alto que não foi.');
 j.fim('A página 42 nunca saiu do livro. As contas da associação estão certas, e a capa agora é de plástico.');
}]};
