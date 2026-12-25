/* Extra 8: A pesquisa da feira (Estatística). Fora da história dos doze. As contas p20q91 a p20q96 ficam em contas.js. */
PLANTOES[20]={n:20,extra:1,nome:'A pesquisa da feira',questoes:Array.from({length:12},(x,i)=>'p20q'+(i+1)),
resumo:'Uma pesquisa diz que quase todos se sentem seguros na feira. Amanhã, com base nela, vão desligar metade das luzes da praça.',
mudou:m=>[{nome:'Igor apresentou a pesquisa nova e contou, ele mesmo, onde tinha errado.',lucia:'Lúcia apresentou a pesquisa nova. Igor passou os gráficos.'}[m.igor]||''].filter(Boolean),
fontes:[{caso:'A pesquisa da feira',rot:'comum',txt:'Pesquisa que só ouve quem está por perto dá resultado torto, mesmo sem ninguém mentir. A feira, os números e as pessoas são inventados.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','manha','08:30');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('joana',2.5,8.1,90);j.poe('lucia',3,9.6,70);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão extra 8','A pesquisa da feira','Balcão da delegacia. Oito e meia.');
 await j.fala('joana','Vão apagar metade das luzes da feira! Diz que uma pesquisa provou que ninguém tem medo.');
 await j.fala('lucia','A pesquisa é do Igor, meu aluno. Ele é sério. Mas alguma coisa ali não fecha.');
 await j.narra('A folha tem um número grande no alto: “95% se sentem seguros”. Embaixo, em letra pequena: “20 entrevistados”.');
 await j.q('p20q1',{ok:async()=>{await j.fala('lucia','Isso. A pergunta é se vinte falam por seiscentos.');}});
 await j.fala('caique','Vinte pessoas. Quem eram essas vinte?');
 await j.q('p20q2',{ok:async()=>{await j.fala('lucia','Os amigos dele. Todos de dezessete anos. Todos vão embora às onze da manhã.');},x:async()=>{await j.fala('lucia','Ele me contou: eram os amigos que estavam por perto. Ninguém foi sorteado.');}});
 j.pista('Os vinte','Eram colegas de Igor. Nenhum vai à feira à noite.');
 j.decide('Fui ver quem tinha respondido, antes de acreditar no número.');
},
async j=>{
 await j.lugar('feira','manha','10:10');
 j.poe('eu',-3.4,2.8,-160);j.poe('igor',-2.2,1.2,30);j.poe('lucia',-6.4,3,120);j.poe('gilson',2.6,1.9,180);j.poe('fig2',4.4,3,-160);
 await j.titulo('10:10','Entre as barracas','Igor e a prancheta');
 await j.fala('igor','Eu não inventei nada. Perguntei, anotei e somei. A conta está certa.');
 await j.explora('Ouça quem ficou de fora',[
  {id:'gil',npc:'gilson',rot:'Gilson',faz:async()=>{await j.fala('gilson','Ninguém me perguntou. Eu desmonto a barraca às dez da noite, no escuro. Se quiser saber, eu tenho medo.');j.pista('Gilson','Trabalha até as dez da noite. Não foi ouvido.');j.ef({prova:3});}},
  {id:'luz',em:[-5.5,1],alt:1.3,rot:'Poste',faz:async()=>{await j.narra('O poste tem uma fita amarela: “desligar a partir de amanhã”. Fica bem em cima da saída para a rua.');j.pista('A fita no poste','A luz da saída seria apagada.');j.ef({prova:3});}}]);
 await j.fala('igor','Então eu pergunto a mais gente. Volto amanhã de manhã e ouço cem!');
 await j.q('p20q5',{ok:async()=>{await j.fala('igor','Cem pessoas da manhã ainda são só da manhã. Que raiva. Faz sentido.');},x:async()=>{await j.fala('lucia','Se a panela está furada, não adianta pôr mais água.');}});
 await j.fala('lucia','Dá para sortear quadras em volta da feira e bater em todas as portas delas.');
 await j.q('p20q3',{});
 await j.fala('gilson','E os feirantes? E quem só passa? É gente diferente, com medo diferente.');
 await j.q('p20q4',{ok:async()=>{await j.fala('igor','Um pouco de cada grupo, com sorteio. Anotado.');}});
},
async j=>{
 await j.lugar('delegacia','tarde','15:00');
 j.poe('eu',9,6.4,180);j.poe('naira',8,8.4,150);j.poe('igor',10.4,7.6,-150);j.poe('caique',12.4,10.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('15:00','A lista e o sorteio','Quatro horas de porta em porta');
 await j.fala('igor','Ouvimos sessenta, com sorteio: gente da manhã, da tarde e da noite. E se a gente ouvisse os seiscentos?');
 await j.q('p20q6',{ok:async()=>{await j.fala('naira','Eu já vi laudo perfeito com o nome trocado. Ouvir todos não salva ninguém de anotar errado.');}});
 await j.fala('naira','Agora mostre os dados sem maquiagem. Que desenho você vai usar?');
 await j.q('p20q7',{x:async()=>{await j.fala('naira','Pizza é para fatia. Tempo em faixas pede barra colada em barra.');}});
 await j.fala('caique','E esta caixinha com dois risquinhos? Parece um bombom com antenas.');
 await j.q('p20q8',{ok:async()=>{await j.fala('caique','A metade do meio. O bombom é a metade do meio.');}});
 j.pista('A amostra nova','Sessenta pessoas sorteadas, de todos os horários.');
},
async j=>{
 await j.lugar('delegacia','noite','18:30');
 j.poe('eu',9,6.4,180);j.poe('naira',8,8.4,150);j.poe('igor',10.4,7.6,-150);j.poe('lucia',12.4,10.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('18:30','O que os números dizem','A reunião é às oito');
 await j.fala('igor','O gasto médio deu quarenta reais. Mas quase ninguém gasta quarenta. Errei a conta?');
 await j.q('p20q9',{ok:async()=>{await j.fala('naira','Meia dúzia compra para restaurante. Eles puxam a média pela manga.');}});
 await j.q('p20q11',{x:async()=>{await j.fala('naira','Escreva a fila de novo, com o mil no fim. Quem ficou no meio?');}});
 await j.q('p20q10',{ok:async()=>{await j.fala('igor','Leptocúrtica. Parece nome de dinossauro.');}});
 await j.fala('lucia','Última: medo de escuro e medo de moto. Quem tem um não tem o outro?');
 await j.q('p20q12',{});
 await j.humana('igor','Igor segura a pesquisa nova. Na reunião, alguém vai perguntar o que havia de errado com a primeira.','O que você diz a ele?',[
  {t:'Apresente você. E conte onde errou.',ef:{conf:5,leg:2},m:'nome',d:'Disse a Igor para apresentar a pesquisa e contar o próprio erro.',faz:async()=>{await j.fala('igor','Vou começar por essa parte. Depois fica mais fácil.');}},
  {t:'Lúcia pode apresentar, se você preferir.',ef:{conf:4,ener:2},m:'lucia',d:'Ofereci que Lúcia apresentasse a pesquisa no lugar de Igor.',faz:async()=>{await j.narra('Ele respira fundo e entrega a pasta à professora. Fica com os gráficos.');}}],'igor');
},
async j=>{
 await j.lugar('praca','noite','20:00',{seco:1});
 j.poe('eu',-1.6,3.4,-140);j.poe('igor',-.4,3.6,-150);j.poe('lucia',-2.8,3.9,120);j.poe('joana',.2,2.7,-110);j.poe('nestor',-3,1.2,40);
 await j.titulo('20:00','A reunião','Praça da Maré Alta, debaixo do poste');
 await j.narra('Cadeiras de plástico em roda. O gráfico passa de mão em mão. De manhã, quase todos se sentem seguros. À noite, menos da metade.');
 await j.fala('igor','A primeira pesquisa estava errada. Eu só perguntei a quem era parecido comigo.');
 await j.narra('Ninguém ri. Seu Nestor levanta a mão e pergunta quanto custa uma lâmpada.');
 await j.fala('joana','Então as luzes ficam?');
 await j.narra('Ficam. E a da saída ganha uma irmã.');
 await j.fala('nestor','Eu, por mim, nunca tive medo do escuro. Mas não me perguntaram. Podiam ter perguntado.');
 j.fim('As luzes da feira continuam acesas. A pesquisa nova está presa no poste, com o nome de Igor embaixo.');
}]};
