/* Extra 6: O áudio que parou a feira (Direito Constitucional). Fora da história dos doze. */
PLANTOES[18]={n:18,extra:1,nome:'O áudio que parou a feira',questoes:Array.from({length:17},(x,i)=>'p18q'+(i+1)),
resumo:'Um áudio falso diz que haverá estado de sítio no bairro. A feira começa a fechar. A resposta está na Constituição.',
mudou:m=>[{voz:'Seu Nestor gravou outro áudio, pedindo desculpas. Esse também correu o bairro.',papel:'Seu Nestor pregou um cartaz na feira, com a própria letra: “Eu me enganei”.'}[m.nestor]||''].filter(Boolean),
fontes:[{caso:'O áudio que parou a feira',rot:'comum',txt:'Uma mensagem falsa assusta um bairro inteiro. A história é inventada. As regras são as da Constituição, no texto em vigor em 2/10/2026, que é o que o edital cobra.'},
{caso:'A pergunta de Rui',rot:'real',txt:'STF, Tema 541: policiais civis e demais servidores que atuam diretamente na segurança pública não podem fazer greve. Os personagens são inventados.',link:'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'}],
cenas:[
async j=>{
 await j.lugar('feira','manha','08:30');
 j.poe('eu',2.6,3.4,130);j.poe('joana',4.5,.1,20);j.poe('jurandir',4,3.7,160);j.poe('gilson',-1.8,-1.45,0);j.poe('fig2',5.7,1.2,-110);j.poe('nestor',.8,2.2,60);
 await j.titulo('Plantão extra 6','O áudio que parou a feira','Feira da Maré Alta. Oito e meia.');
 await j.narra('Metade das bancas está fechando. As pessoas olham o celular e apertam o passo.');
 await j.fala('joana','Está no áudio! O governador vai decretar estado de sítio hoje. Ninguém mais pode sair de casa.');
 await j.fala('jurandir','O governador? Sítio? {nome}, me ajude aqui, antes que levem as lonas.');
 await j.q('p18q17',{ok:async()=>{await j.fala('joana','O governador nem pode fazer isso? Gilson! Abra a banca de volta!');},x:async()=>{await j.fala('joana','Agora é que eu não entendi mais nada. Vou guardar os tomates.');}});
 await j.fala('gilson','O áudio também diz que vão mudar a Constituição amanhã, no meio da crise.');
 await j.q('p18q3',{});
 await j.explora('Descubra de onde veio o áudio',[
  {id:'joa',npc:'joana',rot:'Joana',faz:async()=>{await j.fala('joana','Recebi do Gilson, que recebeu do primo, que recebeu de um grupo de dominó.');j.pista('O caminho do áudio','Joana, Gilson, o primo dele e um grupo de dominó.');j.ef({prova:3});}},
  {id:'nes',npc:'nestor',rot:'Seu Nestor',faz:async()=>{await j.fala('nestor','Dominó? Eu... eu jogo dominó. Mas eu só repeti o que ouvi no rádio. Ouvi mal, talvez.');j.pista('Seu Nestor','Ele ouviu mal uma notícia do rádio sobre um sítio, daqueles com galinhas.');j.ef({prova:3,conf:2});}}]);
 await j.narra('No rádio, a notícia era sobre a venda de um sítio. Com pomar, poço e galinhas.');
 await j.humana('nestor','Seu Nestor tira o boné. A feira inteira fechou por causa da voz dele, e ele sabe disso.','O que você sugere?',[
  {t:'Grave outro áudio, contando o que houve de verdade.',ef:{conf:5},m:'voz',d:'Sugeri que seu Nestor desmentisse o áudio com a própria voz.',faz:async()=>{await j.fala('nestor','“Aqui é o Nestor. O sítio tem galinha. Podem abrir a feira.” Ficou bom?');}},
  {t:'Escreva um cartaz. Eu ajudo a pregar.',ef:{conf:4,ener:-2},m:'papel',d:'Ajudei seu Nestor a pregar um cartaz na feira.',faz:async()=>{await j.narra('Ele escreve devagar, com letra de escola. Você segura a fita adesiva.');}}],'nestor');
},
async j=>{
 await j.lugar('delegacia','manha','10:40');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('zeca',2.5,8.1,90);j.poe('marina',1.3,10,0,{senta:1});j.poe('lucia',1.3,5.7,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('10:40','O bairro tem perguntas','Balcão da delegacia');
 await j.fala('zeca','Querem fechar o clube de dominó por causa do áudio. Somos uma associação, com ata e tudo!');
 await j.q('p18q4',{ok:async()=>{await j.fala('zeca','Decisão definitiva de juiz. Então hoje tem jogo.');}});
 await j.fala('marina','Eu pedi a um órgão os dados que ele tem sobre mim. Disseram que não mostram.');
 await j.q('p18q5',{});
 await j.fala('lucia','E o meu caso é outro. A Constituição me dá um direito, mas ninguém fez a norma para eu usar.');
 await j.q('p18q6',{x:async()=>{await j.fala('lucia','O que me falta não é um dado. É a regra.');}});
 await j.fala('caique','Isso me lembrou uma dúvida. Preciso de lei para poder trabalhar no que eu quiser?');
 await j.q('p18q2',{});
 j.decide(j.certa('p18q5','p18q6')?'Dei a cada pessoa o nome certo do remédio.':'Misturei os remédios da Constituição. Anotei para rever.');
},
async j=>{
 await j.lugar('praca','tarde','14:20');
 j.poe('eu',-1.6,3.4,-140);j.poe('bel',-3.6,-1.45,0,{senta:1});j.poe('nando',-2.8,2,60);j.poe('henrik',.2,2.7,-110);j.poe('zuleide',.9,3.9,-110);
 await j.titulo('14:20','Roda de conversa','Praça da Maré Alta');
 await j.fala('nando','Fui chamado para um emprego de noite, na padaria. Meu primo de 15 também. Ele pode?');
 await j.q('p18q7',{ok:async()=>{await j.fala('nando','Aprendiz, e de dia. E eu, com 16, também só de dia. Vou falar com o Moacir.');}});
 await j.fala('henrik','Minha esposa é brasileira e virou cidadã do meu país. Perdeu o Brasil?');
 await j.q('p18q8',{ok:async()=>{await j.fala('henrik','Ela vai chorar. De alegria. Ela chora de alegria também.');}});
 await j.fala('zuleide','No áudio diziam que o Brasil não tem objetivo. Está escrito em algum lugar?');
 await j.q('p18q1',{x:async()=>{await j.fala('zuleide','Isso é bonito, mas é tarefa? Objetivo, para mim, é coisa de fazer.');}});
},
async j=>{
 await j.lugar('delegacia','tarde','16:30');
 j.poe('eu',10.4,6.6,-40);j.poe('pmrui',12.2,6.4,-90);j.poe('iracema',11.4,4.6,180);j.poe('caique',9,8.4,30);j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('16:30','Cada um no seu lugar','Sala da equipe');
 await j.fala('pmrui','Eu fiquei na rua acalmando o povo. Vocês foram atrás do áudio. Está certo assim?');
 await j.q('p18q15',{ok:async()=>{await j.fala('pmrui','Rua comigo, investigação com vocês. Está escrito.');}});
 await j.fala('caique','E a lei que organiza a nossa polícia? É de Brasília ou daqui?');
 await j.q('p18q10',{});
 await j.fala('caique','E quem olha se a polícia está fazendo direito?');
 await j.q('p18q14',{});
 await j.fala('pmrui','Estou há quinze anos na polícia. Querem que eu seja candidato. Posso?');
 await j.q('p18q9',{ok:async()=>{await j.fala('pmrui','Posso. Mas minha mãe já disse que não vota em mim.');}});
 await j.fala('caique','E se a gente parar tudo para pedir aumento?');
 await j.q('p18q16',{x:async()=>{await j.fala('iracema','Separe as coisas, Caíque: ter sindicato e fazer greve.');}});
},
async j=>{
 await j.lugar('delegacia','noite','18:50');
 j.poe('eu',15.2,3,180);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('otavio',13.8,3.2,140);j.poe('caique',16.8,3.6,-160);j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('18:50','A Constituição de bolso','Sala da delegada');
 await j.narra('Iracema tira da gaveta uma Constituição pequena, com a capa mole de tanto uso.');
 await j.fala('otavio','No áudio diziam que, sem Presidente e sem Vice, quem assume é o governador.');
 await j.q('p18q11',{});
 await j.fala('otavio','E que o Presidente pode passar qualquer tarefa a um ministro.');
 await j.q('p18q12',{x:async()=>{await j.fala('iracema','Qualquer uma, não. São três, e nenhuma é das maiores.');}});
 await j.fala('caique','E vocês, que são estáveis? Nunca podem perder o cargo?');
 await j.q('p18q13',{ok:async()=>{await j.fala('iracema','Pode acontecer. Mas com defesa, e não por um áudio.');}});
 await j.ordem('Áudio chegou. E agora?','Coloque na ordem antes de passar adiante.',['Parar e não repassar','Perguntar quem disse e quando','Procurar a fonte oficial','Avisar quem mandou, com calma'],'Caíque lê a lista em voz alta e apaga três mensagens do próprio celular.');
 await j.narra('Lá fora, a feira noturna acendeu as lâmpadas. Em uma das bancas, alguém vende ovos com uma placa: “Direto do sítio”.');
 j.decide('Respondi a um boato com o texto da Constituição, uma pergunta por vez.');
 j.fim('A feira reabriu antes do meio-dia. O único sítio daquele dia tinha pomar, poço e galinhas.');
}]};
