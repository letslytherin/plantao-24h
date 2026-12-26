/* Plantão 12: A última noite. As pessoas atendidas voltam conforme as marcas. Marcas: 'fora' (última pergunta), 'pagina'. Final: j.final(). */
PLANTOES[12]={n:12,nome:'A última noite',questoes:['p12q1','p12q2','p12q3','p12q4','p12q5','p12q6','p12q7','p12q8','p12q9','p12q10','p12q11'],mural:'p12m1',
resumo:'Véspera de feriado, a cidade inteira na rua. A chuva para pela primeira vez.',aviso:'cita adolescentes em situação de rua. Só acolhimento e proteção.',
mudou:m=>[m.rua==='ok'?'Bel e Nando dormiram num lugar seguro, e ninguém os tratou como suspeitos.':'Bel e Nando se assustaram com a polícia antes de receber ajuda.',{casos:'A última página ficou com os casos.',pessoas:'A última página ficou com os nomes das pessoas.',eu:'A última página ficou com uma pergunta para mim.'}[m.pagina]||''].filter(Boolean),
fontes:[
{caso:'Dois adolescentes na calçada',rot:'real',txt:'STF, ADI 3.446, julgada em 8/8/2019. Criança ou adolescente não pode ser recolhido só por estar na rua. Bel e Nando são inventados.',link:FL.eca},
{caso:'O carro que não parou',rot:'real',txt:'STF, ADC 35 e RE 971.959, Tema 907. É válido o crime de fugir do local do sinistro para escapar da responsabilidade. Otto é inventado.',link:FL.fuga},
{caso:'A proposta das três da manhã',rot:'comum',txt:'Alguém oferece a prova que falta por um caminho fora da lei, na véspera da audiência.'}],
cenas:[
async j=>{
 await j.lugar('praca','noite','19:10',{seco:1});
 j.poe('eu',-1.6,3.4,-140);j.poe('caique',-.4,3.6,-150);j.poe('nando',-4.4,-1.45,0,{senta:1});j.poe('bel',-3.6,-1.45,0,{senta:1});j.poe('zuleide',2.6,2.8,-120);j.poe('nestor',3.6,3.2,-120);j.poe('josue',6,-.2,-90,{rotina:[[6,-.2],[4,.6],[6.8,1.2]]});
 await j.titulo('Plantão 12','A última noite','Véspera de feriado. Sete e dez.');
 await j.narra('Demora um minuto até alguém perceber. Um menino fecha o guarda-chuva. Depois outro. Parou de chover.');
 await j.fala('caique','Que silêncio esquisito.');
 const p=await j.aviso('Esta ocorrência cita dois adolescentes que dormem na rua. A cena trata só de acolhimento e proteção.');
 if(!p){
 await j.fala('zuleide','Boa noite. Aqueles dois ali dormem no banco faz três dias. Não fizeram nada, mas a gente fica com medo. Dá para recolher?');
 await j.explora('Chegue perto sem assustar',[
  {id:'bel',npc:'bel',rot:'Bel',faz:async()=>{await j.fala('eu','Oi. Eu sou {nome}. Posso me abaixar aqui?');await j.fala('bel','Pode. Você vai levar a gente?');await j.fala('eu','Não. Vim perguntar se vocês jantaram.');await j.narra('Ela tem um caderno de escola dentro de um saco plástico, para não molhar. Tem 13 anos. O irmão, Nando, tem 16.');}},
  {id:'nan',npc:'nando',rot:'Nando',faz:async()=>{await j.fala('nando','Eu não durmo. Eu fico olhando ela. Nossa mãe está internada, e o aluguel venceu.');j.pista('Bel e Nando','Irmãos. A mãe está no hospital. Precisam de abrigo e de comida.');}},
  {id:'jos',npc:'josue',rot:'Josué',livre:1,faz:async()=>{if(j.antes(1,'codigo')==='nao')await j.fala('josue','Boa noite. Eu trouxe um lanche para eles. Só isso. Não quero conversa com a polícia.');else await j.fala('josue','{nome}! Eu trouxe pão com queijo para os dois. No meu primeiro dia ruim, alguém daqui me tratou como gente. Eu lembro.');}}]);
 }else await j.narra('Dois irmãos, Bel e Nando, dormem na praça há três dias. A mãe está internada. Os vizinhos pedem que a polícia os “recolha”.');
 await j.fala('caique','São crianças? A regra muda, não muda?');
 await j.q('p12q1',{ok:async()=>{await j.fala('caique','Os dois são adolescentes. Bel, por um ano.');},x:async()=>{await j.fala('caique','Eu conferi. A linha é nos doze.');}});
 await j.fala('nestor','E então? Vão levar ou não vão?');
 await j.q('p12q2',{ok:async()=>{await j.fala('eu','Não vamos levar ninguém preso. Vou ligar para o Conselho Tutelar e para o abrigo. E quem quiser ajudar pode trazer um cobertor.');await j.narra('Nestor fica sem jeito. Cinco minutos depois, volta com dois cobertores e uma manta de sofá.');},
  x:async()=>{await j.narra('Nando se levanta e fica na frente da irmã, com os braços abertos. Tem dezesseis anos e está tremendo. Caíque segura o seu braço: “Não, {nome}. Eles não fizeram nada”.');}},{ok:{leg:8,conf:7},x:{leg:-11,conf:-10},marca:'rua'});
 await j.fala('zuleide','Então menor nunca vai preso?');
 await j.q('p12q3',{ok:async()=>{await j.fala('zuleide','Só no caso sério, e com juiz. Aqui não tem nada disso. Eu vou esquentar uma sopa.');},x:async()=>{await j.fala('caique','A lista é curta, dona Zuleide. E eles não estão em nenhuma linha dela.');}});
 j.decide(j.m('rua')==='ok'?'Acolhi Bel e Nando e chamei a rede de proteção.':'Quase apreendi dois adolescentes que só precisavam de abrigo.');
},
async j=>{
 await j.lugar('rua','noite','22:45',{seco:1});
 j.poe('eu',2.6,3.6,-60);j.poe('jurandir',4.6,1.9,-90);j.poe('artur',2,.35,0,{senta:1});j.poe('pmdan',.6,2,60);j.poe('silvio',3.4,1.4,-60);j.poe('fig1',-2.4,1.8,80);
 await j.titulo('22:45','O carro que não parou','Segunda ocorrência');
 await j.narra('Música em três janelas diferentes. Na esquina, uma bicicleta torta e um senhor sentado no degrau, com a perna esticada e um saco de gelo. Está bem, e está bravo.');
 await j.fala('artur','O primeiro bateu em mim e foi embora! O segundo, coitado, freou, a roda escorregou e me empurrou de novo. Mas esse ficou. Esse chamou ajuda.');
 await j.fala('silvio','Fui eu, o segundo. Sou o da janela, lembra? Fiz tudo o que o moço do resgate mandou pelo telefone. Eu vou ser preso?');
 await j.q('p12q7',{ok:async()=>{await j.fala('eu','Não vai. O senhor parou e cuidou dele. Vou anotar o que aconteceu, e o senhor vai para casa.');await j.narra('Sílvio senta no degrau, ao lado do homem da bicicleta. Os dois dividem o gelo.');},x:async()=>{await j.fala('pmdan','Esse não. Quem para e socorre não vai preso em flagrante. Se fosse, ninguém mais parava.');}});
 await j.fala('pmdan','O primeiro está duas ruas para cima. Bateu num poste. Não quer soprar o bafômetro, mas mal fica em pé.');
 await j.q('p12q5',{ok:async()=>{await j.fala('pmdan','Eu filmei. O doutor do resgate examinou. E a rua inteira viu.');j.pista('Otto','Sinais de embriaguez em vídeo, exame e testemunhas.');},x:async()=>{await j.fala('jurandir','Rapaz, e a gente antes do bafômetro fazia o quê? Olhava, escrevia, chamava testemunha. Continua valendo.');}});
 j.decide('Separei quem fugiu de quem parou para ajudar.');
},
async j=>{
 await j.lugar('delegacia','noite','00:15',{seco:1});
 j.poe('eu',21,3.35,180,{senta:1});j.poe('otto',21,1.1,0,{senta:1});j.poe('samira',22.25,2.2,-90,{senta:1});j.poe('otavio',19.75,2.2,90,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});j.poe('naira',16.9,11.42,0);j.poe('caique',12.4,10.2,180);
 await j.titulo('00:15','O porta-malas','Sala de oitivas');
 await j.fala('otto','Eu saí porque ninguém é obrigado a se acusar. Está na Constituição. Não está, doutora?');
 await j.narra('Samira abre a boca, pensa e fecha. Olha para você, curiosa.');
 await j.q('p12q6',{ok:async()=>{await j.fala('samira','Ficar no lugar não é confessar, Otto. Você podia ter ficado calado, lá. Agora fique calado aqui.');},x:async()=>{await j.fala('samira','Eu adoraria usar isso. O Supremo já respondeu, e não foi do jeito que ele quer.');}});
 await j.fala('otavio','No porta-malas havia uma pistola sem autorização. Ele diz que é como se estivesse em casa, porque passa o dia no carro.');
 await j.q('p12q4',{ok:async()=>{await j.fala('otavio','Porte. Se carro fosse casa, eu morava no meu. Pago por ele há seis anos.');},x:async()=>{await j.fala('otavio','Casa tem cama. O carro anda. Isso é porte.');}});
 await j.narra('O irmão de Otto autorizou a visita à casa dele e entregou quatro gaiolas. Caíque as cobriu com um pano, para os passarinhos dormirem.');
 await j.q('p12q8',{ok:async()=>{await j.fala('caique','Amanhã o pessoal do meio ambiente vem buscar. Um deles canta igual ao toque do telefone. Já atendi duas vezes.');},x:async()=>{await j.fala('naira','É crime também. Mas, para quem cria em casa, a lei deixava o juiz ser mais leve. Repare que ela mudou há pouco tempo.');}});
 await j.fala('caique','Só para eu treinar: se fosse só a fuga, sem arma e sem bebida, com pena de até um ano…');
 await j.q('p12q9',{ok:async()=>{await j.fala('caique','Até dois, Juizado. Essa eu não erro mais.');},x:async()=>{await j.fala('caique','É pela pena máxima. Dois anos. Eu fiz uma tabela.');}});
 await j.fala('caique','E aí ele assinava um papel e ia para casa?');
 await j.q('p12q10',{ok:async()=>{await j.fala('samira','Este estagiário vai longe. Só não sei para qual lado.');},x:async()=>{await j.fala('samira','Quase. Leia o parágrafo único do 69. É curto e bonito.');}});
},
async j=>{
 const a=j.antes;
 await j.lugar('delegacia','noite','01:40',{seco:1});
 j.poe('eu',4.9,8,-90);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('naira',16.9,11.42,0);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('caique',6.85,12.7,90,{senta:1});j.poe('samira',14,2.9,130);
 await j.titulo('01:40','Quem volta','Recepção');
 await j.narra('Noite de festa é assim: a porta não para. Só que, hoje, ninguém veio registrar nada.');
 j.poe('marina',2.5,8.1,90);
 await j.fala('marina',a(7,'escuta')==='x'?'Passei para dizer que estou bem. Mudei o turno, mudei a fechadura. Da próxima vez que alguém chegar como eu cheguei… deixem a pessoa contar uma vez só. Por favor.':'Passei para dizer que estou bem. Dormi seis noites seguidas. Trouxe bolo. Não é pizza, para variar.');
 await j.narra('Ela está com os dois sapatos iguais. Mostra, levantando um pé de cada vez.');
 j.tira('marina');
 if(a(4,'davi')!==undefined||a(4,'foto')!==undefined){j.poe('davi',2.5,8.1,90);await j.fala('davi',a(4,'foto')==='x'?'Eu soube que o Tiago ficou preso por causa do que eu disse. Eu devia ter falado que não tinha certeza. E vocês deviam ter me perguntado.':'Vim devolver o boné que me emprestaram. Outro dia vi o Tiago na rua. Ele me cumprimentou. Ainda bem que ninguém me empurrou para um nome.');j.tira('davi');}
 if(a(6,'casa')!==undefined){j.poe('celeste',2.5,8.1,90);await j.fala('celeste',a(6,'casa')==='x'?'Vim buscar um documento da minha filha. Só isso. Não, não quero sentar.':'Eu vou amanhã. No fórum. Vou falar. Você ficou do lado de fora quando podia ter entrado, e eu não esqueci.');if(a(6,'casa')==='x')await j.narra('Ela assina o recibo de pé, perto da porta. Agradece a Otávio, não a você.');j.tira('celeste');}
 if(a(10,'ivone')!==undefined){j.poe('ivone',2.5,8.1,90);
  if(a(10,'ivone')==='prometi'){await j.fala('ivone','Jogaram uma pedra na minha janela. Não me machuquei. Mas você disse que não ia acontecer nada.');await j.narra('Você não acha uma frase que sirva. Pede desculpa, sem “mas”. Chama a cabo Dandara e vai com Ivone medir a janela.');j.ef({conf:-6});}
  else if(a(10,'ivone')==='passo')await j.fala('ivone','Jogaram uma pedra na minha janela. Eu liguei para o seu número. Você atendeu no segundo toque, meio dormindo, e em dez minutos tinha uma viatura. Vim trazer sua blusa: reforcei os botões.');
  else await j.fala('ivone','Jogaram uma pedra na minha janela. Fiz o que combinamos: o terceiro dedo, o do telefone. A viatura veio. Você me avisou que podia acontecer. Por isso eu não me assustei tanto.');
  j.tira('ivone');}
 if(a(8,'dalva')!==undefined){j.poe('dalva',2.5,8.1,90);await j.fala('dalva','Eu trabalho aqui perto, no hospital. A mãe daqueles dois meninos está no meu andar. Vai ter alta na segunda. Eu cuido do recado.');j.tira('dalva');}
 await j.narra('A porta fecha. Fica um cheiro de bolo.');
 const L=[
  {id:'ota',npc:'otavio',rot:'Otávio',faz:async()=>{await j.fala('otavio','Fiz uma lista nova. Não é de prazos dos outros. É para a equipe inteira conferir junto, toda manhã. Se eu errar, alguém vê. Se alguém errar, eu vejo.');if(a(5,'otavio')==='ficou')await j.fala('otavio','Escrevi para o Elias, contando. Ele respondeu com um desenho de um relógio sem ponteiros.');}},
  {id:'nai',npc:'naira',rot:'Naira',faz:async()=>{await j.fala('naira','Amanhã eu explico o laudo no fórum. Vou dizer o que ele mostra e onde ele para. Gente que promete demais assusta o juiz, e me assusta também.');await j.fala('naira','E me chamaram para trabalhar em outra cidade. Eu ia dizer sim.');}},
  {id:'jur',npc:'jurandir',rot:'Jurandir',faz:async()=>{await j.fala('jurandir','Trinta dias para eu me aposentar. '+(a(6,'jurandir')==='contou'?'Procurei a família daquela casa errada. O menino tem vinte anos e faz curso de rádio. Fala o dia inteiro. Eu chorei no carro.':'Tem uma porta que eu abri errado, há oito anos. Era a casa errada, e havia um menino lá. Amanhã, depois do fórum, eu vou procurar aquela família. Está na hora de contar.'));}},
  {id:'cai',npc:'caique',rot:'Caíque',faz:async()=>{await j.fala('caique','A corregedoria me deu uma advertência. Eu mereci. Meu estágio acaba este mês, e eu tenho dois papéis na mochila: a prova da Defensoria e a da polícia.');await j.fala('caique','Eu queria um lugar onde alguém atende quando a pessoa pede uma pizza. Acho que existe nos dois.');}},
  {id:'sam',npc:'samira',rot:'Samira',faz:async()=>{await j.fala('samira',a(11,'samira')==='contou'||a(11,'samira')==='pediu'?'A filha de Heitor me contou que foi bem tratada aqui. Amanhã eu vou tentar derrubar cada folha de vocês. Queria que soubesse que é com respeito.':'Amanhã eu vou tentar derrubar cada folha de vocês. Não é pessoal. Se aguentarem a mim, aguentam qualquer coisa.');}},
  {id:'ira',npc:'iracema',rot:'Iracema',faz:async()=>{await j.fala('iracema','Fausto mandou hoje, por escrito, que eu largasse o caso. Com motivo e tudo. O motivo não para em pé, e agora está assinado. Mandei cópia para quem precisa ver.');if(a(9,'assumi')==='sim')await j.narra('Ela abre a gaveta. As duas folhas estão lá, a sua em cima da dela. “Guardei junto”, ela diz.');}},
  ...j.livres()];
 await j.explora('Fale com a equipe. É a última noite antes do fórum',L);
},
async j=>{
 await j.lugar('delegacia','noite','03:07',{seco:1});
 j.poe('eu',9,7.85,0,{senta:1});j.poe('jurandir',13.05,13.6,-90,{senta:1});j.poe('caique',6.85,12.7,90,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});
 await j.titulo('03:07','A última pergunta','Caso principal');
 await j.toca('eu',{txt:'São três e sete, outra vez.'});
 await j.narra('Você espera ouvir alguém pedindo uma pizza.');
 await j.fala('heitor','Sou eu. Estou na esquina da sua delegacia, com o caderno do Baltazar na mão. Contas, datas, nomes. O meu está lá. É a prova que falta, não é?');
 await j.fala('heitor','Desça sozinh{o|a|e}. Eu entrego. Você rasga duas folhas, leva o resto ao fórum e vira herói. Sem advogada, sem papel. Ninguém precisa saber como apareceu.');
 await j.narra('Pela janela, dá para vê-lo. Um homem parado debaixo de um poste, com um caderno embaixo do braço. Dezoito passos. A pasta do caso está na sua mesa, com um lugar vazio no meio.');
 await j.q('p12q11',{ok:async()=>{
   await j.fala('eu','Não. Se quiser entregar, a porta da frente está aberta. Venha com a doutora Samira, e a delegada recebe tudo por escrito. As folhas todas.');
   await j.narra('Silêncio. Dá para ouvir a respiração dele e a sua.');j.desliga();
   await j.narra('Você conta a Iracema, palavra por palavra, e escreve a hora.');
   await j.narra('Às cinco e vinte, a porta da frente se abre. É Samira, com o cabelo molhado do banho, e Heitor atrás dela. Ele quer um acordo. Do jeito que a lei permite. O caderno chega inteiro.');
   j.pista('O caderno de contas','Entregue com advogada, por escrito, com todas as folhas. O acordo ainda depende do juiz.');},
  E:async()=>{j.desliga();await j.narra('Você desliga e não conta a ninguém. Às seis, a câmera da esquina mostra Heitor pondo o caderno numa lixeira em chamas. Iracema pergunta se alguém sabia. Você demora a responder.');await j.fala('eu','Eu sabia. Ele ligou para mim.');},
  x:async()=>{j.desliga();await j.narra('Você desce. Dezoito passos. O caderno está morno do braço dele. Quando você volta, Iracema está no corredor, de luz acesa.');await j.fala('iracema','Como isso chegou até você?');await j.narra('É a pergunta que Samira vai fazer daqui a cinco horas. Você tenta três respostas. Nenhuma fica de pé. O caderno vai para um envelope. Por fora, uma palavra: “ilícita”.');}},{ok:{leg:12,prova:14,conf:6},x:{leg:-18,prova:-16,conf:-8},marca:'fora',dOk:'Recusei o caderno na calçada. Ele entrou pela porta da frente.',dX:'Deixei a prova que faltava se perder por um caminho torto.'});
},
async j=>{
 const f=j.final();
 await j.lugar('forum','manha','08:00',{seco:1});
 j.poe('eu',.4,4,180);j.poe('iracema',-1,3.4,150);j.poe('otavio',-2.2,4,130);j.poe('naira',1.8,3.6,-150);j.poe('jurandir',2.8,4.4,-140);j.poe('caique',-.6,5,180);j.poe('samira',4.6,2.2,-120);
 await j.titulo('08:00','O fórum','Sol, pela primeira vez');
 await j.narra('Ninguém trouxe óculos escuros. Todo mundo aperta os olhos. Otávio segura o guarda-chuva fechado como quem segura um cachorro velho.');
 await j.narra('Dentro, leva quatro horas. O juiz lê devagar. Naira diz o que o laudo mostra e onde ele para. Samira tenta cada porta.');
 if(f.id==='recomeco'){
  await j.fala('samira',{fora:'Excelência, de onde veio este caderno?',bar:'Excelência, quem era o caminhoneiro do bar?',casa:'Excelência, quem soltou a corrente daquela porta?',geral:'Excelência, há um pedaço sem explicação aqui. E outro aqui. Posso continuar?'}[f.por]);
  await j.narra('Aquela parte cai. Você sabia. O juiz mantém o que foi feito direito e manda o resto para fora do processo.');
  await j.narra('Na calçada, vocês não fogem de ninguém. Você procura Amaro e conta a verdade: o que se perdeu, por culpa de quem, e o que ainda está de pé.');
  await j.fala('amaro','Obrigado por me dizer na cara. E agora?');
  await j.fala('eu','Agora a gente abre a pasta de novo. Do começo, com o que é limpo.');
 }else if(f.id==='embora'){
  await j.narra('As folhas aguentam. O processo segue, com Baltazar, o motorista e Heitor. Ninguém solta fogos. Iracema fecha os olhos e respira.');
  await j.narra('No corredor havia uma cadeira para uma testemunha que tinha dito que viria. Ela ficou vazia a manhã toda.');
  await j.fala('iracema','Fizemos direito com os papéis, {nome}. Com ela, eu não sei. Pense nisso sem se bater.');
 }else{
  await j.narra('As folhas aguentam, uma por uma. Samira fecha a pasta dela às onze e quarenta e, antes de sair, inclina a cabeça para a sua mesa.');
  await j.narra('O processo segue, com Baltazar, o motorista e Heitor. Ninguém solta fogos. Mas Jurandir compra café para todo mundo, e o café é bom.');
 }
 await j.fala('samira',f.id==='recomeco'?'Vocês podiam ter escondido. Não esconderam. A próxima vai ser mais difícil para mim.':'Hoje eu perdi quase tudo. Dormi bem mesmo assim. Vocês não sabem como isso é raro.');
 if(f.aberta){
  await j.narra('A mesa da calçada é pequena para seis. Vocês cabem.');
  await j.fala('naira','Liguei para a outra cidade. Disse que não. Lá eles têm uma lupa melhor. Mas aqui alguém segura a lona.');
  await j.fala('caique','Me inscrevi na Defensoria. Não chorem. Vou ficar do outro lado do balcão, mandando pizza.');
  await j.fala('otavio','Hoje de manhã eu olhei o relógio só uma vez.');
  await j.fala('iracema','Peguei as duas folhas da gaveta. A minha, de seis anos atrás, e a sua. Vou emoldurar? Não. Vou deixar onde os novos possam ler.');
  await j.fala('jurandir','A minha mesa fica livre no fim do mês. Tem uma gaveta que emperra e uma vista para o quadro. É sua, {nome}. Já pus seu nome, a lápis. Você passa a caneta.');
 }else{
  await j.fala('jurandir','Vinte e nove dias. Vou sentir falta até do café ruim.');
  await j.fala('otavio','Amanhã, às sete, conferência da lista. Quem quiser.');
  await j.narra('Todo mundo quer. Ninguém diz.');
 }
 await j.humana('caique','O caderno tem uma folha em branco. É a última. O sol bate nela.','O que você escreve?',[
  {t:'Os casos: o que ficou de pé e o que ficou aberto.',ef:{conf:1},m:'casos',d:'Escrevi na última página os casos que fechei e os que deixei abertos.',faz:async()=>{await j.narra('Doze plantões cabem em doze linhas. Você relê e acha pouco. Depois acha certo.');}},
  {t:'Os nomes das pessoas que passaram pela porta.',ef:{conf:1},m:'pessoas',d:'Escrevi na última página o nome de cada pessoa que passou pela porta.',faz:async()=>{await j.narra('Luzia, Josué, Ivone, Davi, Neide, Celeste, Igor, Marina, Dalva, Deco, Amaro, Bel, Nando. A folha acaba antes da lista. Você continua na contracapa.');}},
  {t:'Uma pergunta para mim, para eu reler daqui a um ano.',ef:{conf:1},m:'eu',d:'Escrevi na última página uma pergunta para reler daqui a um ano.',faz:async()=>{await j.narra('Você escreve, fecha o caderno e não mostra a ninguém. Caíque não pergunta. Está aprendendo.');}}
 ],'pagina');
 await j.toca('eu',{txt:'Os seis se olham.'});
 await j.fala('eu','Delegacia da Maré Alta. Pode falar, eu estou ouvindo.');
 j.fecha(f);
}]};
