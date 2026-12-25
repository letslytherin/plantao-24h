/* Plantão 1: Primeiro dia. Cada cena é uma função. j = motor da história.
   j.q(id,{x:consequência de erro, A..E: consequência daquela letra, ok: consequência do acerto}) */
window.PLANTOES=window.PLANTOES||[];
PLANTOES[1]={n:1,nome:'Primeiro dia',questoes:['p1q1','p1q2','p1q3','p1q4','p1q5','p1q6','p1q7','p1q8','p1q9','p1q10'],mural:'p1m1',resumo:'O que a polícia pode fazer, e o que ela não pode. Garantias da Constituição e a lei do processo no tempo.',aviso:'uma ocorrência fala de racismo, sem repetir a ofensa.',
mudou:m=>[{contou:'Wagner sabe tudo o que eu vi na loja.',guardou:'Wagner percebeu que eu falo primeiro com a delegada.'}[m.wagnerSabe]||'Wagner ficou sem saber o que eu achei da loja.',m.porta==='ok'?'Josué confiou na delegacia.':'A rua viu Josué ser tratado como culpado.'],
fontes:[
{caso:'“É só uma conversa”',rot:'real',txt:'STF, ADPFs 395 e 444, julgadas em 14/6/2018. Não se leva investigado ou réu à força para ser interrogado. O armarinho, Josué e Valdemar são inventados.',link:'https://portal.stf.jus.br/noticias/verNoticiaDetalhe.asp?idConteudo=381510'},
{caso:'O processo no meio do caminho',rot:'real',txt:'STF, HC 185.913, julgado em 18/9/2024. O acordo de não persecução penal pode alcançar processos em andamento, sem condenação definitiva. Rosana é inventada.',link:'https://noticias.stf.jus.br/postsnoticias/stf-define-limites-da-retroatividade-dos-acordos-de-nao-persecucao-penal/'},
{caso:'Ofensa no balcão',rot:'real',txt:'STF, HC 154.248, julgado em 28/10/2021. Injúria racial é forma de racismo e não prescreve. Luzia e a padaria são inventadas.',link:'https://portal.stf.jus.br/noticias/verNoticiaDetalhe.asp?idConteudo=475646'},
{caso:'O pedido de Tadeu',rot:'comum',txt:'Pessoa presa que pede para avisar a família e saber quem a prendeu.'}],
cenas:[
/* 0 — chegada */
async j=>{
 await j.lugar('delegacia','manha','07:00');
 j.poe('eu',1.4,8,90);j.poe('iracema',5.2,8.2,-90);j.poe('caique',4.9,9.6,-90,{rotina:[[4.9,9.6],[2.6,9.4],[5,6.6]]});j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão 1','Primeiro dia','Delegacia da Maré Alta, Recife. Sete da manhã.');
 await j.narra('A chuva começou antes de você. O guarda-chuva pinga no tapete, e o balcão cheira a café novo.');
 await j.fala('iracema','{nome}? Seja bem-vind{o|a|e}. Sou Iracema, a delegada daqui.');
 await j.fala('iracema','Aqui você vai ouvir gente no pior dia da vida dela. Duas coisas ajudam: escutar até o fim e saber o que a lei deixa fazer.');
 j.poe('caique',4.9,9.6,-90);await j.fala('caique','Eu sou o Caíque, do estágio. Faço muita pergunta. Você se acostuma.');
 await j.fala('iracema','Caíque mostra a casa. Pegue seu crachá e seu caderno. E fale com o Otávio no cartório.');
 j.anda('iracema',15.2,.95);
 await j.explora('Pegue o crachá e o caderno e fale com Otávio',[
  {id:'cracha',em:[3.4,9.1],alt:1.2,rot:'Crachá',faz:async()=>{await j.narra('O crachá ainda está morno da impressora. Seu nome, sua foto e a palavra “Agente”.');j.humor('caique','ficou bom!');}},
  {id:'caderno',em:[9,8.3],alt:.9,rot:'Sua mesa',faz:async()=>{await j.narra('Uma mesa, uma luminária e um caderno de capa verde. A primeira página está em branco.');j.pista('Meu caderno','Tudo o que eu vir e ouvir vai aqui, com lugar e hora.');}},
  {id:'otavio',npc:'otavio',rot:'Otávio',faz:async()=>{
   await j.fala('otavio','Otávio, escrivão. O que você faz lá fora só existe para o juiz se estiver escrito aqui dentro.');
   await j.narra('Ao lado dele, um gravador de rolo gira devagar, sem fita nenhuma.');
   await j.fala('otavio','Ah, esse aí. Era do arquivo. Quando alguém erra de verdade, ele volta sozinho. Já desisti de entender.');
   j.poe('caique',8.2,3.2,40);await j.fala('caique','A gente chama de [b]Rever a Fita[/b]. São três por plantão. Dá para tentar de novo, mas a nota guarda sua primeira resposta.');}},
  {id:'jurandir',npc:'jurandir',rot:'Jurandir',livre:1,faz:async()=>{await j.fala('jurandir','Trinta e um anos de rua, colega. Conheço até os cachorros pelo nome.');await j.fala('jurandir','O de hoje é o Major. Late para todo mundo e não morde ninguém. Tem gente assim também.');j.ef({conf:2});}}
 ]);
},
/* 1 — turista, Rosana, Otávio */
async j=>{
 await j.lugar('delegacia','manha','08:20');
 j.poe('eu',4.9,7.4,-90);j.poe('caique',4.9,9.2,-90);j.poe('henrik',2.6,7.6,90);j.poe('rosana',1.3,10.0,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('08:20','Balcão','Primeiro atendimento');
 await j.fala('henrik','Bom dia. Recebi um papel de vocês. Dizem que levei uma bolsa na praia. Eu sou de outro país. Não é a lei de lá que vale para mim?');
 await j.fala('caique','Boa pergunta. Eu também queria saber.');
 await j.q('p1q1',{ok:async()=>{await j.fala('henrik','Entendi. Então vou procurar um advogado daqui. Obrigado por explicar.');},x:async()=>{await j.fala('henrik','Meu consulado disse outra coisa. Agora fiquei mais perdido.');await j.narra('Ele dobra o papel e sai sem saber que lei vale para ele.');}});
 j.anda('henrik',-1.2,8);
 await j.narra('No banco, uma mulher segura uma pasta com as duas mãos. Parece que ela decorou o que vai dizer.');
 await j.anda('rosana',2.7,8.1);j.vira('rosana','eu');
 await j.fala('rosana','Meu nome é Rosana. Respondo a um processo desde 2018. Todo mundo me diz que a lei mudou, e ninguém me diz o que isso muda para mim.');
 j.pista('Processo de Rosana','Começou em 2018. Crime sem violência. Ainda sem condenação definitiva.');
 await j.q('p1q2',{ok:async()=>{await j.fala('rosana','Então o que as testemunhas já disseram continua valendo. Só o que vier depois segue a regra nova.');},x:async()=>{await j.fala('rosana','Mas meu advogado antigo disse o contrário…');await j.narra('Ela risca uma linha na pasta. A caneta quase rasga o papel.');}});
 await j.fala('rosana','E esse tal de acordo que não existia na época? Já era tarde para mim?');
 await j.q('p1q3',{ok:async()=>{await j.fala('rosana','Pode ser que dê tempo, então.');await j.narra('Você anota o endereço da [[Defensoria Pública]]. É lá que vão pedir a análise ao Ministério Público.');},x:async()=>{await j.fala('rosana','Entendi…');await j.narra('Ela fecha a pasta. Você não sabe se ela entendeu ou se só cansou.');}});
 j.decide(j.certa('p1q2','p1q3')?'Expliquei a Rosana como a lei nova alcança um processo antigo.':'Tentei orientar Rosana, mas ela saiu com informação errada.');
 j.anda('rosana',-1.2,8);
 await j.explora('Otávio chamou no cartório',[{id:'ota',npc:'otavio',rot:'Otávio',faz:async()=>{
  await j.fala('otavio','Hora da pegadinha do dia. Apareceu aqui uma situação que o Código não previu. Nem uma linha.');
  await j.q('p1q4',{ok:async()=>{await j.fala('otavio','Isso. O Código sabe que não sabe tudo. Vou fingir que não fiquei impressionado.');},x:async()=>{await j.fala('otavio','Se fosse assim, eu passaria o dia parado, esperando lei nova.');j.humor('otavio','…');}});}},
  ...j.livres()]);
},
/* 2 — armarinho */
async j=>{
 await j.lugar('delegacia','manha','10:30');
 j.poe('eu',9,6.9,0);j.poe('wagner',11,6.6,-60);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',9.4,5.4,0);j.poe('caique',12.4,10.2,180);j.poe('otavio',9,.95,0,{senta:1});
 await j.titulo('10:30','O dinheiro do caixa','Caso principal');
 await j.fala('iracema','Sumiu dinheiro do Armarinho Aurora. O dono acusa um ex-funcionário. {nome}, o caso é seu. Comece pelo lugar.');
 await j.fala('wagner','Eu vou junto. Wagner, da outra unidade. Vim emprestado e já me sinto em casa.');
 await j.lugar('loja','manha','10:55');
 j.poe('eu',5.5,7.2,180);j.poe('wagner',6.6,7.3,180);j.poe('valdemar',7.4,1.6,0);
 await j.fala('valdemar','Dois mil e trezentos reais! Foi o Josué. Mandei embora faz duas semanas. Quem mais seria?');
 await j.fala('wagner','Clássico. Isso a gente resolve antes do almoço.');
 await j.explora('Examine a loja antes de acreditar em alguém',[
  {id:'caixa',em:[8.4,2.9],alt:1.2,rot:'Caixa',faz:async()=>{await j.narra('A gaveta está inteira. Nenhum risco, nenhuma marca de força. Quem abriu sabia abrir.');j.pista('Caixa sem arrombamento','A gaveta não foi forçada.');j.ef({prova:3});}},
  {id:'chaves',em:[4.6,.6],alt:1.5,rot:'Chaves',faz:async()=>{await j.narra('Três ganchos, duas chaves. Ao lado, um recibo: Josué devolveu a dele no dia em que saiu.');await j.fala('valdemar','A terceira? Fica com meu sobrinho, o Breno. Ele fecha a loja às terças.');j.pista('Três chaves','Josué devolveu a dele, com recibo. A terceira está com Breno, sobrinho do dono.');j.ef({prova:3});}},
  {id:'camera',em:[10.4,.9],alt:2,rot:'Câmera',faz:async()=>{await j.narra('A câmera aponta para a parede. Há poeira na lente e nenhuma no suporte. Alguém mexeu nela há pouco tempo.');j.pista('Câmera virada','Alguém virou a câmera para a parede há pouco tempo.');j.ef({prova:3});}},
  {id:'livro',em:[7,2.9],alt:1.1,rot:'Caderno de contas',livre:1,faz:async()=>{await j.narra('As contas de terça foram refeitas a lápis. A letra não é a de Valdemar.');j.pista('Contas de terça','Refeitas a lápis, com outra letra.');j.ef({prova:2});}}
 ]);
 await j.anda('eu',6.6,4);j.vira('eu','valdemar');
 await j.fala('valdemar','Está esperando o quê? Prende o rapaz até ele explicar!');
 await j.q('p1q5',{ok:async()=>{await j.fala('valdemar','Quer dizer que ninguém vai preso?');await j.fala('eu','Hoje, não. Hoje eu quero saber quem abriu esse caixa.');},x:async()=>{await j.fala('valdemar','Agora sim! Vou contar para a rua inteira que foi ele.');await j.narra('Pela vitrine, dois vizinhos já olham para a loja. Um nome começou a correr sem prova nenhuma.');}});
 await j.humana('wagner','No caminho, Wagner puxa conversa: “E aí, o que você achou lá dentro? Pode falar, somos do mesmo time”.','O que você conta a Wagner?',[
  {t:'Conto tudo: as chaves, o sobrinho e a câmera.',ef:{conf:3},m:'contou',d:'Contei a Wagner tudo o que estava no caderno.',faz:async()=>{await j.fala('wagner','Boa. Gosto de gente que confia. Guardo comigo.');}},
  {t:'Digo que ainda estou organizando as anotações.',ef:{conf:0},m:'esperou',d:'Disse a Wagner que ainda estava organizando as anotações.',faz:async()=>{await j.fala('wagner','Claro, sem pressa. Quando quiser, estou por aqui.');}},
  {t:'Digo que prefiro contar primeiro à delegada.',ef:{conf:1},m:'guardou',d:'Disse a Wagner que contaria primeiro à delegada.',faz:async()=>{await j.fala('wagner','Certinh{o|a|e}, você. Tudo bem.');await j.narra('Ele sorri, mas passa o resto do caminho olhando o celular.');}}
 ],'wagnerSabe');
},
/* 3 — porta de Josué */
async j=>{
 await j.lugar('rua','tarde','13:40');
 j.poe('eu',2.6,2.1,-90);j.poe('wagner',3.6,1.7,-90);
 await j.titulo('13:40','“É só uma conversa”','Casa de Josué');
 await j.fala('wagner','Vai lá e traz ele. É só uma conversa. Na delegacia ele amolece.');
 j.pista('O conselho de Wagner','“Vai lá e traz ele. É só uma conversa.”');
 await j.explora('Vá até a porta de Josué',[{id:'porta',em:[.1,1],alt:1.3,rot:'Porta',faz:async()=>{
  j.poe('josue',.1,.75,0);await j.narra('A porta abre devagar. Um homem de chinelo segura um pano de prato. Na casa ao lado, uma cortina se mexe.');}}]);
 await j.anda('eu',1,2);j.vira('eu','josue');j.vira('josue','eu');
 await j.fala('josue','É sobre a loja, não é? Eu falo com vocês. Mas não agora. Minha mãe está dormindo, e eu quero ir com alguém que entenda de lei.');
 j.anda('wagner',2,1.6);
 const forca=async()=>{
  await j.narra('Wagner abre a porta da viatura. A rua inteira assiste. Josué entra de chinelo, sem olhar para os lados.');
  await j.lugar('delegacia','tarde','14:20');j.poe('eu',21,3.35,180,{senta:1});j.poe('josue',21,1.1,0,{senta:1});j.poe('samira',19.5,3.6,60);j.poe('iracema',22.6,3.7,-120);
  await j.fala('samira','Boa tarde. Samira Duarte, advogada dele. Com que ordem vocês o trouxeram?');
  await j.narra('Ninguém responde. O relógio do corredor faz mais barulho do que devia.');
  await j.fala('iracema','Nenhuma. Ele está livre para ir, com o nosso pedido de desculpas. E nada do que ele disse hoje entra no caso.');};
 await j.q('p1q6',{
  ok:async()=>{await j.fala('eu','Aqui está a intimação, com o dia e a hora. O senhor pode vir com advogado. Se não quiser responder a alguma pergunta, é um direito seu.');await j.fala('josue','Hoje mesmo, às quatro. Eu vou. Só não queria sair daqui como ladrão.');},
  A:forca,C:forca,D:forca,
  E:async()=>{await j.narra('Você dá um passo para dentro. O rádio da cozinha para. Josué responde olhando para o corredor, onde a mãe dorme.');await j.lugar('delegacia','tarde','14:20');j.poe('eu',9,6.9,0);j.poe('samira',10.3,6.4,-70);j.poe('iracema',9.2,5.2,0);await j.fala('samira','Meu cliente foi interrogado dentro de casa, sem saber que podia ficar calado. Vou pedir que isso saia do caso.');await j.fala('iracema','E vai sair. A doutora está certa.');}
 },{ok:{leg:8,prova:8,conf:6},x:{leg:-15,prova:-20,conf:-12},marca:'porta',dOk:'Na porta de Josué, entreguei a intimação e respeitei o tempo dele.',dX:'Na porta de Josué, passei por cima do que a lei permite.'});
 if(j.m('porta')==='ok')await j.humana('josue','Josué pega o papel, mas não fecha a porta. A vizinha continua atrás da cortina.','O que você diz antes de ir?',[
  {t:'“Obrigad{o|a|e} por me atender. Até as quatro.”',ef:{conf:3},m:'gentil',d:'Agradeci a Josué na porta, para a rua ouvir.',faz:async()=>{await j.fala('josue','Até as quatro.');await j.narra('Ele fala um pouco mais alto do que precisava. A cortina se fecha.');}},
  {t:'“Se lembrar de algo sobre as terças, anote.”',ef:{conf:1,prova:2},m:'terca',d:'Pedi que Josué pensasse nas terças-feiras.',faz:async()=>{await j.fala('josue','Terça? Terça quem fechava era o Breno.');j.pista('Terças-feiras','Josué confirma: às terças, quem fechava a loja era Breno.');}},
  {t:'Não digo nada e deixo ele em paz.',ef:{conf:1},m:'silencio',d:'Fui embora em silêncio e deixei Josué em paz.',faz:async()=>{await j.narra('A porta se fecha sem barulho. Você também anda sem barulho até o carro.');}}
 ],'josuePorta');
 else await j.humana('josue','Na saída da delegacia, Josué para ao seu lado. Ainda está de chinelo.','O que você diz a ele?',[
  {t:'“Eu errei com você. Me desculpe.”',ef:{conf:4},m:'desculpa',d:'Pedi desculpas a Josué.',faz:async()=>{await j.fala('josue','Minha mãe acordou e eu não estava lá.');await j.narra('Ele não diz que desculpa. Mas também não vai embora correndo.');}},
  {t:'“Alguém leva você para casa. Eu providencio.”',ef:{conf:3},m:'carona',d:'Arrumei uma carona para Josué voltar.',faz:async()=>{await j.fala('josue','Na viatura, não. Eu vou de ônibus.');}},
  {t:'Não encontro o que dizer.',ef:{conf:0},m:'silencio',d:'Não encontrei o que dizer a Josué.',faz:async()=>{await j.narra('Ele espera um pouco. Depois sai na chuva.');}}
 ],'josuePorta');
},
/* 4 — oitiva */
async j=>{
 const ok=j.m('porta')==='ok';
 await j.lugar('delegacia','tarde','16:00');
 j.poe('eu',21,3.35,180,{senta:1});j.poe('josue',21,1.1,0,{senta:1});j.poe('samira',22.25,2.2,-90,{senta:1});j.poe('otavio',19.75,2.2,90,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});j.poe('caique',12.4,10.2,180,{rotina:[[12.4,10.2],[8,12],[11,7]]});
 await j.titulo('16:00','Sala de oitivas','Com advogada e gravação');
 if(ok)await j.narra('Josué chegou dez minutos antes, de camisa passada. Samira pôs um bloco na mesa e uma caneta em cima, bem reta.');
 else await j.narra('Josué voltou porque quis, com Samira. Ninguém nesta sala esqueceu o começo da tarde.');
 await j.fala('samira','Meu cliente vai falar. Só peço que cada pergunta e cada silêncio fiquem registrados como aconteceram.');
 await j.fala('otavio','É para isso que eu tenho três canetas, doutora.');
 await j.fala('eu','Josué, você brigou com o senhor Valdemar quando saiu?');
 await j.fala('josue','Essa eu prefiro não responder.');
 let calou=false;
 await j.q('p1q7',{ok:async()=>{await j.fala('otavio','“Preferiu não responder.” Ponto. Próxima.');await j.narra('Os ombros de Josué descem um pouco.');},x:async()=>{await j.fala('samira','Peço que isso conste do registro. Ele escolheu o silêncio, e a escolha está protegida por lei.');await j.narra('Josué cruza os braços. A sala fica menor.');}},{marca:'silencio'});
 calou=!ok&&j.m('silencio')!=='ok';
 if(!calou){
  await j.fala('josue','Tem uma coisa que ninguém me perguntou. Cada funcionário tem um código para abrir o caixa. A máquina guarda qual foi usado.');
  await j.fala('samira','Está aí uma prova que não depende da palavra dele.');
  j.pista('Códigos do caixa','A máquina registra o código de quem abriu a gaveta. Josué contou por vontade própria.');j.ef({prova:6});j.poeM('codigo','sim');
 }else{await j.fala('josue','Eu tinha uma coisa para contar. Hoje, não tenho mais.');await j.narra('Samira guarda o bloco. A caneta reta vai junto.');j.poeM('codigo','nao');}
 j.decide(calou?'Josué foi embora sem contar o que sabia.':'Josué contou, por vontade própria, que o caixa registra o código de quem o abre.');
 await j.anda('samira',20.6,5.5);await j.anda('eu',21.6,5.4);j.vira('samira','eu');j.vira('eu','samira');
 await j.fala('samira',ok?'Você fez o certo na porta dele. Faço questão de dizer, porque quase nunca digo.':'Não estou aqui para atrapalhar você. Se a prova nasce torta, ela cai, e a loja também fica sem resposta.');
},
/* 5 — custódia */
async j=>{
 await j.lugar('delegacia','tarde','17:30');
 j.poe('eu',19.4,12.1,90);j.poe('jurandir',22.8,12,-90);j.poe('tadeu',21.6,14.15,180,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',8,12,0);j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('17:30','Custódia','Uma prisão por ordem do juiz');
 await j.fala('jurandir','[[mandado de prisão|Mandado]] cumprido, sem correria. O nome dele é Tadeu. Estou de pé desde as cinco.');
 await j.fala('tadeu','Minha irmã busca meu filho na escola quando eu não apareço. Alguém pode avisar que eu estou aqui?');
 await j.q('p1q8',{ok:async()=>{await j.toca('eu',{nome:'Irmã de Tadeu',disca:1});await j.fala('eu','Aqui é da delegacia da Maré Alta. O seu irmão está bem. Ele pediu para avisar que está aqui.');await j.narra('Do outro lado, alguém solta o ar que estava prendendo.');await j.voz('Obrigada por ligar. Eu busco o menino.');j.desliga();await j.fala('tadeu','Ela vai buscar o menino?');await j.fala('eu','Vai. E o juiz também já foi avisado.');},x:async()=>{await j.narra('O telefone fica no gancho. Às seis, uma mulher entra correndo na recepção. Ela já passou por dois hospitais.');await j.fala('tadeu','Era só uma ligação…');}});
 await j.fala('tadeu','E o senhor que me trouxe, como se chama?');
 await j.fala('jurandir','Para que você quer saber?');
 await j.narra('Jurandir não falou com maldade. Falou com sono. Mesmo assim, os dois olham para você.');
 await j.q('p1q9',{ok:async()=>{await j.fala('jurandir','Tem razão. Jurandir Lessa, agente. Está no papel também.');await j.fala('tadeu','Obrigado, seu Jurandir.');},x:async()=>{await j.fala('tadeu','Então eu fui preso por ninguém.');await j.narra('Jurandir olha para o próprio crachá, virado ao contrário.');}});
 j.decide(j.certa('p1q8')?'Avisei a irmã de Tadeu e o juiz na mesma hora.':'O aviso à irmã de Tadeu atrasou por minha causa.');j.decide(j.certa('p1q9')?'Tadeu soube o nome de quem o prendeu.':'Tadeu ficou sem saber quem o prendeu.');
},
/* 6 — balcão, Luzia */
async j=>{
 await j.lugar('delegacia','noite','19:10');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('luzia',2.6,8.1,90);j.poe('henrik',1.3,5.7,0,{senta:1});j.poe('valdemar',1.8,9.9,90);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('19:10','Ofensa no balcão','Segunda ocorrência');
 const pula=await j.aviso('Esta ocorrência fala de racismo. A ofensa não é repetida nem mostrada.');
 if(!pula){
  await j.narra('Uma mulher de avental entra e para no meio da recepção. Tem farinha na manga. O balcão está cheio.');
  await j.fala('luzia','Eu trabalho na padaria aqui da rua. Um cliente me ofendeu por causa da minha cor. Na frente de todo mundo.');
  await j.humana('luzia','Três pessoas no balcão pararam de falar para ouvir. Luzia baixou a voz.','Como você recebe Luzia?',[
   {t:'Ofereço a sala de acolhimento, para conversar com calma.',ef:{conf:4},m:'sala',d:'Levei Luzia para a sala de acolhimento antes de perguntar.',faz:async()=>{j.anda('caique',4,12.3);j.anda('luzia',1.6,13);await j.anda('eu',3.6,12.2);j.poe('luzia',1.05,13,90,{senta:1});j.poe('eu',4.55,13,-90,{senta:1});await j.narra('A sala tem luz baixa e um copo de água. Luzia bebe metade antes de falar de novo.');}},
   {t:'Pergunto se ela prefere falar aqui ou em outro lugar.',ef:{conf:4},m:'perguntou',d:'Perguntei a Luzia onde ela queria falar.',faz:async()=>{await j.fala('luzia','Aqui, não. Obrigada por perguntar.');await j.anda('luzia',1.6,13);j.poe('luzia',1.05,13,90,{senta:1});j.poe('eu',4.55,13,-90,{senta:1});}},
   {t:'Começo o registro ali mesmo, para ela não esperar.',ef:{conf:-1},m:'balcao',d:'Comecei o registro de Luzia no balcão, para ela não esperar.',faz:async()=>{await j.narra('Ela responde curto. A cada pergunta, olha para as pessoas atrás dela.');}}
  ],'luzia');
  await j.fala('luzia','Duas colegas viram. Mas me disseram que isso não dá em nada, que é só xingamento.');
  j.pista('Caso de Luzia','Ofensa por causa da cor, hoje, com duas testemunhas.');
 }
 await j.q('p1q10',{ok:async()=>{await j.fala('luzia','Então tem nome. E não é “só xingamento”.');await j.fala('eu','Tem nome, tem lei, e o tempo não apaga. Vou ouvir suas colegas amanhã.');},x:async()=>{await j.fala('luzia','Foi o que me disseram. Que não ia dar em nada.');await j.narra('Ela procura a bolsa. Está no ombro dela o tempo todo.');}},{ok:{leg:6,prova:3,conf:6},x:{leg:-8,prova:-4,conf:-10}});
 j.decide(j.certa('p1q10')?'Tratei a ofensa contra Luzia como a lei manda: injúria racial.':'Dei a Luzia uma informação errada sobre a ofensa que ela sofreu.');
},
/* 7 — noite na copa e fecho */
async j=>{
 await j.lugar('delegacia','noite','22:40');
 j.poe('eu',8.4,11.9,180);j.poe('caique',6.85,12.7,90,{senta:1});j.poe('jurandir',13.05,13.6,-90,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',12.4,7.2,0);
 await j.titulo('22:40','Copa','A chuva não parou');
 await j.fala('caique','Trouxe pão da padaria da minha mãe. Hoje eu quase chorei no balcão. Com a Luzia. É normal?');
 await j.humana('caique','O relatório ainda está pela metade. O café está quente.','O que você faz?',[
  {t:'Sento e digo que comigo também foi assim.',ef:{conf:4,ener:12},m:'conversa',d:'Sentei na copa e contei a Caíque como foi meu dia.',faz:async()=>{j.poe('eu',8.4,12.7,-90,{senta:1});await j.fala('caique','Que bom. Quer dizer, não é bom. Mas é bom saber.');await j.narra('Vocês dividem o último pão. Ninguém fala por um minuto, e tudo bem.');}},
  {t:'Digo que ele pode ir descansar, eu termino.',ef:{conf:3,ener:-6},m:'cuidou',d:'Mandei Caíque descansar e terminei o relatório.',faz:async()=>{await j.fala('caique','Amanhã eu trago dois pães.');await j.narra('Você termina o relatório ouvindo a chuva. As letras começam a dançar.');}},
  {t:'Pego um café e volto para o relatório.',ef:{conf:0,ener:5},m:'relatorio',d:'Peguei um café e voltei para o relatório.',faz:async()=>{await j.fala('caique','Vai lá. Eu guardo um pedaço.');}}
 ],'copa');
 await j.lugar('delegacia','noite','05:50');
 j.poe('eu',9.6,6.8,60);j.poe('iracema',11.2,7,-90);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',12.1,12.6,180);
 if(j.m('codigo')==='sim'){
  await j.fala('iracema','Valdemar mandou a lista de códigos do caixa. Na terça, quem abriu foi o código do Breno. Josué não estava lá.');
  j.pista('A lista do caixa','Na terça, a gaveta foi aberta com o código de Breno.');j.ef({prova:4});
  await j.fala('iracema','Isso ainda não condena ninguém. Breno será intimado, como qualquer pessoa. Do jeito certo.');
  await j.narra('No celular de Valdemar, uma mensagem para Josué: “Eu falei seu nome sem saber. Me desculpe”.');
  j.fim('O caso do armarinho anda: a lista do caixa aponta para o código de Breno, que será intimado.');
 }else{
  await j.fala('iracema','Valdemar ligou de novo. Continuamos com três chaves, uma câmera virada e nenhuma resposta.');
  await j.narra('O caso vai para o Quadro de Casos em Aberto. O papel fica torto. Você endireita.');
  j.fim('O caso do armarinho ficou em aberto. Josué sabia de algo e não quis mais contar.');
 }
 if(!j.certa('p1q8','p1q10'))await j.fala('iracema','Teve gente que saiu daqui com menos do que tinha direito. Hoje cedo a gente liga e corrige. Errar acontece. Deixar errado, não.');
 await j.fala('iracema','Primeiro plantão, {nome}. Amanhã a chuva continua. A gente também.');
}]};
