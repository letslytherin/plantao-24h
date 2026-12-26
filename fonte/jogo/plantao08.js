/* Plantão 8: Foi legítima defesa? Marcas: 'defesa' (ok/x), 'dalva' (escolha). */
PLANTOES[8]={n:8,nome:'Foi legítima defesa?',questoes:['p8q1','p8q2','p8q3','p8q4','p8q5','p8q6','p8q7','p8q8','p8q9','p8q10'],mural:'p8m1',
resumo:'Um comerciante liga: “Entraram na minha loja. Eu atirei”. A loja está arrumada demais.',aviso:'cita uma morte. A cena mostra só o depois, sem corpo e sem detalhes.',
mudou:m=>[m.defesa==='ok'?'O instante do tiro foi separado do instante da invasão. O caso ficou claro.':'Demorei a separar o susto de Arnaldo do momento em que ele atirou.',{verdade:'Dalva soube por mim o que aconteceu com o irmão.',nome:'Dalva ouviu o nome do irmão antes de ouvir a palavra “invasor”.',junto:'Dalva não esperou sozinha.'}[m.dalva]||''].filter(Boolean),
fontes:[
{caso:'O tiro na loja',rot:'comum',txt:'Alguém é furtado, reage depois que o perigo passou e diz que foi defesa. Arnaldo, Edson e Dalva são inventados.'},
{caso:'“Defendi minha honra”',rot:'real',txt:'STF, ADPF 779, julgada em 1º/8/2023. Ninguém pode usar o argumento da legítima defesa da honra, nem a polícia. Cícero é inventado.',link:FL.honra},
{caso:'O soco no jogo de dominó',rot:'comum',txt:'Dois amigos brigam, um se machuca, e o tamanho da lesão depende do tempo de recuperação.'}],
cenas:[
async j=>{
 await j.lugar('loja','noite','23:10');
 j.poe('eu',5.4,7.4,180);j.poe('naira',3,3.4,140);j.poe('jurandir',6.4,7.2,200);j.poe('arnaldo',9.6,6.6,-120);j.poe('pmrui',2,7.6,150);
 await j.titulo('Plantão 8','Foi legítima defesa?','Loja de cortinas do Arnaldo. Onze e dez.');
 const p=await j.aviso('Este plantão cita uma morte. A cena mostra só o depois: não há corpo nem detalhes.');if(p)j.poeM('pulou','sim');
 if(!p){
 await j.narra('A calçada já foi examinada e lavada pela chuva. Dentro da loja, três luzes acesas e um cheiro forte de desinfetante.');
 await j.fala('arnaldo','Entraram na minha loja. Eu atirei. Foi legítima defesa. Já posso assinar?');
 await j.fala('naira','Boa noite, {nome}. Olhe em volta antes de falar com ele. Me diga o que está errado aqui.');
 await j.explora('O que não combina?',[
  {id:'chao',em:[5,5.9],alt:.5,rot:'Chão',faz:async()=>{await j.narra('Molhado, mas não de chuva. Alguém passou pano. O balde está atrás da porta, com água ainda morna.');j.pista('O chão limpo','Alguém passou pano antes de a polícia chegar.');j.ef({prova:3});}},
  {id:'cx',em:[7.6,3.6],alt:1.4,rot:'Balcão',faz:async()=>{await j.narra('A gaveta fechada, o dinheiro contado, os recibos em pilha. Ao lado, três rolos de tecido alinhados pela cor.');await j.fala('naira','Ele arrumou. Nervoso, talvez. Mas arrumou.');j.pista('Loja arrumada','Nada quebrado além da janela dos fundos. O dono arrumou tudo.');}},
  {id:'por',em:[5.5,8],alt:1.7,rot:'Porta da rua',faz:async()=>{await j.narra('Naira apontou uma lanterna para o batente. A cápsula caiu do lado de fora, na soleira. Quem atirou estava na porta, olhando para a rua.');j.pista('A cápsula na soleira','O tiro saiu da porta para a rua.');j.ef({prova:4});}},
  {id:'arn',npc:'arnaldo',rot:'Arnaldo',livre:1,faz:async()=>{await j.fala('arnaldo','É a terceira vez este ano. A terceira. O senhor sabe o que é dormir com um ouvido na loja?');await j.narra('As mãos dele tremem. Isso também é verdade.');}}]);
 }
 await j.fala('naira','Antes de qualquer coisa, vamos combinar do que a gente está falando. O que precisa existir para ser defesa?');
 await j.q('p8q1',{ok:async()=>{await j.fala('naira','Injusta, e agora ou quase agora. Guarde o “agora”. Vou precisar dele.');},x:async()=>{await j.fala('naira','Cuidado. Meu relatório cabe numa palavra dessas. Leia o artigo 25 bem devagar.');}});
 j.decide(p?'Comecei a ouvir a história de Arnaldo.':'Percebi que a loja estava arrumada demais e anotei antes de perguntar.');
},
async j=>{
 await j.lugar('delegacia','noite','01:30');
 j.poe('eu',16.9,13.4,180);j.poe('naira',16.9,11.42,0);j.poe('jurandir',14.8,12.2,90);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('arnaldo',21,1.1,0,{senta:1});
 await j.titulo('01:30','A linha do tempo','Sala de vestígios');
 await j.narra('Naira prende uma fita no chão, de parede a parede. Põe quatro cartões na sua mão. A câmera da padaria em frente gravou tudo, sem som.');
 await j.ordem('A linha do tempo','O que aconteceu primeiro?',['Edson entra pela janela dos fundos.','Arnaldo desce a escada e acende a luz.','Edson larga a caixa e corre para a rua.','Arnaldo chega à porta e atira.'],'Quatro cartões, onze segundos. Entre o terceiro e o quarto, Naira deixa um espaço vazio. “É aqui”, ela diz.');
 j.pista('O vídeo da padaria','Edson já corria, de costas e sem nada nas mãos, quando veio o disparo.');
 await j.fala('jurandir','O homem tinha acabado de invadir a loja. Eu também estaria apavorado.');
 await j.fala('naira','Eu também. Não perguntei se ele estava com medo. Perguntei o que ele estava defendendo no segundo onze.');
 await j.q('p8q2',{ok:async()=>{await j.fala('naira','Isso. No segundo cinco, talvez fosse outra história. No onze, não havia mais agressão.');},x:async()=>{await j.narra('Naira põe o vídeo de novo, sem dizer nada. Edson corre. A porta se abre. Ele está de costas.');await j.fala('naira','Olhe só para este quadro. Esqueça os outros.');}},{ok:{leg:8,prova:7,conf:3},x:{leg:-10,prova:-9,conf:-4},marca:'defesa'});
 await j.fala('naira','E se fosse diferente? Se Edson tivesse avançado, Arnaldo se defendesse e, com ele já no chão, continuasse?');
 await j.q('p8q3',{ok:async()=>{await j.fala('naira','Defesa que não para vira outra coisa. Está certo.');},x:async()=>{await j.fala('jurandir','Essa até eu sei, e olha que eu dormi na aula. Começar certo não perdoa o resto.');}});
 j.decide(j.m('defesa')==='ok'?'Separei o instante da invasão do instante do tiro.':'Confundi o susto de Arnaldo com legítima defesa.');
},
async j=>{
 await j.lugar('delegacia','noite','02:40');
 j.poe('eu',21,3.35,180,{senta:1});j.poe('arnaldo',21,1.1,0,{senta:1});j.poe('samira',22.25,2.2,-90,{senta:1});j.poe('iracema',19.75,2.2,90,{senta:1});j.poe('caique',12.4,10.2,180);j.poe('otavio',9,.95,0,{senta:1});
 await j.titulo('02:40','A versão de Arnaldo','Sala de oitivas');
 await j.fala('samira','Meu cliente sabe que pode ficar em silêncio. Ele quer falar. Eu preferia que dormisse antes.');
 await j.fala('arnaldo','Eu não mirei. Atirei para o lado da rua. Vi que tinha gente correndo e pensei: se acertar, acertou.');
 await j.narra('Samira fecha os olhos por um segundo. Otávio, na porta, para de digitar. A frase fica no ar com todos os seus pedaços.');
 await j.q('p8q5',{ok:async()=>{await j.narra('Você pede que Otávio escreva a frase como foi dita, sem trocar nenhuma palavra. Arnaldo lê e assina.');j.pista('A frase de Arnaldo','“Se acertar, acertou.” Escrita como foi dita.');j.ef({prova:4});},x:async()=>{await j.fala('iracema','Escreva a frase inteira, Otávio. Sem arrumar. O nome jurídico vem depois, e precisa caber nela.');}});
 await j.fala('samira','Ele estava fora de si. Três invasões num ano. A lei não vê isso?');
 await j.q('p8q8',{ok:async()=>{await j.fala('samira','Pode reduzir a pena, se o juiz reconhecer. Não some com o crime. Eu sei. É por aí que eu vou.');await j.narra('Ela não está mentindo para ninguém. É o trabalho dela, e ela o faz bem.');},x:async()=>{await j.fala('samira','Agradeço a gentileza, mas não é isso que está escrito. E eu preciso do que está escrito.');}});
 await j.fala('arnaldo','Eu limpei a loja. Não sabia o que fazer com as mãos.');
},
async j=>{
 await j.lugar('delegacia','manha','07:15');
 j.poe('eu',5,9.4,-90);j.poe('dalva',1.3,10,0,{senta:1});j.poe('vando',1.3,5.7,0,{senta:1});j.poe('caique',5.4,7,-100);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('07:15','O banco da recepção','Duas pessoas, sem se olhar');
 await j.narra('Num banco, uma mulher de uniforme de hospital, com um crachá onde se lê Dalva. No outro, um rapaz que não tira os olhos do chão.');
 await j.fala('caique','Ela é irmã do Edson. Ligaram do trabalho dele e só disseram “venha à delegacia”. Ninguém contou por quê.');
 await j.humana('dalva','“Meu irmão está preso?”','Como você dá a notícia?',[
  {t:'Sento ao lado e digo com clareza: ele morreu esta noite.',ef:{conf:4},m:'verdade',d:'Contei a Dalva, com clareza, que o irmão morreu.',faz:async()=>{j.poe('eu',2.2,10,0,{senta:1});await j.fala('dalva','Morreu.');await j.narra('Ela diz a palavra inteira, para conferir. Você não emenda com “mas”. Depois de um tempo, conta o que se sabe e o que ainda não se sabe.');}},
  {t:'Pergunto o nome dele em casa. Depois conto.',ef:{conf:4},m:'nome',d:'Perguntei a Dalva como chamavam o irmão em casa.',faz:async()=>{j.poe('eu',2.2,10,0,{senta:1});await j.fala('dalva','Dinho. Por quê?');await j.fala('eu','Porque o que eu tenho para contar é sobre o Dinho. Ele morreu esta noite. Eu sinto muito.');await j.narra('Ela segura o crachá com força. Mais tarde, dirá a Caíque que foi a única pessoa que não o chamou de invasor.');}},
  {t:'Peço que alguém de confiança venha. Espero com ela.',ef:{conf:3,ener:-3},m:'junto',d:'Chamei uma amiga de Dalva e contei com ela ao lado.',faz:async()=>{await j.narra('A amiga chega em dez minutos, ainda de touca. Dalva já entendeu. Vocês três se sentam, e então você conta.');await j.fala('dalva','Obrigada por não me deixar ouvir isso sozinha.');}}
 ],'dalva');
 await j.fala('dalva','Ele fez coisa errada, eu sei. Mas era meu irmão. Os dois são verdade?');
 await j.fala('eu','Os dois são verdade.');
 await j.narra('Quando ela sai com a amiga, o rapaz do outro banco se levanta.');
 await j.anda('eu',3.2,6.6);j.vira('eu','vando');
 await j.fala('vando','Eu estava com ele. Entrei no quintal, vi um brinquedo no chão e pensei no meu menino. Fui embora. Se eu tivesse puxado o Edson pela camisa…');
 await j.q('p8q7',{ok:async()=>{await j.fala('eu','Você vai responder pelo que fez até ali, com um advogado do lado. Você parou porque quis. Isso conta.');},x:async()=>{await j.fala('caique','Não é bem assim, {nome}. Ele saiu porque quis, antes de qualquer alarme. Tem um artigo só para isso.');}});
 j.pista('Vando','Entrou no quintal e desistiu. Veio sozinho contar.');j.ef({prova:3});
 await j.fala('jurandir','Semana passada teve outra: o alarme tocou e o sujeito largou a porta da farmácia forçada. Também não levou nada. É a mesma coisa?');
 await j.q('p8q6',{ok:async()=>{await j.fala('jurandir','Um parou porque quis. O outro, porque o alarme quis. Gostei.');},x:async()=>{await j.fala('jurandir','Pensa assim: se o alarme estivesse quebrado, ele tinha ido embora?');}});
},
async j=>{
 await j.lugar('delegacia','manha','10:00');
 j.poe('eu',4.9,8,-90);j.poe('zeca',2.5,7.4,90);j.poe('bira',2.5,8.7,90);j.poe('cicero',21,1.1,0,{senta:1});j.poe('caique',4.9,9.4,-90);j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('10:00','O soco no jogo de dominó','Segunda ocorrência');
 await j.fala('zeca','Vim mostrar o braço de novo. A doutora pediu para eu voltar quando tirasse o gesso. Quarenta dias sem abotoar uma camisa.');
 await j.fala('bira','Fui eu. Ele escondeu o duplo seis. Eu perdi a cabeça e dei um soco. Ele caiu da cadeira.');
 await j.fala('zeca','Eu não escondi. Estava embaixo do pires.');
 await j.q('p8q9',{ok:async()=>{await j.fala('bira','Grave. Está certo. Foi mesmo.');await j.narra('Bira abotoa o punho da camisa de Zeca, que ficou aberto. Zeca deixa.');},x:async()=>{await j.fala('caique','Eu anotei: “mais de trinta dias”. Está no parágrafo primeiro, inciso um.');}});
 await j.fala('zeca','Mas escreva aí também: nessa mesma noite eu passei mal no bar, e foi ele que quebrou o vidro da farmácia para pegar meu remédio. Não tinha ninguém para abrir.');
 await j.fala('bira','Isso é outro crime meu, então?');
 await j.q('p8q4',{ok:async()=>{await j.fala('eu','Quem vai dizer é a Justiça. Mas a lei tem um lugar para isso, e não é o mesmo da legítima defesa.');await j.fala('bira','Eu paguei o vidro.');await j.fala('zeca','Pagou com o meu dinheiro do dominó.');},x:async()=>{await j.narra('Os dois se entreolham. Caíque desenha no papel uma vida de um lado e um vidro do outro. Todo mundo entende.');}});
 j.decide('Registrei a lesão de Zeca e também o vidro quebrado para salvá-lo.');
},
async j=>{
 await j.lugar('delegacia','tarde','14:20');
 j.poe('eu',21,3.35,180,{senta:1});j.poe('cicero',21,1.1,0,{senta:1});j.poe('otavio',19.75,2.2,90,{senta:1});j.poe('naira',16.9,11.42,0);j.poe('caique',12.4,10.2,180);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('14:20','“Defendi minha honra”','Primeira ocorrência');
 await j.narra('A esposa de Cícero está em outro lugar, segura, com o irmão dela. Aqui, só ele, a mesa e a digitação de Otávio.');
 await j.fala('cicero','Escreva aí: legítima defesa da honra. Meu tio usou isso uma vez. Foi absolvido.');
 await j.q('p8q10',{ok:async()=>{await j.fala('eu','Vou escrever o que o senhor disse, entre aspas. Mas isso não é defesa, e aqui ninguém vai tratar como se fosse.');await j.fala('otavio','Entre aspas. Com ponto-final.');},x:async()=>{await j.narra('Otávio tira as mãos do teclado. É raro.');await j.fala('otavio','Posso escrever que ele disse. Não posso escrever que vale. Acabou em 2023.');}});
 await j.explora('O laudo de Naira está pronto',[
  {id:'nai',npc:'naira',rot:'Naira',faz:async()=>{await j.fala('naira','Terminei. Escrevi que o tiro saiu da soleira, a que distância, e que ele estava de costas. Não escrevi “culpado”. Isso não aparece na minha lupa.');
   await j.fala('naira',j.m('defesa')==='ok'?'Você me ajudou a não juntar dois segundos num só. Muita gente junta.':'No começo você juntou dois segundos num só. Acontece com muita gente. Agora sabe onde olhar.');
   await j.narra('Ela tira o jaleco, dobra e senta. Lê a ficha de Edson até o fim, inclusive a parte que não interessa ao laudo: gostava de futebol, tinha uma irmã.');}},...j.livres()]);
 j.fim('O vídeo e a cápsula mostraram que Edson já fugia quando Arnaldo atirou. A Justiça vai decidir com as duas verdades na mesa: o medo dele e o instante do tiro.');
}]};
