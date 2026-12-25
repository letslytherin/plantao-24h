/* Extra 9: A caixa de botões (Raciocínio Lógico). Fora da história dos doze. As contas p21q91 a p21q98 ficam em contas.js. */
PLANTOES[21]={n:21,extra:1,nome:'A caixa de botões',questoes:Array.from({length:12},(x,i)=>'p21q'+(i+1)),
resumo:'Sumiu do armarinho uma caixa de botões antigos. Três pessoas têm certeza de quem foi. Certeza não é prova.',
mudou:m=>[{lista:'Valdemar pendurou uma lista na parede: o que guardou, onde e em que dia. Josué confere com ele.',filha:'Valdemar ligou para a filha. Ela vem aos sábados e arruma as prateleiras com ele.'}[m.valdemar]||''].filter(Boolean),
fontes:[{caso:'A caixa de botões',rot:'comum',txt:'Muita coisa dada como furtada aparece guardada em outro lugar. A loja, a caixa e as pessoas são inventadas.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','manha','09:20');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('valdemar',2.5,8.1,90);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão extra 9','A caixa de botões','Balcão da delegacia. Nove e vinte.');
 await j.fala('valdemar','Levaram a caixa de botões da minha mulher. Botão de madrepérola. Ela juntou por quarenta anos.');
 await j.fala('valdemar','E eu sei quem foi. O Josué ainda tem a chave. Quem tem chave entra. Logo, foi ele.');
 await j.narra('Não é a primeira vez que ele chega com esse nome. Caíque para de escrever no “logo”.');
 await j.q('p21q1',{ok:async()=>{await j.fala('caique','Então eu posso perguntar se o “logo” dele tem trilho.');},x:async()=>{await j.fala('otavio','Uma coisa é a frase ser verdadeira. Outra é uma frase puxar a outra.');}});
 await j.fala('valdemar','E a porta está arranhada! Se arrombam, a porta fica arranhada. Então, arrombaram.');
 await j.q('p21q2',{ok:async()=>{await j.fala('valdemar','É… O carrinho de entrega também bate nela.');},x:async()=>{await j.fala('caique','O carrinho de entrega também arranha porta. Eu mesmo já arranhei uma.');}});
 j.decide('Não escrevi o nome de Josué como suspeito só porque ele tinha a chave.');
},
async j=>{
 await j.lugar('loja','manha','10:30');
 j.poe('eu',5.5,7.2,180);j.poe('caique',6.6,7.3,180);j.poe('valdemar',7.4,1.6,0);j.poe('josue',3,3.4,140);
 await j.titulo('10:30','O armarinho','Fitas, linhas e muitas prateleiras');
 await j.fala('josue','Trabalhei aqui três anos. Tenho a chave porque ele nunca pediu de volta. Pode levar.');
 await j.explora('Olhe a loja antes de ouvir mais palpites',[
  {id:'cad',em:[8.4,2.9],alt:1.2,rot:'Caderno de vendas',faz:async()=>{await j.narra('O caderno está em dia. Nenhum recibo de botões de madrepérola, em mês nenhum.');j.pista('Sem recibo','A caixa não aparece em nenhuma venda.');j.ef({prova:4});}},
  {id:'jos',npc:'josue',rot:'Josué',faz:async()=>{await j.fala('josue','Mais gente tem chave: eu, o entregador, a moça da limpeza. E ele troca tudo de lugar quando fica com saudade.');j.pista('Trocar de lugar','Valdemar muda as caixas de prateleira.');j.ef({prova:4});}}]);
 await j.fala('caique','Ele anota toda venda. Se tivesse vendido sem lembrar, estaria no caderno.');
 await j.q('p21q3',{ok:async()=>{await j.fala('caique','Então vendida ela não foi. Uma porta a menos.');}});
 await j.fala('valdemar','Aprendiz com chave, gente da travessa com chave… Para mim, foi um aprendiz da travessa.');
 await j.q('p21q5',{x:async()=>{await j.narra('Você desenha três rodas no verso de um papel de embrulho. Duas delas não precisam se tocar.');}});
 await j.fala('caique','Ele acha que uma chave abre a loja inteira. É assim?');
 await j.q('p21q7',{ok:async()=>{await j.fala('josue','Cada armário tem a sua. Chave que abre tudo, só a dele.');}});
},
async j=>{
 await j.lugar('loja','tarde','14:00');
 j.poe('eu',5.5,7.2,180);j.poe('caique',6.6,7.3,180);j.poe('valdemar',7.4,1.6,0);j.poe('lucia',3,3.4,140);
 await j.titulo('14:00','Três vizinhos','Lúcia trouxe papel quadriculado');
 await j.fala('lucia','Perguntei na rua. Um diz que alguém viu a caixa sair. Eu perguntei a todos. E então?');
 await j.q('p21q6',{ok:async()=>{await j.fala('lucia','Nenhuma viu. Cinco pessoas, cinco “ouvi dizer”.');}});
 await j.fala('caique','Dá para escrever isso em símbolo? Já vi na prova e pulei.');
 await j.q('p21q8',{x:async()=>{await j.fala('lucia','Leia em voz alta. Símbolo é só uma frase com pressa.');}});
 await j.fala('lucia','Agora meça comigo. A planta da loja está aqui, e as prateleiras têm números.');
 await j.q('p21q12',{});
 await j.q('p21q9',{ok:async()=>{await j.fala('valdemar','Um terço! É a parte da loja que eu ainda não olhei.');}});
 j.pista('Ninguém viu','Nenhum vizinho viu a caixa sair da loja.');
},
async j=>{
 await j.lugar('loja','tarde','16:10');
 j.poe('eu',5.5,7.2,180);j.poe('caique',6.6,7.3,180);j.poe('valdemar',7.4,1.6,0);j.poe('josue',3,3.4,140);
 await j.titulo('16:10','A prateleira do alto','Falta um terço da loja');
 await j.fala('josue','Os armários eu já abri, um por um. No depósito também não está.');
 await j.q('p21q4',{ok:async()=>{await j.narra('Todos olham para cima ao mesmo tempo.');},x:async()=>{await j.fala('josue','Se não está no depósito, está na prateleira. E prateleira alta, só ele mexe.');}});
 await j.fala('caique','Cada linha da prateleira é uma linha da tabela, e cada coluna é uma cor. Que loja organizada!');
 await j.q('p21q11',{});
 await j.fala('caique','A escada aguenta menos de um tanto de peso. Deixa eu fazer a conta antes de subir.');
 await j.q('p21q10',{x:async()=>{await j.fala('josue','Teste com zero, rapaz. Zero ninguém erra.');}});
 await j.narra('Josué sobe. Atrás de um rolo de fita azul, uma caixa de lata. Em cima, um papel com a letra de Valdemar: “Aqui não esqueço”.');
 j.pista('A caixa','Na prateleira mais alta, com um bilhete do próprio Valdemar.');
 await j.humana('valdemar','Valdemar segura o bilhete. Reconhece a letra. Não se lembra de ter escrito.','O que você diz?',[
  {t:'Vamos fazer uma lista na parede? O que guardou e onde.',ef:{conf:5},m:'lista',d:'Sugeri a Valdemar uma lista na parede, feita com Josué.',faz:async()=>{await j.fala('josue','Eu passo aqui às sextas e confiro com o senhor. E a chave, quer de volta?');await j.fala('valdemar','Não. Fique com ela.');}},
  {t:'Tem alguém da família com quem o senhor queira falar?',ef:{conf:5},m:'filha',d:'Perguntei a Valdemar se queria falar com alguém da família.',faz:async()=>{await j.fala('valdemar','A minha filha. Ela diz que eu ando esquecido. Eu digo que é ela que liga pouco.');}}],'valdemar');
 await j.fala('valdemar','Josué, eu falei o seu nome na delegacia. De novo.');
 await j.fala('josue','Eu soube. Da próxima vez que sumir alguma coisa, o senhor me liga antes.');
 j.fim('A caixa nunca saiu da loja. Os botões estão na vitrine, com o nome da mulher de Valdemar.');
}]};
