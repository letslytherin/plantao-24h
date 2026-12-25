/* Extra 7: A carta no livro de receitas (Português). Fora da história dos doze. */
PLANTOES[19]={n:19,extra:1,nome:'A carta no livro de receitas',questoes:Array.from({length:18},(x,i)=>'p19q'+(i+1)),
resumo:'Moacir comprou um livro de receitas usado. Dentro dele havia uma carta de 1987, fechada, que nunca chegou à dona.',
mudou:m=>[{sozinha:'Celeste leu a carta sozinha, no degrau. Depois chamou vocês para o café.',junto:'Celeste pediu que você lesse em voz alta. Na segunda linha, ela já sabia de cor.'}[m.carta]||''].filter(Boolean),
fontes:[{caso:'A carta no livro de receitas',rot:'comum',txt:'Cartas esquecidas em livros usados aparecem de vez em quando. Esta carta, as pessoas e a travessa são inventadas.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','tarde','14:10');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('moacir',2.5,8.1,90);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão extra 7','A carta no livro de receitas','Balcão da delegacia. Duas e dez da tarde.');
 await j.fala('moacir','Comprei este livro na banca de usados, pela receita de bolo de rolo. Na página quarenta, tinha isto.');
 await j.narra('Um envelope amarelado, com um lado aberto pelo tempo. Na frente, só se lê: “Celeste, Travessa das…”. O resto a umidade levou.');
 await j.fala('caique','É de 1987! Uma folha saiu pela ponta. Dá para ver um pedaço, sem abrir nada.');
 await j.q('p19q1',{ok:async()=>{await j.fala('caique','Então ela está contando uma história. Alguém bateu, e ninguém abriu.');},x:async()=>{await j.fala('otavio','Veja os verbos, Caíque. Um puxa o outro, como vagão.');}});
 await j.fala('moacir','Tem mais uma linha aqui. Fala de uma chave. Mas o que é que ela devolve, afinal?');
 await j.q('p19q2',{ok:async()=>{await j.narra('Você vira o envelope com cuidado. Alguma coisa pesa no fundo. É a chave.');j.pista('A chave','Pequena, de latão. Estava no fundo do envelope.');},x:async()=>{await j.narra('Você vira o envelope com cuidado. Alguma coisa pesa no fundo: uma chave. Era dela que o texto falava.');j.pista('A chave','Pequena, de latão. Estava no fundo do envelope.');}});
 await j.fala('otavio','Registre como objeto achado. E escreva direito, que isso vai para a mão de alguém que esperou muito.');
 await j.q('p19q3',{x:async()=>{await j.fala('otavio','Há dois “que” no mundo. Um olha para trás. O outro só faz a ponte.');}});
 j.decide('Registrei a carta como objeto achado, sem abrir o resto do envelope.');
},
async j=>{
 await j.lugar('delegacia','tarde','15:20');
 j.poe('eu',9,3.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',7.6,2.4,60);j.poe('lucia',10.6,3,-140);j.poe('moacir',1.3,10,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('15:20','A professora','Mesa de Otávio');
 await j.fala('lucia','Dei aula na travessa por anos. Conheci uma Celeste. Mostrem o que vocês escreveram.');
 await j.q('p19q4',{ok:async()=>{await j.fala('lucia','Muito bem. Esse “a” sobrando tira ponto desde que eu era aluna.');}});
 await j.fala('caique','Eu escrevi “preferi mais o caderno do que o computador”. Porque foi isso mesmo que eu fiz.');
 await j.q('p19q5',{x:async()=>{await j.fala('lucia','Fale do jeito que quiser. No papel, o verbo tem as manias dele.');}});
 await j.fala('lucia','A mãe dela costurava. Eu me lembro… Ou será que lembro?');
 await j.q('p19q6',{ok:async()=>{await j.fala('lucia','Lembro a máquina de costura. Lembro-me da máquina de costura. As duas servem.');}});
 await j.narra('Ela passa o dedo por cima do envelope, sem encostar.');
 await j.fala('lucia','Quem guardaria uma carta num livro de receitas? Alguém que ia mandar no dia seguinte.');
 await j.q('p19q9',{ok:async()=>{await j.fala('otavio','Escrevera. Bonito verbo. Quase ninguém mais usa, só a banca.');}});
 j.pista('Celeste','Lúcia conheceu uma Celeste na travessa. A mãe dela costurava.');
},
async j=>{
 await j.lugar('travessa','tarde','16:40');
 j.poe('eu',1.8,3.6,-150);j.poe('caique',4.4,3.4,-100);j.poe('tereza',-.4,2.4,60);
 await j.titulo('16:40','Travessa das Flores','Uma porta de cada vez');
 await j.fala('tereza','Celeste? Tem a da travessa e tem a do mercado. Qual delas?');
 await j.explora('Procure sinais da Celeste certa',[
  {id:'placa',em:[1.8,1],alt:1.7,rot:'Janela',faz:async()=>{await j.narra('Atrás do vidro, uma máquina de costura antiga, com um pano por cima. Ao lado, uma plaquinha feita à mão.');j.pista('A máquina de costura','Está na janela de uma casa da travessa.');j.ef({prova:3});}},
  {id:'ter',npc:'tereza',rot:'Tereza',faz:async()=>{await j.fala('tereza','A da travessa herdou a casa da mãe. Vive dizendo que a mãe saiu brigada com a avó e nunca explicou.');j.pista('A briga antiga','A mãe de Celeste se afastou da avó e nunca contou o motivo.');j.ef({prova:3});}}]);
 await j.narra('A plaquinha diz: “Consertos de roupa. Aceita-se encomendas.” Caíque aperta os olhos.');
 await j.q('p19q12',{ok:async()=>{await j.fala('caique','Aceitam-se encomendas. Eu não vou falar nada. É a casa dela.');}});
 await j.fala('tereza','Ela saiu. Volta às seis. Deixem um recado, que eu ponho debaixo da porta.');
 await j.q('p19q10',{x:async()=>{await j.fala('caique','Eu também escreveria “ver”. Melhor treinar isso antes de deixar bilhete.');}});
 await j.q('p19q14',{ok:async()=>{await j.fala('tereza','Por que ela não mandou? Isso eu também queria saber.');}});
},
async j=>{
 await j.lugar('delegacia','tarde','17:20');
 j.poe('eu',9,3.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',7.6,2.4,60);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('17:20','O termo de entrega','Antes das seis');
 await j.fala('otavio','Vamos ao termo. Uma folha. Se tiver erro, ela vai guardar o erro junto com a carta.');
 await j.q('p19q11',{x:async()=>{await j.fala('otavio','Pergunte ao verbo quem é o dono dele. Ele responde.');}});
 await j.q('p19q13',{});
 await j.q('p19q15',{ok:async()=>{await j.fala('otavio','Três lacunas, três perguntas. Assim se come o boi, um bife por vez.');}});
 await j.fala('iracema','Avisem o setor de achados por e-mail. E não me digam que e-mail não vale.');
 await j.q('p19q17',{});
 await j.fala('caique','Escrevi “Ninguém disse-me o sobrenome”. O computador sublinhou de azul.');
 await j.q('p19q7',{ok:async()=>{await j.fala('caique','Ninguém me disse. Ninguém me disse mesmo.');}});
 j.pista('Termo de entrega','Uma folha, sem erro, assinada por Iracema.');
},
async j=>{
 await j.lugar('travessa','tarde','18:05',{seco:1});
 j.poe('eu',1.8,3.6,-150);j.poe('caique',4.4,3.4,-100);j.poe('celeste',-.4,2.4,60);j.poe('tereza',-3.4,2.4,60);
 await j.titulo('18:05','A dona da carta','A chuva parou');
 await j.fala('celeste','Me disseram que a polícia queria falar comigo. Eu vim andando devagar, para demorar.');
 await j.narra('Você mostra o envelope. Ela não pega logo. Olha a letra primeiro.');
 await j.fala('celeste','É da minha avó. Ela fazia esse “C” que parece um anzol.');
 await j.q('p19q16',{ok:async()=>{await j.fala('celeste','Escreveu e não mandou. Era bem dela, isso.');}});
 await j.humana('celeste','Celeste segura a carta fechada com as duas mãos. A chave está no fundo do envelope.','O que você faz?',[
  {t:'Entrego e me afasto, para ela ler em paz.',ef:{conf:5},m:'sozinha',d:'Deixei Celeste ler a carta sozinha.',faz:async()=>{await j.narra('Ela senta no degrau. Lê uma vez. Dobra. Desdobra e lê de novo.');}},
  {t:'Pergunto se ela quer que eu leia em voz alta.',ef:{conf:5},m:'junto',d:'Ofereci ler a carta em voz alta para Celeste.',faz:async()=>{await j.narra('Ela diz que sim e fecha os olhos. Você lê devagar. É curta: um pedido de desculpa e uma receita.');}}],'carta');
 await j.fala('celeste','A chave é da máquina de costura. Da gaveta. Eu passei a vida achando que era enfeite.');
 await j.narra('A gaveta abre com um estalo. Dentro, botões, um dedal e uma foto: três mulheres rindo na mesma calçada.');
 await j.fala('caique','Falta a última linha do relatório. “A carta, portanto, chegou.” Posso?');
 await j.q('p19q18',{ok:async()=>{await j.fala('caique','Portanto, por conseguinte, logo. Chegou.');}});
 await j.q('p19q8',{ok:async()=>{await j.fala('celeste','Entregar-lhe-emos! Minha avó ia adorar vocês.');}});
 j.fim('A carta chegou à travessa quase quarenta anos depois. A gaveta da máquina de costura está aberta.');
}]};
