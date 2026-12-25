/* Plantão 2: A carta sem nome. O envelope vem fechado com uma costura azul (pista para o Plantão 10). */
PLANTOES[2]={n:2,nome:'A carta sem nome',questoes:['p2q1','p2q2','p2q3','p2q4','p2q5','p2q6','p2q7','p2q8','p2q9','p2q10'],mural:'p2m1',
resumo:'Uma denúncia anônima, um galpão e muita pressa. Como o inquérito nasce, anda e termina.',
mudou:m=>[{contou:'A rua do Farol sabe que alguém escreveu uma carta.',protegeu:'Quem escreveu a carta continua sem ser procurado.',calou:'A rua do Farol percebeu que eu não podia responder.'}[m.carta]||'',m.zuleide==='ok'?'Dona Zuleide sabe que a decisão é dela e até quando pode decidir.':'Dona Zuleide saiu com uma informação errada sobre a própria decisão.',m.fio==='viu'?'Anotei no caderno a costura azul do envelope.':''].filter(Boolean),
fontes:[
{caso:'A carta sem nome',rot:'real',txt:'STF, HC 181.020, decisão do relator de 29/10/2020. Escuta telefônica apoiada só em denúncia anônima é prova ilícita. Antes é preciso checar os fatos. A rua do Farol, o galpão e a carta são inventados.',link:'https://portal.stf.jus.br/noticias/verNoticiaDetalhe.asp?idConteudo=454388'},
{caso:'Dona Zuleide não decidiu',rot:'comum',txt:'Ameaça numa briga por ponto de venda, com a vítima ainda em dúvida.'},
{caso:'O telefonema de cima',rot:'comum',txt:'Um superior pede, por telefone, que a investigação mude de mãos. A regra é a da Lei 12.830/2013.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','manha','07:10');
 j.poe('eu',1.4,8,90);j.poe('caique',3,8.6,-120);j.poe('iracema',5.2,8.2,-90);j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});j.poe('wagner',7.4,7.4,-90);
 await j.titulo('Plantão 2','A carta sem nome','Delegacia da Maré Alta. Sete e dez da manhã.');
 await j.fala('caique','{nome}, cuidado onde pisa! Tinha isto debaixo da porta. Está seco. Alguém passou agora há pouco.');
 await j.narra('Um envelope pardo, sem remetente. Dentro, letra de forma: “Olhem o galpão da rua do Farol. De madrugada entra carga roubada”.');
 j.pista('A carta','“Olhem o galpão da rua do Farol. De madrugada entra carga roubada.” Sem nome.');
 await j.explora('Olhe o envelope de perto e fale com Iracema',[
  {id:'env',em:[3.4,9.1],alt:1.2,rot:'Envelope',faz:async()=>{await j.narra('Não foi colado. Foi costurado. Uma linha azul fecha a borda, com pontos pequenos e iguais.');j.pista('A costura azul','O envelope foi fechado com linha azul, em pontos pequenos e iguais.');j.poeM('fio','viu');j.ef({prova:2});}},
  {id:'ira',npc:'iracema',rot:'Iracema',faz:async()=>{
   await j.fala('wagner','Rua do Farol? Abre logo o inquérito. Hoje mesmo. Isso aí é caso pronto.');
   await j.fala('iracema','Você está com pressa, Wagner. A carta não está. {nome}, o que a gente faz primeiro?');
   await j.q('p2q1',{ok:async()=>{await j.fala('iracema','Isso. Uma pessoa teve medo de assinar. A gente respeita o medo e confere o fato.');},x:async()=>{await j.fala('iracema','Já vi gente boa passar a noite presa por causa de uma folha assim. E já vi folha assim dizer a verdade.');await j.narra('Ela dobra a carta e guarda numa pasta. A pasta ainda não tem nome.');}});}},
  ...j.livres()]);
 await j.fala('wagner','Então a gente escuta o telefone do dono do galpão. Hoje à noite já sabemos tudo.');
 await j.q('p2q2',{ok:async()=>{await j.fala('iracema','Ouviu, Wagner? Sem indício, ninguém entra na conversa dos outros.');await j.narra('Wagner levanta as mãos, sorrindo. Depois olha as horas.');},x:async()=>{await j.fala('iracema','E se fosse o seu telefone? Uma carta sem nome bastaria?');await j.narra('Caíque encosta a mão no bolso do celular, sem perceber.');}});
 j.decide(j.certa('p2q1')?'Decidi checar a carta antes de abrir o inquérito.':'Quis decidir o destino da carta antes de checar.');
},
async j=>{
 await j.lugar('farol','manha','09:20');
 j.poe('eu',1.6,4.4,-160);j.poe('wagner',3.2,4.8,-150);j.poe('ivone',9.4,.75,0,{senta:1});j.poe('nestor',-7.2,2.4,90,{rotina:[[-7.2,2.4],[-8.4,3.2],[-6.4,3.6]]});
 await j.titulo('09:20','Rua do Farol','Caso principal');
 await j.narra('A rua cheira a peixe e a óleo de motor. O galpão tem o portão novo e a placa apagada.');
 await j.explora('Confira a informação da carta',[
  {id:'pneu',em:[-4.6,1],alt:.5,rot:'Marcas no chão',faz:async()=>{await j.narra('Marcas largas de pneu, ainda cheias de água da chuva. Entram e saem do portão. São de caminhão, e são desta noite.');j.pista('Pneus de caminhão','Marcas frescas no portão do galpão.');j.ef({prova:3});}},
  {id:'nota',em:[-7.2,1.4],alt:.8,rot:'Caixa rasgada',faz:async()=>{await j.narra('Num pedaço de papelão molhado, metade de uma etiqueta de transportadora. O número ainda dá para ler.');j.pista('Etiqueta de carga','Metade de uma etiqueta, com número de carga.');j.ef({prova:3});}},
  {id:'nes',npc:'nestor',rot:'Seu Nestor',faz:async()=>{await j.fala('nestor','Eu durmo pouco, sabe? Três noites por semana chega caminhão. Apagam o farol antes de virar a esquina.');await j.fala('nestor','Quem trabalha direito não apaga farol.');j.pista('O que Nestor ouviu','Caminhões três noites por semana, de farol apagado.');j.ef({prova:3});}},
  {id:'ivo',npc:'ivone',rot:'Ivone',faz:async()=>{await j.narra('Ivone prega um botão numa camisa pequena. Ao ver o crachá, fura o dedo e não reclama.');await j.fala('ivone','Eu não vejo nada. Eu costuro. Quem costura olha para baixo.');if(j.m('fio')==='viu')await j.narra('No colo dela, três carretéis. Um é azul. Você decide não olhar duas vezes.');}}
 ]);
 await j.fala('nestor','Mas me diga uma coisa. Quem mandou vocês aqui? Alguém da rua escreveu?');
 await j.narra('Ivone para de costurar. Wagner também espera a resposta.');
 await j.humana('nestor','Três pessoas esperam. Uma delas segura uma agulha no ar.','O que você responde?',[
  {t:'“Recebemos uma carta. Quem escreveu fez bem.”',ef:{conf:2},m:'contou',d:'Contei na rua do Farol que recebemos uma carta.',faz:async()=>{await j.fala('nestor','Uma carta! Olha só. Nesta rua, quem escreve bonito é pouca gente.');await j.narra('Ivone entra e fecha a porta devagar.');}},
  {t:'“Estamos olhando a rua inteira, como sempre.”',ef:{conf:1},m:'protegeu',d:'Disse que era só uma ronda, para proteger quem escreveu.',faz:async()=>{await j.fala('nestor','Sei. Rua inteira.');await j.narra('A agulha de Ivone volta a andar.');}},
  {t:'“Isso eu não posso dizer. Nem hoje, nem depois.”',ef:{conf:2},m:'calou',d:'Disse que não podia contar de onde veio a informação.',faz:async()=>{await j.fala('nestor','Está certo. Pelo menos não me contou mentira.');await j.narra('Ivone olha para você pela primeira vez.');}}
 ],'carta');
 j.poe('heitor',-1.1,.4,0);await j.fala('heitor','Bom dia. Heitor, dono do galpão. Procuram alguma coisa? Está tudo alugado, tudo com recibo.');
 await j.fala('wagner','Rotina, doutor. Nada demais.');
 await j.narra('Heitor tranca a porta que já estava trancada. Você não tinha dito que Wagner podia falar por você.');
 j.pista('Heitor','Dono do galpão. Diz que alugou tudo, com recibo.');
 await j.lugar('delegacia','manha','10:40');
 j.poe('eu',15.2,3,180);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('otavio',13.4,2.4,120);j.poe('jurandir',13,7.85,0,{senta:1});
 await j.fala('otavio','O número da etiqueta bate com uma carga de celulares levada na estrada há nove dias. Está registrado.');
 await j.fala('iracema','Agora, sim. A carta apontou, e os fatos confirmaram. Por onde este inquérito pode começar?');
 await j.q('p2q3',{ok:async()=>{await j.fala('iracema','De ofício, então. Otávio, por favor.');await j.narra('Otávio escreve a data. Aquela pasta sem nome ganha um número.');},x:async()=>{await j.fala('otavio','Se eu escrever isso na portaria, a doutora me devolve com caneta vermelha.');}});
 j.decide('A carta foi conferida: pneus, etiqueta e um vizinho que dorme pouco. O inquérito do galpão foi aberto.');
},
async j=>{
 await j.lugar('delegacia','manha','11:30');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('zuleide',2.5,8.1,90);j.poe('nestor',1.3,10,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('11:30','Dona Zuleide','Primeira ocorrência');
 await j.narra('Dona Zuleide pousa no balcão uma sacola que cheira a coco. Do bolso do avental, tira um bilhete dobrado em oito.');
 await j.fala('zuleide','Vendo tapioca na esquina há doze anos. O homem do churrasquinho quer meu ponto. Escreveu que, se eu voltar lá, vou me arrepender.');
 await j.fala('zuleide','Só que ele tem três filhos pequenos. Eu não sei se quero processo. Vim só perguntar.');
 j.pista('Bilhete para dona Zuleide','Ameaça por causa do ponto de venda. Ela ainda não decidiu.');
 await j.q('p2q4',{ok:async()=>{await j.fala('eu','A decisão é da senhora. Eu registro o que aconteceu, e o inquérito só anda se a senhora quiser.');await j.fala('zuleide','Então ninguém vai fazer isso por mim. Nem contra mim. Bom saber.');},x:async()=>{await j.fala('zuleide','Mas eu disse que ainda não sei…');await j.narra('Ela puxa o bilhete de volta, só um pouco, com dois dedos.');}});
 await j.fala('zuleide','E eu tenho que decidir hoje? O bilhete chegou em março. Descobri que era dele só em maio, pela letra.');
 await j.q('p2q5',{ok:async()=>{await j.narra('Você faz a conta com ela no calendário da parede e circula o último dia de lápis.');await j.fala('zuleide','Dá tempo de pensar, então. E de rezar um pouco.');},x:async()=>{await j.fala('zuleide','Ih, então eu entendi tudo errado?');await j.narra('Ela conta nos dedos, para e começa outra vez.');}});
 j.poeM('zuleide',j.certa('p2q4','p2q5')?'ok':'x');
 j.decide(j.m('zuleide')==='ok'?'Expliquei a dona Zuleide que a decisão é dela e até quando pode decidir.':'Confundi dona Zuleide sobre a decisão que cabia a ela.');
 await j.humana('zuleide','Ela guarda o bilhete no avental. “E você, no meu lugar, o que faria?”','O que você responde?',[
  {t:'“Não posso decidir pela senhora. Mas posso ouvir.”',ef:{conf:3},m:'ouviu',d:'Disse a dona Zuleide que não decidiria por ela, e escutei.',faz:async()=>{await j.narra('Ela fala por dez minutos. Da esquina, do coco, dos filhos do vizinho. No fim, a voz já está mais firme.');}},
  {t:'“O que a senhora queria que mudasse?”',ef:{conf:3},m:'perguntou',d:'Perguntei a dona Zuleide o que ela queria que mudasse.',faz:async()=>{await j.fala('zuleide','Eu queria trabalhar sem olhar para trás.');await j.narra('Ela escuta a própria frase, como se fosse de outra pessoa.');}},
  {t:'“Se acontecer de novo, me ligue na hora.”',ef:{conf:3,prova:1},m:'numero',d:'Dei a dona Zuleide um número para ligar a qualquer hora.',faz:async()=>{await j.fala('zuleide','Vou pregar esse número no carrinho. Bem na frente, para ele ler.');}}
 ],'conselho');
 j.anda('zuleide',-1.2,8);
},
async j=>{
 await j.lugar('delegacia','tarde','14:10');
 j.poe('eu',9,6.4,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',12.4,10.2,180);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('14:10','Papéis','Otávio está de bom humor. Aproveite.');
 await j.explora('Ajude Otávio e Caíque',[
  {id:'ota',npc:'otavio',rot:'Otávio',faz:async()=>{
   await j.fala('otavio','Um senhor pediu inquérito porque a cerca do vizinho é torta. A doutora negou. Ele voltou com uma régua.');
   await j.fala('otavio','Quer saber a quem pode reclamar. Eu sei. Quero ver se você sabe.');
   await j.q('p2q6',{ok:async()=>{await j.fala('otavio','Correto. Vou avisar o homem da régua.');},x:async()=>{await j.fala('otavio','Não mande o homem para lá, coitado. Ele leva a régua.');}});
   await j.fala('otavio','Agora uma mais séria. Heitor ligou querendo cópia de tudo do galpão. Como é mesmo um inquérito?');
   await j.q('p2q7',{ok:async()=>{await j.fala('otavio','Escrito e com sigilo. Se ele tiver advogado, o advogado vê o que já está pronto e interessa à defesa.');},x:async()=>{await j.fala('otavio','Se fosse assim, eu vendia ingresso na porta.');}});}},
  {id:'cai',npc:'caique',rot:'Caíque',faz:async()=>{
   await j.fala('caique','Fiz uma etiqueta para cada pasta, com o prazo. Verde é solto, vermelho é preso. Só não lembro qual número vai em qual.');
   await j.q('p2q8',{ok:async()=>{await j.fala('caique','Vermelho dez, verde trinta. Vou escrever maior que a etiqueta.');},x:async()=>{await j.fala('caique','Certeza? Porque o Otávio confere as minhas etiquetas de noite. Eu já vi.');}});}},
  {id:'jur',npc:'jurandir',rot:'Jurandir',livre:1,faz:async()=>{await j.fala('jurandir','Rua do Farol… Trabalhei lá quando você nem era nascid{o|a|e}. Portão novo em rua velha é sempre conversa comprida.');j.ef({conf:2});}},
  ...j.livres()]);
 j.decide(j.certa('p2q6','p2q7','p2q8')?'Resolvi a papelada da tarde com Otávio e Caíque, sem erro.':'Errei na papelada da tarde, e Otávio me mostrou onde.');
},
async j=>{
 await j.lugar('delegacia','tarde','16:45');
 j.poe('eu',15.6,3.1,180);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('wagner',12.6,5.6,60);j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('16:45','O telefonema de cima','Segunda ocorrência');
 await j.toca('iracema',{nome:'Gabinete de um superior',viva:1});
 await j.narra('Iracema ouve alguns segundos, faz sinal para você fechar a porta e liga o viva-voz.');
 await j.fala('fausto','Doutora, esse inquérito do galpão está em mãos muito ocupadas. Passe para outra unidade ainda hoje. Nem precisa de papel.');
 await j.narra('Iracema cobre o fone com a mão. Pergunta baixinho, como quem confere uma receita.');
 await j.fala('iracema','Diga você. Ele pode?');
 await j.q('p2q10',{ok:async()=>{await j.fala('iracema','Terei prazer em obedecer. Assim que chegar o despacho, com o motivo e a sua assinatura.');await j.narra('Do outro lado, um silêncio comprido.');},x:async()=>{await j.fala('iracema','Quase. Presta atenção em como eu respondo.');await j.fala('iracema','Terei prazer em obedecer. Assim que chegar o despacho, com o motivo e a sua assinatura.');}},{ok:{leg:6,prova:2,conf:3},x:{leg:-6,prova:-2,conf:-3}});
 await j.fala('fausto','Então arquive. É uma carta sem nome, doutora. Quem vai reclamar?');
 await j.q('p2q9',{ok:async()=>{await j.fala('iracema','Isso eu não posso fazer. E não é falta de vontade de agradar. É o artigo 17.');await j.narra('Ela desliga com cuidado, como quem fecha um livro emprestado.');},x:async()=>{await j.fala('iracema','Nem se eu quisesse. O artigo 17 não deixa, e ainda bem.');await j.narra('Ela desliga. Você anota o número do artigo na mão.');}});
 j.desliga();
 j.pista('O telefonema','Alguém de cima quer tirar o caso do galpão de Iracema. Não quis pôr no papel.');
 await j.fala('iracema','Engraçado. Abri esse inquérito às dez e quarenta. Contei para quem está nesta casa. E para mais ninguém.');
 await j.narra('Pelo vidro, você vê Wagner no corredor. Ele guarda o celular no bolso.');
 j.pista('Quem sabia?','O inquérito foi aberto às 10:40. Às 16:45, gente de fora já sabia.');
 j.decide('Iracema não entregou nem arquivou o inquérito do galpão por telefone.');
},
async j=>{
 await j.lugar('farol','noite','23:40');
 j.poe('eu',7.6,2.9,-110);j.poe('iracema',8.8,2.8,-100);j.poe('wagner',11.2,3.4,90);
 await j.titulo('23:40','Rua do Farol','Uma noite de olhar');
 await j.narra('Vocês observam da calçada, longe da luz do poste. Iracema trouxe café numa garrafa verde e dois copos.');
 await j.fala('iracema','Ensinei Direito por onze anos. Na sala, o prazo do inquérito cabia numa linha. Aqui, ele tem cheiro de café velho.');
 await j.humana('iracema','A rua está quieta. Ela olha para o galpão, mas parece pensar em outra coisa.','O que você pergunta?',[
  {t:'“Por que a senhora deixou a sala de aula?”',ef:{conf:4,ener:4},m:'aula',d:'Perguntei a Iracema por que ela deixou de dar aula.',faz:async()=>{await j.fala('iracema','Uma aluna me perguntou se aquilo tudo funcionava. Eu respondi que sim. Fui para casa e percebi que eu não sabia.');await j.narra('Ela serve mais café. Desta vez, para você primeiro.');}},
  {t:'“A senhora teve medo do telefonema?”',ef:{conf:4},m:'medo',d:'Perguntei a Iracema se ela teve medo do telefonema.',faz:async()=>{await j.fala('iracema','Tive. A mão tremeu, você não viu porque eu segurei o fone com as duas.');await j.fala('iracema','Coragem é só o medo com o artigo decorado.');}},
  {t:'Nada. Fico em silêncio ao lado dela.',ef:{conf:3,ener:6},m:'silencio',d:'Fiquei em silêncio ao lado de Iracema.',faz:async()=>{await j.narra('Passam vinte minutos. No fim deles, Iracema diz “obrigada”, e você não pergunta de quê.');}}
 ],'iracema');
 await j.narra('À meia-noite e dez, um caminhão aparece na esquina. Freia. Fica parado, com o motor ligado. Depois dá a volta e vai embora.');
 await j.fala('iracema','Ele viu a gente?');
 await j.fala('eu','Daqui, não dava. Estamos no escuro.');
 await j.narra('Wagner volta da outra ponta da rua. Disse que ia procurar um banheiro.');
 j.pista('O caminhão que voltou','Meia-noite e dez: um caminhão chegou à esquina e desistiu, como se tivesse sido avisado.');
 if(j.antes(1,'wagnerSabe')==='contou')await j.fala('wagner','Que azar, hein? Você me contou tão bem o caso do armarinho. Esse aqui você também me conta, né?');
 else await j.fala('wagner','Que azar, hein? Acontece.');
 await j.fala('iracema','Vamos para casa, {nome}. Amanhã a gente anota quem estava aqui. Todo mundo. Inclusive eu.');
 j.fim('O inquérito do galpão foi aberto do jeito certo. Mas alguém está avisando o outro lado.');
}]};
