/* Plantão 5: Preso na hora. Marca 'otavio' = 'ficou' libera a história dele. */
PLANTOES[5]={n:5,nome:'Preso na hora',questoes:['p5q1','p5q2','p5q3','p5q4','p5q5','p5q6','p5q7','p5q8','p5q9','p5q10'],mural:'p5m1',
resumo:'Flagrante de verdade e flagrante inventado. Depois, vinte e quatro horas correndo no relógio de Otávio.',
mudou:m=>[m.plano==='ok'?'A venda na feira não foi provocada. O flagrante ficou de pé.':'',m.otavio==='ficou'?'Otávio me contou o que aconteceu com ele. Agora eu sei por que ele olha tanto para o relógio.':m.otavio==='pouco'?'Otávio começou a me contar uma história e parou no meio.':'Otávio terminou a noite sozinho.',m.neide==='ok'?'Dona Neide soube quando e onde o filho verá um juiz.':''].filter(Boolean),
fontes:[
{caso:'“Eu encomendo dez”',rot:'real',txt:'STJ, AREsp 262.294, 6ª Turma (2017), com a Súmula 145 do STF. A polícia encomendou o produto por telefone e prendeu na entrega. Era flagrante preparado, e não houve crime. O caso real não era de celulares. Leandro e a feira são inventados.',link:'https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias-antigas/2017/2017-11-28_09-04_Reu-acusado-de-trafico-e-absolvido-apos-comprovacao-de-flagrante-preparado-pela-policia.aspx'},
{caso:'A mãe no banco da recepção',rot:'real',txt:'STF, Rcl 29.303, sessão encerrada em 3/3/2023. A audiência de custódia vale para todo tipo de prisão, em até 24 horas. Dona Neide é inventada.',link:'https://portal.stf.jus.br/noticias/verNoticiaDetalhe.asp?idConteudo=503579'},
{caso:'As mãos de Leandro',rot:'real',txt:'STF, Súmula Vinculante 11. Algema é exceção e exige motivo por escrito.',link:'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=1220'},
{caso:'O feirante segurou',rot:'comum',txt:'Uma pessoa comum impede um furto e segura o autor até a polícia chegar.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','manha','07:40');
 j.poe('eu',11,6.3,60);j.poe('wagner',12.6,6.4,-60);j.poe('iracema',11.8,5,180);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',8,12,0);
 await j.titulo('Plantão 5','Preso na hora','Sábado de feira. Sete e quarenta.');
 await j.fala('wagner','Achei o homem dos celulares. É simples: eu ligo e encomendo dez. Ele traz, a gente prende. Antes do almoço.');
 await j.narra('Jurandir ri. Caíque quase bate palmas. Iracema não diz nada e olha para você.');
 await j.q('p5q4',{ok:async()=>{await j.fala('eu','Se a gente encomenda, a venda é nossa, não dele. O caso cai, e com razão.');await j.fala('wagner','Puxa. Só queria ajudar.');},
  x:async()=>{await j.narra('Wagner já está com o telefone no ouvido. Iracema tira o aparelho da mão dele antes que alguém atenda. A tentativa ficou registrada.');await j.fala('iracema','Isso vai aparecer no processo. E eu mesma vou escrever que fomos nós.');}},{ok:{leg:8,prova:5,conf:3},x:{leg:-12,prova:-12,conf:-5},marca:'plano'});
 await j.fala('jurandir','Então a gente não vai? O homem abre a banca hoje, com encomenda ou sem.');
 await j.q('p5q5',{ok:async()=>{await j.fala('jurandir','Ficar parado olhando. Nisso eu sou doutor.');},x:async()=>{await j.fala('iracema','Olhar pode, {nome}. Feira é lugar de todo mundo. O que não pode é empurrar.');}});
 j.decide(j.m('plano')==='ok'?'Recusei o plano de encomendar celulares para prender o vendedor.':'Deixei andar um plano que inventaria o crime.');
},
async j=>{
 await j.lugar('feira','manha','10:10');
 j.poe('eu',-3.4,2.6,-160);j.poe('jurandir',-6.6,2.6,120);j.poe('gilson',-2.2,1.2,30);j.poe('ramon',-1.2,1.5,-60);j.poe('fig1',2.4,1.8,180);j.poe('fig3',-5.4,3.2,0);j.poe('fig2',4.4,3,-160,{rotina:[[4.4,3],[3,2.4],[5.6,3.6]]});
 await j.titulo('10:10','O feirante segurou','Primeira ocorrência');
 await j.narra('Caju, coentro, lona molhada. Vocês mal chegaram, e um grito corre a fila das bancas.');
 await j.fala('gilson','Aqui, moç{o|a|e}! Ele abriu minha caixa de dinheiro e saiu andando. Eu segurei pelo braço. Só pelo braço!');
 await j.fala('ramon','Ele nem é polícia! Isso pode?');
 await j.q('p5q1',{ok:async()=>{await j.fala('gilson','Podia. Ainda bem. Meu coração está na garganta.');await j.fala('jurandir','Agora é com a gente. O senhor pode soltar o braço dele.');},x:async()=>{await j.fala('gilson','Então eu errei?');await j.narra('Ele solta o braço de Ramon e esconde as mãos no avental. Jurandir precisa dar três passos rápidos.');}});
 await j.fala('jurandir','Me diga uma coisa. E se o Gilson não segura? Eu acho o homem dali a vinte minutos, com a caixa na mão. Ainda é flagrante?');
 await j.q('p5q2',{ok:async()=>{await j.fala('jurandir','Isso. A caixa fala por ele.');},x:async()=>{await j.fala('jurandir','Rapaz, já ouvi isso em tanta mesa de bar que quase virou lei.');}});
 await j.explora('Ouça Gilson e procure a última banca',[
  {id:'gil',npc:'gilson',rot:'Gilson',faz:async()=>{await j.fala('gilson','O dinheiro está todo aí. Conta comigo? Minha mão ainda treme.');await j.narra('Você conta em voz alta. Ele repete cada número. No fim, a mão parou.');j.ef({conf:3});}},
  {id:'ult',em:[5.6,1.4],alt:1.5,rot:'Última banca',faz:async()=>{j.poe('leandro',4.5,.1,20);await j.narra('Camisa azul. Oito celulares numa toalha, nenhum carregador. Debaixo da mesa, uma caixa de papelão com a mesma etiqueta do galpão.');j.pista('A banca de Leandro','Oito celulares e uma caixa com a etiqueta da carga do galpão.');j.ef({prova:4});}},
  {id:'caju',em:[-5.5,1],alt:1.3,rot:'Banca de caju',livre:1,faz:async()=>{await j.narra('A vendedora te dá um caju “para provar”. Você prova, compra três e perde a pose de disfarce.');j.ef({ener:6});}}
 ]);
 j.decide(j.certa('p5q1')?'Reconheci que Gilson podia segurar quem o furtou.':'Fiz Gilson achar que tinha errado ao segurar quem o furtou.');
},
async j=>{
 await j.lugar('feira','manha','11:00');
 j.poe('eu',2.6,3.4,130);j.poe('jurandir',4,3.7,160);j.poe('leandro',4.5,.1,20);j.poe('fig2',5.7,1.2,-110);j.poe('fig1',-1,2,180);j.poe('gilson',-1.8,-1.45,0);
 await j.titulo('11:00','A última banca','Caso principal');
 await j.narra('Vocês só olham. Um homem para na banca, aponta um aparelho e pergunta o preço. Ninguém da polícia falou com ele, nem com Leandro.');
 await j.fala('leandro','Esse aí faço por cem. Tenho mais guardado. Dez dias que estou com eles, já quero é me livrar.');
 await j.narra('Os números de três aparelhos batem com a lista da carga. O dinheiro muda de mão.');
 await j.anda('eu',4,1.7);j.vira('eu','leandro');j.anda('jurandir',3,.9);
 await j.fala('eu','Polícia Civil. Deixe as mãos onde eu possa ver, por favor.');
 await j.fala('leandro','Está bem. Está bem. Eu não vou correr.');
 await j.fala('jurandir','Dez dias guardando? Mas aí o crime não é velho?');
 await j.q('p5q3',{ok:async()=>{await j.fala('jurandir','Cada dia de guarda, um dia de crime. Entendi.');},x:async()=>{await j.fala('leandro','Então eu posso ir?');await j.fala('jurandir','Calma aí. Deixa a gente pensar direito.');}});
 await j.narra('Jurandir leva a mão às algemas. Leandro olha para o chão. Do outro lado da feira, uma mulher derruba uma sacola.');
 await j.q('p5q10',{ok:async()=>{await j.fala('eu','Não precisa, Jurandir. Ele vem andando com a gente.');await j.narra('Leandro atravessa a feira de mãos livres. A mulher da sacola vai atrás, sem conseguir chamar o nome dele.');},x:async()=>{await j.narra('O clique das algemas faz a feira inteira virar o rosto. A mulher da sacola põe a mão na boca. É a mãe dele.');await j.fala('jurandir','E o motivo por escrito? O que eu ponho? Que ele disse “está bem”?');}},{ok:{leg:5,prova:1,conf:5},x:{leg:-6,prova:-3,conf:-7}});
 j.pista('Prisão de Leandro','Às 11:00, vendendo celulares da carga do galpão. Não resistiu.');
 j.decide(j.certa('p5q10')?'Prendi Leandro em flagrante, sem algemas, porque ele não deu motivo.':'Leandro foi algemado sem motivo, diante da mãe.');
},
async j=>{
 await j.lugar('delegacia','tarde','12:20');
 j.poe('eu',10.6,2.6,-130);j.poe('otavio',9,.95,0,{senta:1});j.poe('leandro',21.6,14.15,180,{senta:1});j.poe('jurandir',7.4,2.5,50);j.poe('fig2',5.6,2.2,60);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('caique',11.4,4,-150);
 await j.titulo('12:20','Contra o relógio','O auto de prisão');
 await j.narra('Otávio tira o relógio do pulso e põe na mesa, virado para ele. Escreve num papel: 11:00.');
 await j.fala('otavio','Daqui para a frente, tudo se conta desta hora. Quem eu ouço primeiro?');
 await j.q('p5q6',{ok:async()=>{await j.fala('otavio','Jurandir, sente. Você prendeu, você abre a fila.');},x:async()=>{await j.fala('otavio','Ordem trocada é o primeiro lugar onde um advogado bom olha.');await j.fala('jurandir','Eu espero. Ou não espero?');}});
 await j.ordem('A tarde de Otávio','Ponha o flagrante na ordem.',['Ouvir o condutor, que assina e recebe o recibo do preso','Ouvir as testemunhas','Ouvir o preso, que pode ficar em silêncio','Encerrar o auto de prisão','Mandar o auto ao juiz e entregar a nota de culpa'],'Otávio risca cada linha com régua. São quase cinco da tarde.');
 await j.fala('otavio','Ele não tem advogado. Para onde vai este auto, e até quando?');
 await j.q('p5q7',{ok:async()=>{await j.fala('otavio','Amanhã, onze horas, é o fim do mundo. Eu entrego hoje.');},x:async()=>{await j.narra('Otávio não corrige na hora. Vira o relógio para você e espera. O ponteiro faz um barulho enorme.');await j.fala('otavio','Conta outra vez. Da prisão.');}});
 await j.explora('Leve a nota de culpa a Leandro',[{id:'lea',npc:'leandro',rot:'Leandro',faz:async()=>{
  await j.fala('leandro','Isso aí é para eu confessar? Está escrito “culpa”.');
  await j.q('p5q8',{ok:async()=>{await j.fala('leandro','Então isto fica comigo. Diz por que eu estou aqui e quem me trouxe.');await j.narra('Ele assina o recibo, dobra o papel e guarda no bolso da camisa.');},x:async()=>{await j.fala('leandro','Se é assim, eu não assino.');await j.narra('Ele empurra o papel de volta. Você vai ter de explicar de novo, desde o nome.');}});}},...j.livres()]);
 j.decide(j.certa('p5q6','p5q7','p5q8')?'O auto de Leandro ficou pronto na ordem certa e no prazo.':'O auto de Leandro teve idas e voltas, mas saiu dentro do prazo.');
},
async j=>{
 await j.lugar('delegacia','tarde','17:10');
 j.poe('eu',4.9,8,-90);j.poe('neide',1.3,10,0,{senta:1});j.poe('caique',4.9,9.4,-90);j.poe('leandro',21.6,14.15,180,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('17:10','A mãe no banco','Segunda ocorrência');
 await j.narra('Ela está ali desde o meio-dia. A sacola da feira tem uma marca de barro. Ninguém tinha perguntado o nome dela.');
 await j.fala('neide','Sou Neide. Mãe do Leandro. Eu não vim pedir para soltar. Quero saber se ele comeu e quando é que um juiz olha para ele.');
 await j.q('p5q9',{ok:async()=>{await j.fala('eu','Até amanhã, às onze. Com defesa do lado dele. O juiz vai olhar se a prisão foi legal e se ela precisa continuar.');await j.fala('neide','Até as onze. Eu consigo esperar até as onze.');},x:async()=>{await j.fala('neide','A moça do ônibus me disse outra coisa. Vocês também não sabem?');await j.narra('Ela não falou com raiva. Falou com cansaço, o que é pior.');}});
 j.poeM('neide',j.certa('p5q9')?'ok':'x');
 await j.humana('neide','Dona Neide tira da sacola um pão enrolado num pano. “Ele não almoçou. Pode?”','O que você faz?',[
  {t:'Confiro as regras com Jurandir e levo o pão.',ef:{conf:4,ener:-2},m:'levou',d:'Conferi as regras e levei a Leandro o pão da mãe.',faz:async()=>{await j.fala('leandro','É dela. Ela corta torto.');await j.narra('Você volta e conta isso a dona Neide. Ela ri e chora no mesmo lugar.');}},
  {t:'Explico que ele já jantou aqui e fico um pouco com ela.',ef:{conf:3,ener:-2},m:'ficou',d:'Sentei com dona Neide e contei que o filho tinha comido.',faz:async()=>{j.poe('eu',2.2,10,0,{senta:1});await j.narra('Vocês dois olham a chuva. Ela divide o pão em três, por costume, e lhe dá um pedaço.');}},
  {t:'Peço que ela vá para casa e prometo ligar.',ef:{conf:2},m:'ligar',d:'Prometi a dona Neide ligar com notícias do filho.',faz:async()=>{await j.fala('neide','Anote direito o número. O três parece um oito.');await j.narra('Você anota duas vezes.');}}
 ],'pao');
 await j.fala('leandro','{nome}? Posso falar uma coisa? Eu sei que posso ficar calado. Eu quero falar, com o defensor junto.');
 await j.narra('O defensor público chega às sete. Leandro fala dez minutos.');
 await j.fala('leandro','Eu só vendo. Quem traz não me diz o nome. Mas já vi caixas na Travessa das Flores. Na casa da porta verde. Mora uma mulher, Celeste.');
 j.pista('A porta verde','Leandro viu caixas na Travessa das Flores, na casa de Celeste. É só a palavra dele.');
 j.decide(j.m('neide')==='ok'?'Expliquei a dona Neide quando o filho verá um juiz.':'Dei a dona Neide uma informação errada sobre o filho.');
},
async j=>{
 await j.lugar('delegacia','noite','22:30');
 j.poe('eu',9,3.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',12.4,10.2,180);j.poe('jurandir',13.05,13.6,-90,{senta:1});
 await j.titulo('22:30','Cartório','Ainda falta papel');
 await j.narra('Todo mundo foi embora, menos o abajur e Otávio. A pilha de folhas chega ao cotovelo dele. O relógio continua em cima da mesa.');
 await j.humana('otavio','“Vá dormir”, diz Otávio, sem levantar os olhos. “Eu faço isso sozinho há dezenove anos.”','O que você faz?',[
  {t:'Puxo uma cadeira e pego metade da pilha.',ef:{conf:4,ener:-15,prova:2},m:'ficou',d:'Fiquei até tarde com Otávio e a pilha de papéis.',faz:async()=>{
   await j.narra('Meia hora sem palavra nenhuma. Depois ele fala, ainda escrevendo.');
   await j.fala('otavio','Faz dezenove anos. Um auto ficou debaixo de uma xícara. A minha xícara. Um rapaz passou quatro dias a mais preso, e era inocente.');
   await j.fala('otavio','Ele me perdoou. O nome dele é Elias. Eu não consegui fazer a mesma coisa.');
   await j.narra('Você olha a mesa. Papel, caneta, relógio. Nenhuma xícara. Nunca tem.');
   j.pista('O relógio de Otávio','Há dezenove anos, um papel esquecido deixou um inocente preso quatro dias a mais.');}},
  {t:'Fico meia hora e depois vou descansar.',ef:{conf:3,ener:-5},m:'pouco',d:'Ajudei Otávio por meia hora e fui descansar.',faz:async()=>{await j.fala('otavio','Sabe por que eu ponho o relógio na mesa?');await j.narra('Ele para. Risca uma linha com a régua. “Outro dia eu conto.”');}},
  {t:'Vou descansar. Amanhã preciso estar inteir{o|a|e}.',ef:{ener:15},m:'foi',d:'Fui descansar para o dia seguinte.',faz:async()=>{await j.fala('otavio','Isso também é cuidar do serviço. Boa noite.');await j.narra('Do corredor, você ainda vê o abajur aceso.');}}
 ],'otavio');
 j.fim(j.m('plano')==='ok'?'Leandro está preso, com o auto no prazo. Ele falou de uma casa de porta verde.':'Leandro está preso, mas a ligação que Wagner tentou fazer vai aparecer no processo. Ele falou de uma casa de porta verde.');
}]};
