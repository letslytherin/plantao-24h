/* Plantão 7: A ligação das três da manhã. Marcas: 'escuta' (ok/x), 'marina' (escolha), 'joana'. */
PLANTOES[7]={n:7,nome:'A ligação das três da manhã',questoes:['p7q1','p7q2','p7q3','p7q4','p7q5','p7q6','p7q7','p7q8','p7q9','p7q10'],mural:'p7m1',
resumo:'O telefone toca. Uma voz baixa pede uma pizza que a delegacia não vende.',aviso:'violência doméstica. Nada é encenado: a história começa quando Marina já está segura.',
mudou:m=>[m.escuta==='ok'?'Marina contou uma vez só, e foi ouvida.':'Marina precisou repetir o que não queria repetir.',{nao:'Ela guardou a frase: a culpa não foi dela.',depois:'Marina sabe que pode voltar quando quiser.',quieto:'Ficamos em silêncio, e ela não ficou sozinha nele.'}[m.marina]||'',m.joana==='ok'?'Joana soube que ainda tinha prazo.':'Joana quase foi embora com a informação errada.'].filter(Boolean),
fontes:[
{caso:'Quem tira o agressor de casa',rot:'real',txt:'STF, ADI 6.138, julgada em 23/3/2022. É válida a lei que deixa o delegado ou o policial afastar o agressor quando a cidade não é sede de comarca, com aviso ao juiz em 24 horas. Marina é inventada.',link:FL.mp138},
{caso:'Até quando vale a proteção',rot:'real',txt:'STJ, Tema 1.249, julgado em 13/11/2024. A medida protetiva dura enquanto houver risco.',link:FL.prazo},
{caso:'O vizinho de Tereza',rot:'real',txt:'STF, ARE 1.537.713, Tema 1.412, julgado em 19/8/2026. As medidas protetivas valem para a violência de gênero mesmo sem laço de família ou namoro. Tereza é inventada.',link:FL.fora},
{caso:'O prazo de Joana',rot:'comum',txt:'Uma pessoa recebe na delegacia uma informação que já foi verdade e deixou de ser. A Lei 15.438 mudou o prazo em 18/6/2026.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','noite','03:07');
 j.poe('eu',4.9,8,-90);j.poe('caique',7.6,8.6,-100);j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13.05,13.6,-90,{senta:1});
 await j.titulo('Plantão 7','A ligação das três da manhã','Três e sete. Só a chuva trabalha.');
 const p=await j.aviso('Este plantão fala de violência doméstica. Nada é mostrado. A história começa quando a pessoa já está em segurança.');if(p)j.poeM('pulou','sim');
 if(!p){
 await j.toca('eu',{txt:'São três e sete da manhã.'});
 await j.fala('eu','Delegacia da Maré Alta, boa noite.');
 await j.voz('…');
 await j.voz('Boa noite. Eu queria uma pizza.');
 await j.fala('caique','Pizza? A essa hora? É trote.');
 await j.narra('Você levanta a mão e pede silêncio. Quem passa trote ri. Essa voz não está rindo.');
 await j.fala('eu','Entendi. Vou fazer umas perguntas, e a senhora só responde sim ou não. A senhora está em perigo?');
 await j.voz('Sim. Grande, por favor.');
 await j.fala('eu','Fique na linha, se puder. Me diga o endereço da entrega.');
 await j.narra('Ela diz a rua e o número, devagar. Você escreve e vira o papel para Caíque. Ele não está mais sorrindo.');
 await j.radio('caique','Maré Alta para a ronda. Mulher em perigo dentro de casa. Vou passar o endereço. É urgente.');
 await j.radio('caique','Ronda na escuta. Estamos a caminho.',undefined,'Cabo Dandara');
 await j.fala('eu','A sua pizza já saiu. Pode deixar o telefone ligado, sem falar nada. Eu fico aqui.');
 await j.voz('…obrigada.');
 j.passa(340);
 await j.narra('Seis minutos. Você não desliga. Ninguém na sala fala.');
 await j.radio('caique','Ela saiu andando. Está com a gente. Está bem.',undefined,'Cabo Dandara');
 j.desliga();
 j.pista('O pedido de pizza','Era um pedido de ajuda. A viatura chegou em seis minutos.');
 }
 await j.fala('caique','Eu ia desligar, {nome}. Eu ia mesmo desligar.');
 await j.fala('eu','Agora você já sabe. Da próxima, você escuta primeiro.');
 await j.fala('caique','E tem mais. Ela contou pelo rádio que ele mandou mensagem dizendo que ia fazer mal à mãe dela, “para ela aprender”. Isso conta? A mãe nem mora lá.');
 await j.q('p7q1',{ok:async()=>{await j.fala('caique','Ele mira na mãe para acertar nela. Vou escrever isso no meu caderno, com a data da lei.');},x:async()=>{await j.fala('caique','Espera, tem um inciso novo. Está aqui no cartaz, olha. Foi incluído este ano.');}});
 j.decide(p?'Atendi uma ligação de madrugada e mandei a viatura.':'Reconheci um pedido de ajuda escondido num pedido de pizza.');
},
async j=>{
 await j.lugar('delegacia','noite','03:50');
 j.poe('eu',2.8,11.9,-150);j.poe('marina',1.05,13,90,{senta:1});j.poe('caique',5.2,11.6,-110);j.poe('pmdan',2.4,6.7,90);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('03:50','Um copo de água','Sala de acolhimento');
 await j.narra('Marina está sentada na ponta do sofá, com um casaco por cima do pijama. Segura o copo com as duas mãos. O celular dela vibra e vibra, virado para baixo.');
 await j.explora('Cuide do lugar antes das perguntas',[
  {id:'por',em:[5.2,12.2],alt:1.6,rot:'Porta',faz:async()=>{await j.narra('Você encosta a porta e deixa uma fresta. Pergunta se está bom assim. Ela olha para a fresta, vê o corredor e faz que sim.');j.ef({conf:3});}},
  {id:'cel',em:[1.6,14.2],alt:.8,rot:'Celular dela',faz:async()=>{await j.fala('eu','Quer que eu ponha no silencioso? Não vou ler nada. E não apague as mensagens: elas podem ajudar a senhora.');await j.narra('Ela mesma desliga o som. É a primeira coisa que decide desde que chegou.');j.pista('As mensagens','Estão guardadas no celular de Marina, sem apagar nada.');j.ef({prova:3});}},
  {id:'dan',npc:'pmdan',rot:'Cabo Dandara',livre:1,faz:async()=>{await j.fala('pmdan','Ela desceu com a chave na mão e o sapato trocado. Um de cada par. Não comenta não, que ela ainda não viu.');}}]);
 j.poe('eu',4.55,13,-90,{senta:1});
 await j.fala('marina','O moço da entrada já me perguntou tudo. A policial também. Vou ter que contar de novo?');
 await j.q('p7q3',{ok:async()=>{await j.fala('eu','Uma vez só. Eu gravo, se a senhora concordar, e ninguém aqui vai pedir para repetir.');await j.narra('Ela conta. Às vezes para, e você não completa a frase por ela. Leva vinte minutos. No fim, o copo está vazio.');},
  x:async()=>{await j.narra('Marina começa de novo. No meio, para. “Eu já disse isso”, ela fala, e fecha o casaco até o pescoço. Caíque olha para você e balança a cabeça, bem de leve.');}},{ok:{leg:7,prova:5,conf:8},x:{leg:-9,prova:-5,conf:-10},marca:'escuta'});
 await j.fala('marina','Mas nós nem morávamos juntos. E já tinha terminado, faz um mês. Isso é Maria da Penha?');
 await j.q('p7q2',{ok:async()=>{await j.fala('eu','É. A lei olha para a relação, não para o endereço.');},x:async()=>{await j.fala('caique','Desculpe eu me meter. A lei diz que não precisa morar junto. Está no artigo cinco.');await j.fala('marina','Que bom que você se meteu.');}});
 j.decide(j.m('escuta')==='ok'?'Ouvi Marina uma vez só, em lugar reservado.':'Fiz Marina repetir o que ela já tinha contado.');
},
async j=>{
 await j.lugar('delegacia','noite','04:30');
 j.poe('eu',15.2,3,180);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('caique',13.6,3.1,130);j.poe('otavio',9,.95,0,{senta:1});j.poe('marina',1.05,13,90,{senta:1});
 await j.titulo('04:30','Quem decide a porta','Caso principal');
 await j.fala('iracema','Ela quer voltar para o apartamento dela sem encontrar com ele. Ele tem uma cópia da chave e está lá dentro.');
 await j.fala('caique','No curso eu ouvi que o delegado pode tirar o agressor de casa. A senhora assina e pronto, não é?');
 await j.narra('Iracema não responde. Passa a pergunta para você com os olhos.');
 await j.q('p7q4',{ok:async()=>{await j.fala('iracema','Isso. Em cidade pequena, sem juiz por perto, eu poderia. No Recife, eu peço. E peço agora.');},x:async()=>{await j.fala('iracema','Se eu fizer desse jeito, ele volta para dentro de casa amanhã, com um papel do juiz dizendo que eu errei. Marina não merece isso.');}},{ok:{leg:7,prova:2,conf:4},x:{leg:-9,prova:-3,conf:-5}});
 await j.anda('eu',10.4,2.6);j.vira('eu','otavio');
 await j.fala('otavio','O pedido dela vai separado do inquérito. E tem prazo. Você sabe que eu gosto de prazo.');
 await j.q('p7q5',{ok:async()=>{await j.fala('otavio','Quarenta e oito. Mas eu mando em quarenta e oito minutos.');await j.narra('Ele estala os dedos e digita. É o som mais rápido da delegacia.');},x:async()=>{await j.fala('otavio','Não, não. Tenho uma lista na parede só para isso, com caneta de três cores. Olhe a vermelha.');}});
 j.pista('O pedido ao juiz','Medida protetiva pedida de madrugada, em papel separado.');
},
async j=>{
 await j.lugar('delegacia','manha','06:10');
 j.poe('eu',4.55,13,-90,{senta:1});j.poe('marina',1.05,13,90,{senta:1});j.poe('caique',8,12,-90);j.poe('otavio',9,.95,0,{senta:1});
 await j.titulo('06:10','O papel do juiz','A janela começa a clarear');
 await j.narra('O juiz de plantão decidiu às cinco e quarenta. Ele tem de sair do apartamento, devolver a chave e ficar longe dela e da mãe dela.');
 await j.fala('marina','E isso vale até quando? Um mês? Eu não durmo se tiver uma data.');
 await j.q('p7q6',{ok:async()=>{await j.fala('eu','Não tem data. Vale enquanto houver risco.');await j.narra('Ela solta o ar. Parece que estava guardando desde as três.');},x:async()=>{await j.narra('Marina começa a contar nos dedos. Caíque abre a porta com o cartaz na mão. “Desculpe, não é isso. É enquanto houver risco.”');}});
 await j.fala('marina','Eu liguei para vocês pedindo pizza. Olha que ridículo.');
 await j.fala('eu','Foi a ideia mais inteligente que alguém teve nesta delegacia esta semana.');
 await j.narra('Ela ri, e o riso vira outra coisa. Você espera.');
 await j.humana('marina','“Eu devia ter saído antes. Eu voltei duas vezes. A culpa foi minha?”','O que você faz?',[
  {t:'“Não. Quem escolheu machucar foi ele.”',ef:{conf:4},m:'nao',d:'Disse a Marina que a culpa não foi dela.',faz:async()=>{await j.narra('Ela não responde. Repete a frase sem som, só com a boca. Depois pede um lápis e escreve no papel do juiz, no canto.');}},
  {t:'“Sair é difícil. A senhora saiu hoje.”',ef:{conf:4},m:'depois',d:'Disse a Marina que sair é difícil, e que ela saiu.',faz:async()=>{await j.fala('marina','Hoje. É. Hoje eu saí.');await j.fala('eu','E, se um dia precisar de novo, a porta é a mesma. Ninguém aqui vai contar quantas vezes.');}},
  {t:'Fico em silêncio ao lado dela até ela querer falar.',ef:{conf:3,ener:-3},m:'quieto',d:'Fiquei em silêncio ao lado de Marina.',faz:async()=>{j.poe('eu',2.4,13.9,-140);await j.narra('Passa um ônibus. Passa outro. Ela encosta a cabeça na parede e fecha os olhos. Quando abre, diz: “Não foi, né?”. Você balança a cabeça.');}}
 ],'marina');
 await j.narra('Na saída, ela olha para baixo e vê os sapatos trocados. Desta vez, vocês dois riem. A mãe dela está na recepção, com um guarda-chuva grande.');
},
async j=>{
 await j.lugar('delegacia','manha','09:20');
 j.poe('eu',4.9,8,-90);j.poe('tereza',2.5,8.1,90);j.poe('nelio',7.4,3,-120);j.poe('joana',9,3.2,180);j.poe('otavio',11.4,2.4,-90);j.poe('caique',4.9,9.4,-90);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('09:20','O vizinho','Primeira ocorrência');
 await j.fala('tereza','Tenho vergonha até de contar. É meu vizinho. Eu disse não para um café, em março. Desde então ele sabe a hora que eu saio e a hora que eu chego. Trocou o turno dele para bater com o meu.');
 await j.fala('caique','A senhora e ele já… tiveram alguma coisa?');
 await j.fala('tereza','Nunca! É por isso que me disseram que não adiantava vir. Que essa proteção é para marido.');
 await j.q('p7q7',{ok:async()=>{await j.fala('eu','Já houve essa dúvida. O Supremo respondeu em agosto: vale para a senhora também.');await j.narra('Tereza tira da bolsa um caderno. Data, hora, onde ele estava. Quarenta e uma linhas. Ela já tinha feito metade do trabalho.');j.pista('O caderno de Tereza','Quarenta e uma datas em que o vizinho a seguiu.');j.ef({prova:4});},
  x:async()=>{await j.narra('Tereza começa a guardar um caderno na bolsa. Caíque lê alguma coisa no celular e levanta a voz sem querer: “Espera! Saiu em agosto. Vale, sim!”.');}});
 await j.narra('Do cartório vem a voz de Nélio, alta como sempre.');
 await j.anda('eu',8.2,4);j.vira('eu','joana');
 await j.fala('nelio','Seis meses, minha senhora. O prazo é de seis meses. Ele começou a perseguir a senhora em julho, e já é fim de janeiro. Perdeu.');
 await j.fala('joana','Perdi. Está bem. Eu não sabia que isso tinha prazo.');
 await j.q('p7q9',{ok:async()=>{await j.fala('eu','Doze, Nélio. Mudou em junho do ano passado. Dona Joana, a senhora não perdeu nada. Sente, por favor.');await j.fala('joana','Eu já estava na porta.');},x:async()=>{await j.narra('Joana já está na porta quando Otávio levanta a folha dos prazos. A caneta vermelha marcou uma linha nova: doze meses. Você corre e a alcança na calçada.');}},{ok:{leg:5,prova:1,conf:5},x:{leg:-6,prova:-2,conf:-6},marca:'joana'});
 await j.fala('nelio','Eu aprendi seis.');
 await j.fala('otavio','Eu também. A lei muda sem avisar a gente. Por isso eu faço a lista.');
 j.decide(j.m('joana')==='ok'?'Corrigi um prazo errado antes que Joana fosse embora.':'Joana quase perdeu um direito por causa de um prazo antigo.');
},
async j=>{
 await j.lugar('delegacia','tarde','15:40');
 j.poe('eu',9,7.85,0,{senta:1});j.poe('caique',12.1,12.6,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});j.poe('pmrui',2.4,6.7,90);
 await j.titulo('15:40','O portão','Fim do plantão');
 await j.fala('pmrui','Soldado Rui. Trouxe o ex da moça da pizza. A vizinha ligou: ele estava no portão dela, com flores. Já tinha sido avisado da ordem do juiz.');
 await j.fala('jurandir','Flores. Sempre tem flores. O irmão dele está aí fora com dinheiro na mão, perguntando quanto é.');
 await j.q('p7q8',{ok:async()=>{await j.fala('eu','Diga a ele que guarde. Quem decide sobre fiança, nesse caso, é o juiz.');},x:async()=>{await j.fala('iracema','Não. Leia o parágrafo segundo do 24-A. Essa conta não se paga no balcão.');}});
 await j.explora('Antes de ir: Caíque está com os cartazes novos',[
  {id:'cai',npc:'caique',rot:'Caíque',faz:async()=>{await j.fala('caique','Estou trocando o cartaz antigo. Aqui diz que feminicídio é qualificadora do homicídio. Eu deixo ou rasgo?');
   await j.q('p7q10',{ok:async()=>{await j.narra('Ele rasga devagar, em quatro partes. Escreve o novo à mão, com letra de forma.');},x:async()=>{await j.fala('caique','Acho que não. Olha a data deste papel: é de antes da lei de 2024.');}});
   await j.fala('caique','Sabe o que eu não paro de pensar? Que eu ia desligar.');}},...j.livres()]);
 await j.narra('No fim da tarde, chega uma entrega na recepção. Uma pizza grande. No bilhete: “Desta vez é pizza mesmo. M.”');
 await j.narra('Jurandir come três fatias. Otávio, a dele com garfo e faca. Caíque guarda o bilhete no caderno.');
 j.fim('Marina voltou para casa com a mãe, com a chave trocada e uma ordem do juiz. O agressor vai se explicar a um juiz por ter descumprido a ordem.');
}]};
