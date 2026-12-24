/* Plantão 4: Quem levou? O celular de Lúcia não é este: o que Tiago comprou veio da carga do galpão (ligação com o Plantão 5). */
PLANTOES[4]={n:4,nome:'Quem levou?',questoes:['p4q1','p4q2','p4q3','p4q4','p4q5','p4q6','p4q7','p4q8','p4q9','p4q10'],mural:'p4m1',
resumo:'Balcão lotado: furto, roubo, extorsão, golpe e receptação. E uma foto que estraga uma memória.',aviso:'cita ameaças e golpes. Nenhuma violência é mostrada.',
mudou:m=>[m.foto==='ok'?'O reconhecimento por uma foto só não entrou como prova. O caso de Davi busca outro caminho.':'Um homem quase foi acusado por causa de uma foto. A investigação teve de voltar atrás.',{contou:'Davi sabe que a foto não vale como prova.',espera:'Davi ainda espera saber se a foto serviu.',otavio:'Davi soube pela explicação de Otávio que a foto não vale.'}[m.davi]||'',m.alzira==='ok'?'O golpe contra dona Alzira está sendo investigado, com ou sem assinatura.':''].filter(Boolean),
fontes:[
{caso:'“Foi esse, né?”',rot:'real',txt:'STJ, Tema 1.258, 3ª Seção, julgado em 11/6/2025. As regras do art. 226 do CPP são obrigatórias, e o reconhecimento malfeito não se conserta repetindo. Davi e o assalto são inventados.',link:'https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2025/04082025-Em-repetitivo--Terceira-Secao-fixa-teses-sobre-o-reconhecimento-de-pessoas.aspx'},
{caso:'O falso filho e a conta invadida',rot:'real',txt:'STJ, CC 181.538, 3ª Seção, julgado em 25/8/2021. Quem entrega o dinheiro enganado sofre estelionato. Quem perde sem entregar sofre furto mediante fraude eletrônica. Dona Alzira e Moacir são inventados.',link:'https://processo.stj.jus.br/SCON/GetInteiroTeorDoAcordao?num_registro=202102439278&dt_publicacao=01/09/2021'},
{caso:'A bolsa de Lúcia',rot:'real',txt:'STJ, Súmula 582. O roubo se completa quando a coisa muda de mãos, com violência ou ameaça, mesmo por pouco tempo. Lúcia é inventada.',link:'https://processo.stj.jus.br/SCON/sumstj/toc.jsp?livre=%27582%27.num.&O=JT'},
{caso:'Barato demais',rot:'comum',txt:'Alguém compra na calçada um celular novo, sem nota, por um preço impossível.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','manha','09:00');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('beto',2.5,8.1,90);j.poe('lucia',1.3,10,0,{senta:1});j.poe('davi',1.3,5.7,0,{senta:1});j.poe('moacir',1.8,11.2,60);j.poe('alzira',2.9,10,0);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão 4','Quem levou?','Sexta-feira de chuva. Cinco pessoas, um balcão.');
 await j.narra('A fila faz uma curva em volta do vaso de planta. Todo mundo perdeu alguma coisa. Ninguém perdeu do mesmo jeito.');
 await j.fala('caique','Vou chamar todos de “vítima de roubo”. Assim anda mais rápido.');
 await j.fala('otavio','Se você fizer isso, eu ando mais rápido. Atrás de você.');
 await j.fala('beto','Bom dia. Eu conserto bicicleta. E levaram a minha, do quintal, às duas da manhã. O portão nem tem tranca.');
 await j.q('p4q1',{ok:async()=>{await j.fala('beto','De madrugada pesa mais, então. Faz sentido. A gente dorme confiando.');},x:async()=>{await j.fala('otavio','Essa pena é de um livro que eu já usei de calço na mesa.');await j.narra('A mesa dele, de fato, não balança.');}});
 await j.fala('beto','E tem mais. Hoje cedo chegou esta mensagem: “Pague 500 reais ou sua oficina amanhece quebrada”. Eu paguei. Tenho duas crianças.');
 j.pista('Mensagem para Beto','Ameaça com preço. Ele fez a transferência com medo.');
 await j.q('p4q4',{ok:async()=>{await j.fala('beto','Eu estava com vergonha de ter pago.');await j.fala('eu','Você foi obrigado. É isso que a lei diz com esse nome comprido.');},x:async()=>{await j.fala('beto','Mas não foi bem assim. Ninguém me enganou nem tomou nada da minha mão. Eu paguei porque tive medo.');}});
 j.decide(j.certa('p4q1','p4q4')?'Separei os dois crimes contra Beto: o furto da madrugada e a extorsão.':'Misturei os crimes contra Beto e tive de refazer o registro.');
 j.anda('beto',-1.2,8);
},
async j=>{
 await j.lugar('delegacia','manha','09:50');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('lucia',2.5,8.1,90);j.poe('pmdan',2.4,6.7,70);j.poe('davi',1.3,5.7,0,{senta:1});j.poe('moacir',1.3,10,0,{senta:1});j.poe('alzira',2.2,10,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('wagner',7.6,6.2,-90);j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('09:50','A bolsa voltou','Balcão');
 await j.fala('lucia','Sou professora. Um homem me ameaçou, tomou minha bolsa e correu. A cabo Dandara, da Polícia Militar, o segurou na esquina. Está tudo aqui, até o batom.');
 await j.fala('pmdan','Eu estava na ronda. O homem já está com a delegada, e eu assino como condutora.');
 await j.fala('lucia','Já me disseram que, como a bolsa voltou, não chegou a ser roubo. Foi “quase”. Para mim não pareceu quase.');
 await j.q('p4q2',{ok:async()=>{await j.fala('lucia','Obrigada. Eu precisava que alguém dissesse que não foi quase.');},x:async()=>{await j.fala('lucia','Quase, então.');await j.narra('Ela fecha o zíper da bolsa duas vezes.');}});
 j.anda('lucia',-1.2,8);j.anda('pmdan',11,6.4);
 await j.explora('Otávio tem uma ficha difícil',[{id:'ota',npc:'otavio',rot:'Otávio',faz:async()=>{
  await j.fala('otavio','Mercado da esquina. O homem pôs café na mochila, quietinho. Na saída, empurrou o segurança e quis fugir. Ninguém se feriu.');
  await j.fala('otavio','O Caíque escreveu “furto com falta de educação”. Me ajude.');
  await j.q('p4q3',{ok:async()=>{await j.fala('otavio','Isso. O empurrão serviu para ficar com o café. Mudou tudo.');},x:async()=>{await j.fala('otavio','Olhe a hora do empurrão e para que ele serviu. A resposta mora ali.');}});}},
  {id:'jan',em:[2.2,12.3],alt:1.4,rot:'Janela',livre:1,faz:async()=>{await j.narra('Lá fora, Lúcia atravessa a rua com a bolsa presa debaixo do braço. Na esquina, solta um pouco.');j.ef({conf:1});}},
  ...j.livres()]);
 j.decide(j.certa('p4q2')?'Disse a Lúcia que foi roubo completo, mesmo com a bolsa de volta.':'Diminuí o que aconteceu com Lúcia.');
},
async j=>{
 await j.lugar('delegacia','manha','10:40');
 j.poe('eu',10.4,6.6,-40);j.poe('davi',9,8.7,0,{senta:1});j.poe('wagner',8,7,140);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',12.4,10.2,180);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('10:40','“Foi esse, né?”','Caso principal');
 await j.fala('davi','Eu faço entrega. Ontem à noite um homem me ameaçou e levou meu celular. É com ele que eu trabalho. Sem ele, hoje eu não como.');
 await j.fala('davi','Estava escuro. Eu vi o rosto um segundo. Dois, no máximo.');
 j.pista('O que Davi viu','Noite, rosto visto por um ou dois segundos.');
 await j.narra('Você vai buscar um copo de água. Quando volta, Wagner está inclinado sobre a mesa, com o celular na mão. Na tela, uma única foto.');
 await j.fala('wagner','Olha com calma. Foi esse, né?');
 await j.narra('Davi olha para a foto. Olha para Wagner. Olha para o crachá de Wagner.');
 await j.fala('davi','Acho que… é. É, sim. Foi ele.');
 await j.fala('wagner','Pronto. Reconheceu. Pode pedir a prisão.');
 await j.q('p4q10',{ok:async()=>{await j.fala('eu','Não. Isso não foi um reconhecimento. Foi uma sugestão. Vamos atrás de outra prova.');await j.narra('Você anota tudo: a foto, a pergunta, a hora e quem perguntou.');j.pista('A foto única','Wagner mostrou uma só foto e perguntou “foi esse, né?”. O ato não vale.');},
  x:async()=>{await j.narra('O nome do homem da foto vai para um papel. Uma hora depois, descobrem que ele estava internado na noite do assalto. Alguém já tinha batido na porta da mãe dele.');await j.fala('iracema','Um segundo de escuro e uma foto só. Foi com isso que quase estragamos uma vida.');}},{ok:{leg:8,prova:4,conf:4},x:{leg:-12,prova:-12,conf:-8},marca:'foto'});
 await j.explora('Fale com Otávio',[{id:'ota',npc:'otavio',rot:'Otávio',faz:async()=>{
  await j.fala('otavio','Vi um homem inocente apontado com toda a certeza do mundo. A moça não mentiu. A memória dela é que tinha sido trocada, sem ela notar.');
  await j.fala('otavio','Se um dia for para fazer, faça direito. Por onde começa?');
  await j.q('p4q9',{ok:async()=>{await j.fala('otavio','A pessoa fala primeiro. Só depois vê. Escreva isso na sua porta.');},x:async()=>{await j.fala('otavio','Se você mostra alguma coisa antes, já respondeu por ela.');}});}},...j.livres()]);
 await j.fala('eu','Davi, vamos por outro lado. Onde foi, que horas eram, e qual é o número do aparelho?');
 await j.fala('davi','O número eu tenho na nota. E tem a câmera da farmácia, bem em frente.');
 j.pista('Outro caminho','Câmera da farmácia e número do aparelho de Davi, na nota fiscal.');j.ef({prova:5});
 await j.humana('davi','Davi dobra e desdobra a nota fiscal. “Então, com a foto, já dá para pegar ele?”','O que você diz sobre a foto?',[
  {t:'Conto agora: a foto não vale, e a culpa não foi dele.',ef:{conf:4},m:'contou',d:'Contei a Davi que a foto não vale e que a culpa não foi dele.',faz:async()=>{await j.fala('davi','Eu só queria ajudar. Ele parecia ter tanta certeza.');await j.fala('eu','Eu sei. Quem tinha de perguntar direito era a gente.');}},
  {t:'Espero ter outra prova na mão para contar.',ef:{conf:-1,prova:1},m:'espera',d:'Deixei para contar a Davi sobre a foto quando houver outra prova.',faz:async()=>{await j.fala('davi','Então está quase, né?');await j.narra('Você diz que vai ligar. Ele acredita. Isso pesa um pouco.');}},
  {t:'Peço que Otávio explique comigo do lado.',ef:{conf:3},m:'otavio',d:'Otávio e eu explicamos a Davi por que a foto não vale.',faz:async()=>{await j.fala('otavio','Rapaz, memória é igual massa de bolo. Se alguém mete o dedo, fica a marca do dedo.');await j.fala('davi','Entendi. O dedo não foi meu.');}}
 ],'davi');
 j.decide(j.m('foto')==='ok'?'Não aceitei o reconhecimento feito com uma foto só.':'Aceitei uma foto só como prova, e um inocente quase pagou por isso.');
},
async j=>{
 await j.lugar('delegacia','tarde','13:30');
 j.poe('eu',4.55,13,-90,{senta:1});j.poe('alzira',1.05,13,90,{senta:1});j.poe('moacir',2.8,11.9,20);j.poe('caique',6.85,12.7,-90,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('13:30','O falso filho','Primeira ocorrência');
 await j.fala('alzira','A foto era do meu menino. Ele escrevia: “Mãe, troquei de número, preciso pagar uma conta hoje”. Eu paguei. Três vezes.');
 await j.fala('moacir','Comigo foi pior, dona Alzira. Eu não paguei ninguém. Dormi com dinheiro na conta e acordei sem. Alguém entrou lá pelo computador.');
 await j.fala('caique','Dois golpes, então. Dá para fazer um registro só?');
 await j.q('p4q5',{ok:async()=>{await j.fala('moacir','Então o meu é furto. Bem que eu senti como quem é furtado.');},x:async()=>{await j.fala('otavio','Volta uma casa. Quem entregou o dinheiro, e quem nem ficou sabendo?');}});
 await j.fala('caique','E a pena é a mesma de um golpe na rua? Ela perdeu tudo o que tinha guardado.');
 await j.q('p4q6',{ok:async()=>{await j.narra('Caíque anota os números e desenha um celular do lado.');},x:async()=>{await j.fala('otavio','Tela e idade. São as duas coisas que mudam essa conta.');}});
 await j.fala('alzira','Eu não quero assinar nada. Se meus filhos souberem, vão dizer que eu não posso mais morar sozinha.');
 await j.q('p4q7',{ok:async()=>{await j.fala('eu','A senhora não precisa assinar para a gente investigar. E contar aos seus filhos é uma escolha sua.');await j.fala('alzira','Então vocês vão atrás mesmo eu tendo sido boba?');await j.fala('moacir','Boba, não. Mãe.');},x:async()=>{await j.narra('Dona Alzira levanta e pede desculpas pelo incômodo. Iracema a alcança na porta e a traz de volta.');await j.fala('iracema','A lei mudou em abril. A investigação não espera assinatura. Sente aqui comigo.');}});
 j.poeM('alzira',j.certa('p4q5','p4q6','p4q7')?'ok':'x');
 await j.humana('alzira','Ela segura a bolsa no colo com as duas mãos. “Meu filho de verdade liga hoje, às seis.”','O que você faz?',[
  {t:'Pergunto se ela quer ensaiar o que dizer a ele.',ef:{conf:4},m:'ensaio',d:'Ensaiei com dona Alzira o que ela diria ao filho.',faz:async()=>{await j.fala('alzira','“Meu filho, me enganaram usando a sua foto.” Fica bom assim?');await j.fala('eu','Fica ótimo.');}},
  {t:'Digo que ela não deve essa conversa a ninguém.',ef:{conf:3},m:'livre',d:'Disse a dona Alzira que ela não deve explicações.',faz:async()=>{await j.fala('alzira','Ouvir isso já me endireitou as costas.');}},
  {t:'Ensino a combinar uma palavra secreta com a família.',ef:{conf:3,prova:1},m:'palavra',d:'Ensinei dona Alzira a combinar uma palavra secreta com a família.',faz:async()=>{await j.fala('alzira','Uma palavra que só a gente sabe. Vai ser “goiabada”. Ai, já contei.');}}
 ],'alziraFala');
 j.decide(j.m('alzira')==='ok'?'Separei o golpe contra dona Alzira do furto contra Moacir, e a investigação segue sem depender de assinatura.':'Confundi os casos de dona Alzira e Moacir antes de acertar.');
},
async j=>{
 await j.lugar('delegacia','tarde','17:20');
 j.poe('eu',21,3.35,180,{senta:1});j.poe('tiago',21,1.1,0,{senta:1});j.poe('otavio',19.75,2.2,90,{senta:1});j.poe('iracema',18.8,4.6,60);j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('17:20','Barato demais','Segunda ocorrência');
 await j.fala('tiago','Eu mesmo vim. Comprei este celular ontem, na feira. Quando liguei, apareceu um aviso: “Aparelho bloqueado por roubo”.');
 await j.fala('tiago','Era um décimo do preço. Sem caixa, sem nota. O homem disse que era promoção de mudança. Eu quis acreditar.');
 await j.narra('Ele empurra o aparelho até o meio da mesa e tira a mão depressa.');
 await j.q('p4q8',{ok:async()=>{await j.fala('tiago','Quer dizer que querer acreditar também conta.');await j.fala('otavio','Conta. Mas você veio, e isso também vai estar escrito.');},x:async()=>{await j.fala('otavio','Vou escrever o que ele disse, não o que a gente acha. E ele disse que não sabia, mas estranhou.');}});
 await j.explora('Confira o aparelho',[
  {id:'num',em:[20,3.6],alt:1.1,rot:'Número do celular',faz:async()=>{await j.narra('O número do aparelho está numa lista que você conhece. É da carga roubada na estrada. A do galpão da rua do Farol.');j.pista('Celular da carga','O aparelho de Tiago veio da carga ligada ao galpão.');j.ef({prova:6});}},
  {id:'tia',npc:'tiago',rot:'Tiago',faz:async()=>{await j.fala('tiago','O nome dele? Não sei. Camisa azul, última banca. Ele abre aos sábados. E disse que tinha mais dez.');j.pista('O vendedor da feira','Camisa azul, última banca, aos sábados. Disse que tinha mais dez.');j.ef({prova:3});}}]);
 j.decide(j.certa('p4q8')?'Registrei a compra de Tiago como receptação culposa, com a verdade inteira dele.':'Errei o crime de Tiago e corrigi o registro com Otávio.');
},
async j=>{
 await j.lugar('delegacia','noite','21:00');
 j.poe('eu',10.4,2.4,-120);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',7.6,2.4,60);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('wagner',12.6,6.4,-60);
 await j.titulo('21:00','Cartório','O balcão esvaziou');
 await j.fala('caique','Contei. Furto, roubo, extorsão, golpe, furto pela internet, roubo com empurrão e um celular barato. Tudo hoje.');
 await j.fala('otavio','E nenhum deles era “vítima de roubo”, estagiário.');
 await j.fala('caique','A Lúcia era.');
 await j.narra('Otávio procura uma resposta. Não acha. Oferece a Caíque a caneta boa.');
 await j.narra('Wagner lê a ficha de Tiago por cima do seu ombro. Quando você se vira, ele já está falando do tempo.');
 await j.fala('wagner','Celular da carga, na feira? Deixa esse comigo. Amanhã eu chego com uma ideia.');
 j.pista('Wagner e a feira','Ele leu a ficha de Tiago e quis assumir o caso.');
 j.fim('Um celular da carga roubada apareceu na feira. O vendedor abre a banca amanhã.');
}]};
