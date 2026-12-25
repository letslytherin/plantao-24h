/* Plantão 3: A cápsula no chão. Marca 'capsula' vale no Plantão 10. */
PLANTOES[3]={n:3,nome:'A cápsula no chão',questoes:['p3q1','p3q2','p3q3','p3q4','p3q5','p3q6','p3q7','p3q8','p3q9','p3q10'],mural:'p3m1',
resumo:'Chuva, curiosos e uma cápsula pequena no chão. Como um vestígio vira prova.',aviso:'cita uma pessoa ferida, que vai ficar bem, e a morte natural de um idoso. Nada é mostrado.',
mudou:m=>[m.capsula==='ok'?'Se um dia aparecer a arma, a cápsula pode servir de comparação.':'Um dia, alguém vai perguntar pelo pedaço que falta nessa história.',{contou:'Naira soube por mim o que houve com a cápsula antes da chegada dela.',ele:'Naira soube pelo próprio Jurandir o que houve com a cápsula.',juntos:'Jurandir e eu contamos juntos a Naira o que houve com a cápsula.'}[m.naira]||''].filter(Boolean),
fontes:[
{caso:'A cápsula no chão',rot:'real',txt:'STJ, HC 653.515, 6ª Turma, julgado em 23/11/2021. Uma prova chegou à perícia sem lacre. A falha não anula a prova sozinha: o juiz avalia se ela ainda é confiável. O caso real tratava de droga. A oficina, o vigia e a cápsula são inventados.',link:'https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/09122021-Quebra-da-cadeia-de-custodia-nao-gera-nulidade-obrigatoria-da-prova--define-Sexta-Turma.aspx'},
{caso:'A janela consertada',rot:'comum',txt:'O morador conserta o estrago antes da perícia, por medo ou por pressa.'},
{caso:'O telefonema da madrugada',rot:'comum',txt:'Uma família pergunta por que é preciso esperar pelo exame.'}],
cenas:[
async j=>{
 await j.lugar('farol3','noite','19:50');
 j.poe('eu',8.4,4,-110);j.poe('jurandir',6.4,3,-120);j.poe('iara',5.4,.7,20);j.poe('fig1',1.6,2.4,60);j.poe('fig2',2,1.3,80);j.poe('nestor',.9,3.3,70);j.poe('pmdan',9.6,2.6,-90);
 await j.titulo('Plantão 3','A cápsula no chão','Rua do Farol, ao lado do galpão. A chuva apertou.');
 const pulou=await j.aviso('Um vigia foi ferido e está fora de perigo. Nada é mostrado. Mais adiante, uma família fala da morte de um avô.');if(pulou)j.poeM('pulou','sim');else{
 await j.fala('iara','Eu estava fechando a oficina. Ouvi um estouro e a porta tremeu. O vigia do galpão já foi para o hospital, conversando. Graças a Deus.');
 await j.narra('Na porta de metal, um furo do tamanho de uma moeda. No chão, entre as poças, alguma coisa brilha.');
 await j.fala('jurandir','É uma [[vestígio|cápsula]]! A água vai levar. Deixa que eu pego.');
 await j.narra('Ele já está se abaixando. Naira, a perita, avisou que chega em vinte minutos.');}
 await j.q('p3q1',{ok:async()=>{await j.fala('eu','Jurandir, espera! Não encosta.');await j.narra('A mão dele para a um palmo do chão. Vocês esticam uma lona entre a porta e o poste, sem pisar perto. A chuva passa a cair em volta.');j.poeM('mao','parou');},
  A:async()=>{await j.narra('Jurandir pega a cápsula com um lenço e guarda no bolso da camisa. Quando você olha de novo, já não dá para dizer onde ela estava.');j.poeM('mao','pegou');},
  x:async()=>{await j.narra('Enquanto isso, duas pessoas atravessam a calçada. Uma chuta uma tampinha. Ou será que era a cápsula?');j.poeM('mao','pisaram');}},{ok:{leg:6,prova:6,conf:3},x:{leg:-7,prova:-10,conf:-3}});
 if(j.m('mao')==='pegou')await j.fala('jurandir','Achei que estava ajudando. E agora? Até ela chegar, isto aqui é responsabilidade de quem?');
 else await j.fala('jurandir','Certo, mas e até ela chegar? De quem é esse negócio no chão?');
 await j.q('p3q5',{ok:async()=>{await j.fala('jurandir','Meu, então. Fui eu que vi. Daqui eu não saio nem para espirrar.');},x:async()=>{await j.fala('jurandir','Se não é meu, vou ali tomar um café.');await j.narra('Ele dá dois passos. Você pede que volte. A lona balança sozinha.');}});
 await j.explora('Proteja o lugar até Naira chegar',[
  {id:'gente',em:[2.4,2.6],alt:1.5,rot:'Curiosos',faz:async()=>{await j.fala('nestor','A gente só quer ajudar.');await j.fala('eu','Então me ajudem ficando ali, depois do poste. E lembrem do que ouviram.');j.anda('fig1',-2.4,3.4);j.anda('fig2',-3,2.6);await j.anda('nestor',-1.8,4);j.pista('Área isolada','Os vizinhos ficaram depois do poste. Anotei os nomes.');j.ef({prova:3});}},
  {id:'pm',npc:'pmdan',rot:'Cabo Dandara',livre:1,faz:async()=>{await j.fala('pmdan','Cabo Dandara, Polícia Militar. Eu estava na ronda e cheguei primeiro. Ninguém passa daqui.');await j.fala('pmdan','Rua e ordem são comigo. Descobrir quem atirou é com vocês, da Civil. É assim que a Constituição divide.');j.pista('Quem faz o quê','Polícia Militar: farda, ronda e ordem na rua. Polícia Civil: investigação. CF, art. 144, §§ 4º e 5º.');j.ef({conf:2});}},
  {id:'furo',em:[4.2,.6],alt:1.4,rot:'Furo na porta',faz:async()=>{await j.narra('Você olha sem tocar. A borda do metal está dobrada para dentro. O tiro veio da rua.');j.pista('Furo na porta','O metal dobrou para dentro. O disparo veio do lado da rua.');j.ef({prova:3});}},
  {id:'iar',npc:'iara',rot:'Iara',faz:async()=>{await j.fala('iara','Meu vizinho de parede é o galpão. O vigia veio me pedir um copo de água. Disse que ia largar o emprego, que não gostava do que descarregavam.');j.pista('O vigia queria sair','Ele não gostava do que chegava ao galpão de madrugada.');j.ef({prova:3});}}
 ]);
 j.decide(j.certa('p3q1')?'Isolei a rua e protegi a cápsula da chuva sem tocar nela.':'Demorei a proteger a cápsula, e a cena mudou.');
},
async j=>{
 await j.lugar('farol4','noite','20:15');
 const boa=j.certa('p3q1');
 j.poe('eu',5.2,3.4,-150);j.poe('naira',3.7,2.4,150);j.poe('jurandir',6.2,2.6,-110);j.poe('iara',6.6,.8,-20);
 await j.titulo('20:15','Naira chegou','Perícia');
 await j.narra('Naira põe uma maleta no chão seco, amarra o cabelo e olha para tudo antes de olhar para vocês.');
 await j.fala('naira',boa?'Quem teve a ideia da lona? Vou querer essa pessoa em todos os meus locais.':'Alguém mexeu aqui. Não estou brigando. Só preciso saber quem, quando e onde estava antes.');
 if(j.m('mao')==='pegou')await j.narra('Jurandir tira o lenço do bolso e mostra, com o dedo no ar, onde acha que a cápsula estava. Naira escreve a palavra “acha”.');
 else if(j.m('mao')==='pisaram')await j.narra('A cápsula aparece encostada no meio-fio. Naira escreve: “posição alterada antes da perícia”.');
 await j.fala('naira','Uma pergunta que eu faço a todo mundo novo. Quando começou a história deste vestígio?');
 await j.q('p3q4',{ok:async()=>{await j.fala('naira','Exato. Começou com vocês. Eu já cheguei no segundo capítulo.');},x:async()=>{await j.fala('naira','Se fosse, tudo o que aconteceu antes não contaria. E é bem ali que a defesa vai olhar.');}});
 await j.ordem('A cápsula, do chão ao envelope',boa?'Coloque o trabalho de Naira na ordem certa.':'Naira mostra como deveria ter sido desde o começo. Coloque na ordem certa.',['Perceber que a cápsula pode ser prova','Isolar a área em volta','Fotografar e descrever onde ela está','Recolher com cuidado','Embalar sozinha, com data, hora e nome','Levar para a perícia'],'Naira fecha o envelope, cola o [[lacre]] e lê o número em voz alta. Você anota. Ela lê de novo. Você confere.');
 j.pista('Cápsula lacrada','Recolhida por Naira às 20:40. Número do lacre anotado e conferido.');
 await j.fala('jurandir','Peraí. Por que a foto vem antes, se depois você vai olhar de perto de qualquer jeito?');
 await j.q('p3q6',{ok:async()=>{await j.fala('naira','Porque, depois que eu pego, ela nunca mais estará ali. A foto é o último retrato do lugar.');},x:async()=>{await j.fala('naira','Se eu recolho primeiro, vou descrever o quê? Uma poça?');}});
 await j.narra('Jurandir se afasta para enrolar a lona. Naira fecha a maleta.');
 await j.fala('naira','Teve alguma coisa antes de eu chegar que eu precise pôr no papel?');
 await j.humana('naira',j.m('mao')==='pegou'?'Jurandir pegou a cápsula com a mão, e isso vai para o papel de qualquer jeito. Ele está de costas, enrolando a mesma ponta da lona há um minuto.':'Jurandir quase pegou a cápsula com a mão. Ele está de costas, enrolando a mesma ponta da lona há um minuto.','Como Naira fica sabendo?',[
  {t:'Conto agora, do jeito que aconteceu.',ef:{conf:2,prova:2},m:'contou',d:'Contei a Naira o que houve com a cápsula.',faz:async()=>{await j.fala('naira','Obrigada. Anotado, sem adjetivo.');await j.narra('Jurandir ouviu. Não diz nada até a delegacia.');}},
  {t:'Chamo Jurandir e espero que ele conte.',ef:{conf:4,prova:2},m:'ele',d:'Deixei que o próprio Jurandir contasse.',faz:async()=>{await j.fala('jurandir','Fui eu, doutora. Trinta e um anos de rua e a mão foi sozinha.');await j.fala('naira','A mão de todo mundo vai. Por isso eu chego cedo.');}},
  {t:'Digo: “A gente conta junto”.',ef:{conf:3,prova:2},m:'juntos',d:'Contei com Jurandir, os dois juntos.',faz:async()=>{await j.narra('Você começa a frase e Jurandir termina. Sai meio torta e inteira.');await j.fala('naira','Melhor relatório da semana.');}}
 ],'naira');
},
async j=>{
 await j.lugar('delegacia','noite','03:05');
 j.poe('eu',9,8.7,0,{senta:1});j.poe('caique',11,9.4,-60);j.poe('jurandir',13.05,13.6,-90,{senta:1});j.poe('otavio',9,.95,0,{senta:1});
 await j.titulo('03:05','O telefonema da madrugada','Segunda ocorrência');
 await j.toca('eu');
 await j.narra('Do outro lado, uma mulher fala baixo, como se houvesse gente dormindo perto.');
 await j.fala('renata','Desculpe a hora. Meu avô morreu às onze e meia, na rua, sozinho. Levaram para o exame e dizem que ainda não começaram. Esqueceram dele?');
 await j.q('p3q9',{ok:async()=>{await j.fala('eu','Não esqueceram. A lei pede uma espera, para haver certeza. Ele está sendo cuidado.');await j.fala('renata','Então é cuidado. Não é demora.');await j.narra('Ela repete a frase para alguém ao lado.');},x:async()=>{await j.fala('renata','A moça de lá me disse outra coisa. Agora não sei em quem acreditar.');await j.narra('Você ouve a respiração dela. Vai precisar ligar para a perícia e consertar isso.');}});
 if(j.m('pulou')!=='sim')await j.humana('caique','Renata não desliga. Fala que o avô gostava de assobiar antes do café.','O que você faz com o telefone na mão?',[
  {t:'Pergunto que música ele assobiava.',ef:{conf:4,ener:-2},m:'musica',d:'Ouvi Renata falar do avô às três da manhã.',faz:async()=>{await j.fala('renata','Era sempre a mesma. E sempre errada no mesmo lugar.');await j.narra('Ela ri. É um riso pequeno, e serve.');}},
  {t:'Digo o nome de quem vai ligar para ela de manhã.',ef:{conf:3},m:'nome',d:'Dei a Renata um nome e um horário para a próxima ligação.',faz:async()=>{await j.fala('renata','Obrigada. Um nome ajuda.');}},
  {t:'Fico na linha até ela querer desligar.',ef:{conf:3,ener:-2},m:'linha',d:'Fiquei na linha com Renata até ela desligar.',faz:async()=>{await j.narra('Quatro minutos quase sem palavras. No fim, ela diz boa noite, e já é quase dia.');}}
 ],'renata');
 j.desliga();
 await j.explora('Caíque ainda está acordado',[{id:'cai',npc:'caique',rot:'Caíque',faz:async()=>{
  await j.fala('caique','Sabe o que eu fico pensando? E se um dia não tiver a Naira? Nem nenhum perito?');
  await j.q('p3q8',{ok:async()=>{await j.fala('caique','Duas pessoas, com diploma e compromisso. Minha tia bióloga ia adorar.');},x:async()=>{await j.fala('caique','Humm. Minha tia bióloga disse que uma vez chamaram ela. Ela e mais uma pessoa.');}});}},...j.livres()]);
 j.decide(j.certa('p3q9')?'Expliquei a Renata por que o exame do avô precisa esperar.':'Dei a Renata uma informação errada sobre o exame do avô e precisei corrigir.');
},
async j=>{
 await j.lugar('delegacia','manha','08:10');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('silvio',2.5,8.1,90);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('08:10','A janela consertada','Primeira ocorrência');
 await j.fala('silvio','Arrombaram minha casa anteontem. Levaram o rádio do meu pai. O rapaz já confessou para o vizinho, está arrependido.');
 await j.fala('silvio','Então nem precisa de perícia, não é? Ele confessou.');
 await j.q('p3q2',{ok:async()=>{await j.fala('silvio','Mesmo confessando? Está bem. Só que tem um problema.');},x:async()=>{await j.fala('otavio','Doutora Naira vai gostar de saber que foi trocada por uma confissão de calçada.');await j.fala('silvio','De todo jeito, tem um problema.');}});
 await j.fala('silvio','Eu troquei o vidro ontem. O lixeiro já levou o velho. Choveu, minha filha estava com frio…');
 await j.narra('Ele olha para as próprias mãos. Há um corte pequeno no polegar, de quem fez o serviço sozinho.');
 await j.q('p3q3',{ok:async()=>{await j.fala('eu','Alguém mais viu a janela quebrada?');await j.fala('silvio','O vizinho segurou a escada para mim. E a menina da frente, que não perde nada.');j.pista('A janela de Sílvio','Vidro trocado antes da perícia. Duas pessoas viram o estrago.');},x:async()=>{await j.fala('silvio','Então eu estraguei tudo porque quis fechar a janela.');await j.narra('Ele vai embora sem dizer que o vizinho segurou a escada. Você descobre isso só à tarde.');}});
 j.decide(j.certa('p3q3')?'Achei testemunhas para provar o arrombamento de uma janela que já foi consertada.':'Quase deixei o caso da janela morrer por falta de vidro.');
},
async j=>{
 await j.lugar('delegacia','manha','10:30');
 const ok=j.certa('p3q1','p3q5')&&j.m('mao')==='parou';
 j.poe('eu',16.9,13.6,180);j.poe('naira',16.9,11.1,0);j.poe('jurandir',18.4,12.4,-90);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',8,12,0);
 await j.titulo('10:30','Vestígios','A cápsula vai falar');
 await j.fala('naira','Vou abrir para comparar com o banco de armas. Quem está perto aprende. O que eu faço com este lacre depois que romper?');
 await j.q('p3q7',{ok:async()=>{await j.narra('Ela põe o lacre velho dentro da embalagem nova, como quem guarda uma carta antiga.');},x:async()=>{await j.fala('naira','Daqui a um ano alguém vai perguntar se fui eu mesma que abri. O papel precisa responder por mim.');}});
 j.poeM('capsula',ok&&j.certa('p3q7')?'ok':'x');
 await j.fala('jurandir','E se um dia chega um envelope sem lacre? Joga tudo fora?');
 await j.q('p3q10',{ok:async()=>{await j.fala('naira','Isso. Nem sempre morre. Mas eu prefiro não deixar nenhuma prova por um fio.');},x:async()=>{await j.fala('naira','O tribunal foi mais cuidadoso do que isso. Nem cai sozinha, nem passa sem pergunta.');}});
 if(j.m('capsula')==='ok'){await j.fala('naira','A marca é nítida. Se um dia aparecer a arma, esta cápsula reconhece.');j.pista('Marca da cápsula','Nítida. Dá para comparar com uma arma, se ela aparecer.');j.ef({prova:5});}
 else{await j.fala('naira','Consigo ler a marca. Mas vou ter de escrever que há um pedaço da história sem dono. A defesa vai perguntar.');j.pista('Marca da cápsula','Dá para ler, mas a história do vestígio tem uma falha.');}
 await j.fala('jurandir','O vigia ligou do hospital. Está bem e com fome. Disse que, quando sair, quer conversar. Não por telefone.');
 j.pista('O vigia quer falar','Pediu para conversar pessoalmente, quando sair do hospital.');
 await j.narra('Jurandir demora na porta. Olha para a própria mão, abre e fecha.');
 await j.fala('jurandir',ok?'Obrigado por ter me parado ontem, {nome}. A mão já ia sozinha.':'Na próxima eu espero, {nome}. Me segura pela camisa, se precisar.');
 j.fim(j.m('capsula')==='ok'?'A cápsula está lacrada e a história dela não tem buracos.':'A cápsula foi examinada, mas o laudo registra uma falha na história dela.');
}]};
