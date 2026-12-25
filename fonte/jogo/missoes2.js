/* Missões 9 a 16 (três questões cada, formato Cebraspe) e escolhas de conduta das 16 missões. Pessoas e fatos inventados. */
MISSOES.push(
{id:'m9',lugar:'loja',de:'kleber',em:[7.4,1.6,0],nome:'O combinado era outro',tema:'Quem responde pelo quê',questoes:['m9q1','m9q2','m9q3'],
pede:'Eu fiquei só na calçada, olhando a rua. A loja era para estar vazia. Não estava. Preciso contar isso direito.',
depois:'Contei tudo com a defensora do lado. Pela primeira vez, a história saiu inteira.',
fim:m=>m.a==='ok'?'Kléber respondeu pelo que quis fazer. O vigia voltou a trabalhar de dia, por escolha dele.':'O papel saiu com o crime do outro no nome de Kléber. A defensora percebeu, e Otávio refez a página.',
cena:async j=>{await j.lugar('loja','manha','08:10');j.poe('eu',5.5,7.2,180);j.poe('kleber',7.4,1.6,0);j.poe('livia',6.8,6.9,180);j.poe('amaro',3.4,6.4,120);
 await j.fala('kleber','A gente combinou de levar as caixas e sair. Eu fiquei na calçada. Era só isso, ninguém falou em faca.');await j.fala('livia','Ele quer falar, e eu estou aqui para acompanhar. Pode perguntar.');
 await j.explora('Ouça o vigia e olhe a vitrine',[{id:'v',npc:'amaro',rot:'Amaro',faz:async()=>{await j.fala('amaro','Eu troquei de turno na última hora. Ninguém sabia que eu estava lá dentro. O rapaz da faca levou um susto maior que o meu.');j.pista('A troca de turno','Amaro entrou no lugar de outro, na última hora. Ninguém tinha como saber.');}},
  {id:'c',em:[4.6,.6],alt:1.5,rot:'Vitrine',faz:async()=>{await j.narra('Da calçada, a prateleira tapa todo o fundo da loja. Quem ficasse ali não veria o vigia.');j.pista('A vista da calçada','De fora, não dá para ver o fundo da loja.');}}]);
 await j.q('m9q1',{ok:async()=>{await j.fala('kleber','Eu errei. Mas errei isso, não aquilo.');},x:async()=>{await j.fala('livia','Vamos com calma. O que ele quis e o que ele podia prever?');}},{marca:'a'});
 await j.fala('amaro','E o primo dele, que só emprestou a sacola? Ele sabia de tudo, mas quase não fez nada.');
 await j.q('m9q2',{ok:async()=>{await j.fala('livia','Pouca ajuda, pena menor. Mas ainda é ajuda.');},x:async()=>{await j.fala('livia','Confira a fração no Código. É uma das que mais confundem.');}});
 await j.conduta('m9');await j.q('m9q3');}},

{id:'m10',lugar:'praca',de:'zeca',em:[1.2,3,-130],nome:'O dominó que voltou',tema:'Devoluções e enganos',questoes:['m10q1','m10q2','m10q3'],
pede:'Meu jogo de dominó sumiu ontem e apareceu hoje no banco, com um bilhete. Eu não sei se fico bravo.',
depois:'O menino joga com a gente às quintas. Perde sempre. É a parte dele do acordo.',
fim:m=>m.a==='ok'?'A devolução entrou no registro com dia e hora. Isso vai contar a favor de Igor.':'A devolução quase ficou fora do papel. Foi Zeca quem voltou para pedir que escrevessem.',
cena:async j=>{await j.lugar('praca','tarde','15:40');j.poe('eu',2.4,3.6,-150);j.poe('zeca',1.2,3,-130);j.poe('igor',-3.6,-1.45,0,{senta:1});j.poe('nestor',5.2,2.6,-120);
 await j.fala('zeca','O bilhete diz “desculpa”. Só isso. A letra é de quem escreveu três vezes antes.');
 await j.explora('Ouça Igor e conte as peças',[{id:'i',npc:'igor',rot:'Igor',faz:async()=>{await j.fala('igor','Peguei para impressionar uns colegas. Cheguei em casa e não consegui dormir. Trouxe hoje cedo, ninguém mandou.');j.pista('O que Igor disse','Pegou o jogo ontem. Devolveu hoje, por vontade própria.');}},
  {id:'d',em:[-3,-.9],alt:.7,rot:'Caixa de dominó',faz:async()=>{await j.narra('Vinte e oito peças. Nenhuma falta. A carroça de seis foi até limpa.');j.pista('O dominó','Voltou inteiro, com as 28 peças.');}}]);
 await j.q('m10q1',{ok:async()=>{await j.fala('igor','Então ainda é crime. Mas devolver conta. Está bem.');},x:async()=>{await j.fala('zeca','Mas ele já tinha levado para casa. Isso não muda o nome da coisa?');}},{marca:'a'});
 await j.fala('nestor','Já que é dia de confissão: este guarda-chuva não é meu. O meu tem um rasgo. Só vi agora.');
 await j.q('m10q2',{ok:async()=>{await j.fala('nestor','Ainda bem. Eu já estava preparando a minha defesa.');},x:async()=>{await j.fala('nestor','Eu, na minha idade, preso por causa de um guarda-chuva?');}});
 await j.conduta('m10');await j.q('m10q3');}},

{id:'m11',lugar:'feira',de:'joana',em:[-2.2,1.2,30],nome:'Cem reais dobrados',tema:'Dinheiro na feira',questoes:['m11q1','m11q2','m11q3'],
pede:'Tem um fiscal novo na feira. Um rapaz ofereceu dinheiro para ele. E outro, o Tales, me pediu dinheiro. Estou perdida.',
depois:'Agora o fiscal usa crachá e anda com bloco. E eu peço recibo até de bom-dia.',
fim:m=>m.a==='ok'?'Os cem reais dobrados foram para um envelope. O fiscal recebeu um elogio e ficou sem jeito.':'O registro chamou a oferta de tentativa. A correção veio antes do fim do dia.',
cena:async j=>{await j.lugar('feira','manha','09:20');j.poe('eu',-3.4,2.8,-160);j.poe('joana',-2.2,1.2,30);j.poe('tales',-6.4,3,120);j.poe('ramon',2.6,1.9,180);j.poe('gilson',4.4,3,-160);
 await j.fala('joana','Primeiro o Ramon, com a nota dobrada na mão. O fiscal disse não e multou. Todo mundo viu.');
 await j.explora('Ouça Ramon e Tales',[{id:'r',npc:'ramon',rot:'Ramon',faz:async()=>{await j.fala('ramon','Eu só ofereci. Ele nem pegou. Se ele não pegou, não aconteceu nada, certo?');j.pista('Ramon','Ofereceu cem reais ao fiscal, que recusou.');}},
  {id:'t',npc:'tales',rot:'Tales',faz:async()=>{await j.fala('tales','Eu ajudo na fiscalização por dois meses, de graça. Nem salário eu tenho. Pedi à Joana, mas funcionário eu não sou.');j.pista('Tales','Dois meses na fiscalização, sem salário. Exigiu dinheiro de Joana para não multar.');}}]);
 await j.q('m11q1',{ok:async()=>{await j.fala('ramon','Quer dizer que o crime foi abrir a mão?');},x:async()=>{await j.fala('gilson','Mas ele ofereceu na frente de todo mundo. Falta o quê?');}},{marca:'a'});
 await j.q('m11q2',{ok:async()=>{await j.fala('tales','Ninguém me avisou que dava tanto trabalho não ganhar nada.');},x:async()=>{await j.fala('joana','Quando ele me cobrou, falou em nome da prefeitura.');}});
 await j.conduta('m11');await j.q('m11q3');}},

{id:'m12',lugar:'delegacia',de:'samira',em:[6.9,8,-90],nome:'A pasta amarela',tema:'O que a defesa pode ver',questoes:['m12q1','m12q2','m12q3'],
pede:'Meu cliente está sendo investigado, e eu ainda não vi uma folha sequer. Pode me ajudar a resolver isso sem briga?',
depois:'Li tudo o que podia ler. O que não podia, ninguém escondeu: só me explicaram.',
fim:m=>m.a==='ok'?'Samira leu os depoimentos na sala da frente. A diligência de amanhã continuou em segredo.':'Samira esperou duas horas por uma resposta que cabia em uma linha. Iracema pediu desculpas em nome da casa.',
cena:async j=>{await j.lugar('delegacia','manha','09:30');j.poe('eu',5.4,7.4,60);j.poe('samira',6.9,8,-90);j.poe('wagner',5.2,9.4,120);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('caique',11,7.4,-90);
 await j.fala('wagner','Inquérito é sigiloso. Advogado espera a denúncia, como todo mundo.');
 await j.explora('Descubra o que já está na pasta',[{id:'o',npc:'otavio',rot:'Otávio',faz:async()=>{await j.fala('otavio','Na pasta amarela estão três depoimentos, assinados e numerados. A busca de amanhã está em folha separada, ainda sem resultado.');j.pista('A pasta','Três depoimentos já juntados.');}},
  {id:'c',npc:'caique',rot:'Caíque',faz:async()=>{await j.fala('caique','O cliente dela pediu para ouvirem um vizinho. O pedido está na mesa desde ontem.');j.pista('O pedido','O investigado quer que ouçam um vizinho.');}}]);
 await j.q('m12q1',{ok:async()=>{await j.fala('samira','É só isso que eu queria. O resto eu espero.');},x:async()=>{await j.fala('iracema','{nome}, o Supremo já resolveu essa. Leia de novo, com calma.');}},{marca:'a'});
 await j.conduta('m12');
 await j.fala('caique','E o pedido do vizinho? A gente é obrigado a fazer?');
 await j.q('m12q2',{ok:async()=>{await j.fala('iracema','Eu vou ouvir o vizinho. Não porque sou obrigada. Porque faz sentido.');},x:async()=>{await j.fala('iracema','Pedir, ele pode. Quem decide se faz?');}});
 await j.fala('wagner','Se não der em nada, a senhora manda arquivar e pronto.');await j.q('m12q3');}},

{id:'m13',lugar:'farol',de:'iara',em:[2.2,3,80],nome:'A furadeira de Sílvio',tema:'Uma dívida e uma furadeira',questoes:['m13q1','m13q2','m13q3'],
pede:'Ele me deve há oito meses. Eu tenho o papel assinado. Então eu peguei a furadeira dele. Agora ele chamou vocês.',
depois:'Fui ao Juizado. Ele vai pagar em três vezes. A furadeira voltou, e eu nem gostava dela.',
fim:m=>m.a==='ok'?'A furadeira voltou para Sílvio, e a dívida foi para o lugar certo: o Juizado.':'O registro falou em furto, e Iara passou uma semana assustada até a correção.',
cena:async j=>{await j.lugar('farol','manha','08:00');j.poe('eu',5.6,3.2,-160);j.poe('iara',2.2,3,80);j.poe('silvio',7.6,2.6,-110);j.poe('ivone',9.4,.75,0,{senta:1});
 await j.fala('silvio','Eu devo, é verdade. Mas ela entrou na calçada e levou minha furadeira. Isso pode?');
 await j.explora('Fale com a vizinha e leia o papel',[{id:'i',npc:'ivone',rot:'Ivone',faz:async()=>{await j.fala('ivone','Não houve grito nem empurrão. Ela pegou, disse “quando pagar, eu devolvo” e foi embora.');j.pista('Ivone viu','Sem violência. Iara avisou que devolveria quando recebesse.');}},
  {id:'p',em:[-4.6,1],alt:.9,rot:'Papel da dívida',faz:async()=>{await j.narra('Um recibo assinado por Sílvio, de oito meses atrás. O valor é maior que o da furadeira. A dívida existe.');j.pista('O recibo','A dívida é verdadeira e está assinada.');}}]);
 await j.q('m13q1',{ok:async()=>{await j.fala('iara','Então eu tinha razão e errei ao mesmo tempo. Que coisa.');},x:async()=>{await j.fala('iara','Eu não queria ficar com a furadeira. Eu queria o meu dinheiro.');}},{marca:'a'});
 await j.fala('silvio','E agora? Vocês levam isso ao juiz ou sou eu?');
 await j.q('m13q2',{ok:async()=>{await j.fala('silvio','Então depende de mim. Vou pensar. Eu também devo.');},x:async()=>{await j.fala('ivone','Eu disse que não houve violência. Isso não muda alguma coisa?');}});
 await j.conduta('m13');await j.q('m13q3');}},

{id:'m14',lugar:'rua',de:'alzira',em:[.6,2.4,60],nome:'Trinta velas na rua',tema:'Reunião e associação',questoes:['m14q1','m14q2','m14q3'],
pede:'Hoje a rua vai andar de vela na mão até a prefeitura acender os postes. Disseram que a gente precisa de licença. Precisa?',
depois:'Acenderam quatro postes. Faltam dois. Já guardei as velas para quinta-feira.',
fim:m=>m.a==='ok'?'Trinta pessoas andaram de vela na mão. Ninguém pediu licença. Todo mundo foi avisado.':'A caminhada atrasou uma hora por causa de uma licença que não existe. As velas queimaram pela metade.',
cena:async j=>{await j.lugar('rua','tarde','17:20');j.poe('eu',2.6,3.6,-60);j.poe('alzira',.6,2.4,60);j.poe('arnaldo',3.4,1.4,-60);j.poe('fig1',-2.4,1.8,80);j.poe('jurandir',4.8,3.9,-90);
 await j.fala('arnaldo','Eu trabalho com um vereador. Ele acha esta reunião muito inconveniente.');
 await j.explora('Leia o aviso e ouça Arnaldo',[{id:'j',npc:'jurandir',rot:'Jurandir',faz:async()=>{await j.fala('jurandir','Ela mandou aviso por escrito, com dia, hora e caminho. Não há outra reunião marcada aqui. E a coisa mais perigosa que vi foi uma vela.');j.pista('O aviso','Enviado antes, com dia, hora e caminho. Sem outra reunião no local.');}},
  {id:'a',npc:'arnaldo',rot:'Arnaldo',faz:async()=>{await j.fala('arnaldo','Se não der para proibir a caminhada, o vereador quer fechar a associação delas. De vez.');j.pista('Arnaldo','O vereador quer acabar com a associação.');}}]);
 await j.q('m14q1',{ok:async()=>{await j.fala('alzira','Avisar eu avisei. Pedir licença para ficar na minha rua, era só o que faltava.');},x:async()=>{await j.fala('jurandir','Espere aí. Avisar e pedir são a mesma coisa?');}},{marca:'a'});
 await j.conduta('m14');
 await j.q('m14q2',{ok:async()=>{await j.fala('arnaldo','O vereador vai achar isso muito inconveniente também.');},x:async()=>{await j.fala('alzira','A associação tem trinta anos. Não vai acabar com um telefonema.');}});await j.q('m14q3');}},

{id:'m15',lugar:'travessa',de:'neide',em:[-.4,2.4,60],nome:'Dona Neide está viva',tema:'Remédios da Constituição',questoes:['m15q1','m15q2','m15q3'],
pede:'No sistema do governo, eu morri em março. Fui lá reclamar, e a moça me deu os pêsames.',
depois:'Estou viva outra vez, com carimbo. Fiz um bolo de aniversário. Um ano.',
fim:m=>m.a==='ok'?'Dona Neide saiu com o nome da ação certa e o endereço da Defensoria. No sistema, ressuscitou em junho.':'Dona Neide andou dois dias com o nome da ação errada. A Defensoria acertou, com paciência.',
cena:async j=>{await j.lugar('travessa','tarde','16:10');j.poe('eu',1.8,3.6,-150);j.poe('neide',-.4,2.4,60);j.poe('livia',4.4,3.4,-100);j.poe('celeste',-3.4,2.4,60);
 await j.fala('neide','Eu disse: “Minha filha, eu estou aqui”. Ela disse que o sistema não aceitava.');
 await j.explora('Leia a resposta e fale com Lívia',[{id:'c',em:[1.8,1],alt:1.2,rot:'Resposta do órgão',faz:async()=>{await j.narra('“Pedido de correção negado.” Carimbo, data e assinatura. Embaixo, à mão, alguém escreveu: “sinto muito pela sua perda”.');j.pista('A recusa','O órgão negou a correção por escrito.');}},
  {id:'l',npc:'livia',rot:'Lívia',faz:async()=>{await j.fala('livia','Ela já pediu e já ouviu não. Agora existe uma ação feita só para isso.');j.pista('Lívia','O pedido comum já foi feito e negado.');}}]);
 await j.q('m15q1',{ok:async()=>{await j.fala('neide','Habeas data. Vou escrever na mão para não esquecer.');},x:async()=>{await j.fala('livia','Pense no que ela quer consertar. É a liberdade ou é um dado?');}},{marca:'a'});
 await j.conduta('m15');
 await j.fala('neide','E tem isto. Escrevi à mão, para o meu filho. Uma vizinha disse que não vale, porque não sou advogada.');
 await j.q('m15q2',{ok:async()=>{await j.fala('livia','Vale. E eu entro junto, se a senhora quiser.');},x:async()=>{await j.fala('livia','Para esse pedido, a porta é bem mais larga.');}});await j.q('m15q3');}},

{id:'m16',lugar:'forum',de:'dalva',em:[-.8,3.4,40],nome:'A cadeira da irmã',tema:'Testemunhas',questoes:['m16q1','m16q2','m16q3'],
pede:'Me chamaram para falar contra o meu irmão. Eu não quero mentir e não quero falar. Tenho essa terceira opção?',
depois:'Fiquei calada, e ninguém ficou bravo. Levei comida para o meu irmão no domingo.',
fim:m=>m.a==='ok'?'Dalva não precisou sentar naquela cadeira. O juiz tinha outras provas.':'Dalva quase depôs sem saber que podia recusar. Samira percebeu na porta da sala.',
cena:async j=>{await j.lugar('forum','manha','09:10');j.poe('eu',.4,4.6,180);j.poe('dalva',-.8,3.4,40);j.poe('otavio',-2.4,4.2,130);j.poe('marina',2.8,4.2,-140);j.poe('samira',4.6,2.4,-120);
 await j.fala('dalva','Se eu contar o que sei, perco meu irmão. Se eu mentir, perco o sono.');
 await j.explora('Descubra o que mais existe no processo',[{id:'o',npc:'otavio',rot:'Otávio',faz:async()=>{await j.fala('otavio','Há uma câmera, dois vizinhos e um recibo. O fato está bem provado sem ela.');j.pista('Outras provas','Câmera, dois vizinhos e um recibo.');}},
  {id:'m',npc:'marina',rot:'Marina',faz:async()=>{await j.fala('marina','Eu sou psicóloga. Também me chamaram. Mas o que eu sei, eu ouvi no consultório.');j.pista('Marina','Só sabe o que ouviu em atendimento.');}}]);
 await j.q('m16q1',{ok:async()=>{await j.fala('dalva','Então existe a terceira opção. Obrigada.');},x:async()=>{await j.fala('samira','Dalva, espere. Ninguém contou a você o que a lei diz sobre irmãos.');}},{marca:'a'});
 await j.q('m16q2',{ok:async()=>{await j.fala('marina','O segredo não é meu. É de quem me contou.');},x:async()=>{await j.fala('marina','E o que meu paciente me disse com a porta fechada?');}});
 await j.conduta('m16');await j.q('m16q3');}}
);
/* de: quem está na cena. it: item do art. 31 da Lei 6.425/1972. a49: inciso do art. 49. x: o que mais pode acontecer. */
window.CONDUTAS={
m1:{de:'zeca',ctx:'Zeca põe a carteira achada na sua mão. Tem documento e cem reais dentro.',per:'O que você faz com ela?',certo:'Contar o que há dentro na frente dele, registrar e dar um recibo.',
 ops:[{ok:1,t:'Conto o que há dentro na frente dele, registro e dou um recibo.',r:'Zeca guarda o recibo na caixa do dominó. O dono da carteira aparece no mesmo dia.'},{t:'Jogo na mochila e resolvo na semana que vem.',it:'XXXIII',r:'A mochila fica no banco da viatura. Na sexta, ninguém sabe onde está a carteira.'},{t:'Registro a carteira, mas fico com vinte reais para o almoço.',a49:'II',x:'Ficar com dinheiro que veio às mãos por causa do cargo é [[peculato]] (Código Penal, art. 312): reclusão de 2 a 12 anos e multa.',r:'O dono confere o dinheiro no balcão. Conta duas vezes. Faltam vinte.'}]},
m2:{de:'caique',ctx:'Caíque fotografa a vitrine quebrada com o celular dele. Wagner diz que uma foto na internet ajudaria a achar o ladrão.',per:'O que você faz?',certo:'Deixar a foto só no processo. Informação de investigação só sai com autorização.',
 ops:[{ok:1,t:'Peço que a foto fique só no processo e chamo Naira.',r:'Caíque apaga a foto do celular depois de entregá-la a Naira.'},{t:'Publico a foto e peço pistas aos seguidores.',it:'XXXII',r:'Em uma hora, são duzentos comentários. Um deles avisa quem vendia as linhas.'},{t:'Vejo Wagner guardar um caco no bolso e fico em silêncio.',it:'XX',r:'O caco aparece três dias depois, embrulhado em guardanapo. Alguém tinha visto.'}]},
m3:{de:'joana',ctx:'As duas notas suspeitas estão na sua mão. Joana está nervosa, e a fila da banca cresce.',per:'O que você faz?',certo:'Lacrar as notas em envelope, anotar quem entregou e tratar Joana com calma.',
 ops:[{ok:1,t:'Lacro as notas em um envelope e anoto quem entregou cada uma.',r:'Joana assina o envelope com letra redonda. Pela primeira vez no dia, respira.'},{t:'Levo as notas para casa, para comparar com as minhas.',it:'IX',r:'Naira pergunta pelas notas. A resposta certa não era “na minha cozinha”.'},{t:'Digo alto que só bobo cai numa nota dessas.',it:'XXXIX',r:'A fila inteira escuta. Joana olha para o coentro e não diz mais nada.'}]},
m4:{de:'valdo',ctx:'Valdo está detido na recepção. Pede água e pede que avisem a irmã.',per:'O que você faz?',certo:'Dar água e avisar a pessoa que ele indicou. A Constituição manda avisar a família do preso (art. 5º, LXII).',
 ops:[{ok:1,t:'Dou a água e ligo para a irmã dele.',r:'A irmã atende no primeiro toque. Valdo bebe a água de olhos fechados.'},{t:'Digo que água só depois que ele pedir desculpas pela mentira.',it:'XL',x:'Se houver a intenção de prejudicar ou por capricho, a Lei de Abuso de Autoridade também entra na história (Lei 13.869/2019, art. 1º, § 1º).',r:'Passam duas horas. É Caíque quem percebe e leva o copo.'},{t:'Vejo Wagner apertar demais o braço dele e finjo que não vi.',it:'XX',r:'A marca no braço aparece no exame. Perguntam quem estava na sala. Você estava.'}]},
m5:{de:'fig1',ctx:'Beto já está contido e calmo. Uma vizinha filma tudo da calçada, sem atrapalhar.',per:'O que você faz?',certo:'Pedir distância segura e deixar filmar. E não encostar em quem já está contido.',
 ops:[{ok:1,t:'Peço que ela fique a uma distância segura. Filmar, pode.',r:'O vídeo mostra uma equipe calma. Dandara guarda uma cópia.'},{t:'Tomo o celular dela e mando apagar.',it:'XLVI',x:'Exigir algo sem amparo na lei pode ser abuso de autoridade (Lei 13.869/2019, art. 33), se houver a intenção de prejudicar ou por capricho.',r:'Outro vizinho filmou você tomando o celular.'},{t:'Dou um empurrão em Beto, pelo que ele fez com Dandara.',a49:'V',x:'Conforme o caso, também pode haver crime de lesão corporal ou de abuso.',r:'Dandara segura o seu braço, com o braço que ainda dói. “Assim não, {nome}.”'}]},
m6:{de:'naira',ctx:'O dono do cachorro oferece quinhentos reais para o registro “sair mais leve”.',per:'O que você faz?',certo:'Recusar na hora e registrar a oferta. Oferecer dinheiro a policial é [[corrupção ativa]].',
 ops:[{ok:1,t:'Recuso e registro a oferta no papel.',r:'Naira assina como testemunha. O dono do cachorro descobre que piorou a própria situação.'},{t:'Recuso, mas não conto a ninguém.',it:'XX',r:'Ele tenta de novo, com outra equipe. Só então se descobre que você já sabia.'},{t:'Aceito. É só um papel, e o cachorro já está bem.',a49:'II',x:'Receber vantagem em razão da função é [[corrupção passiva]] (Código Penal, art. 317): reclusão de 2 a 12 anos e multa.',r:'Na saída, ele comenta com o advogado quanto custou. O advogado de outro caso escuta.'}]},
m7:{de:'otavio',ctx:'Seu telefone toca. É o amigo de Bira: “O que ele foi dizer ao juiz? Só entre nós”.',per:'O que você responde?',certo:'Dizer que não pode falar sobre isso e avisar a equipe da ligação.',
 ops:[{ok:1,t:'“Não posso falar sobre isso.” E aviso Otávio da ligação.',r:'Otávio anota a hora e o número. Bira sobe a escada sem saber de nada, e é melhor assim.'},{t:'“Bira? Nem passou por aqui hoje.”',it:'XIX',r:'O amigo está do outro lado da rua. Ele viu Bira com você.'},{t:'Conto. Ele é amigo, vai saber de qualquer jeito.',a49:'VII',x:'Revelar segredo do cargo também é crime: violação de sigilo funcional (Código Penal, art. 325).',r:'Bira encontra três pessoas esperando por ele na porta de casa. Ninguém o machucou. Ele não voltou ao fórum.'}]},
m8:{de:'moacir',ctx:'O cartaz continua no portão. Moacir quer que aquilo suma dali.',per:'O que você faz?',certo:'Fotografar, retirar com cuidado e guardar em envelope. O cartaz é prova.',
 ops:[{ok:1,t:'Fotografo, retiro com cuidado e guardo em um envelope.',r:'O portão fica limpo, e a prova fica inteira.'},{t:'Rasgo o cartaz, por pena dele.',it:'XXXIII',r:'Moacir agradece. Na semana seguinte, falta a única prova.'},{t:'Prego à noite um cartaz contra o vizinho, sem assinar.',it:'XVI',r:'A letra é sua. Tereza reconhece na hora: “Isso é letra de relatório”.'}]},
m9:{de:'livia',ctx:'Falta achar o colega que entrou com a faca. Kléber disse onde ele mora. Não há mandado nem flagrante.',per:'O que você faz?',certo:'Levar a informação a Iracema para ela pedir o mandado ao juiz.',
 ops:[{ok:1,t:'Levo o endereço a Iracema, para ela pedir o mandado.',r:'O juiz assina no mesmo dia. O colega abre a porta sem discutir.'},{t:'Entro na casa agora, antes que ele fuja.',it:'XLVII',x:'Entrar em casa alheia sem ordem e fora dos casos da lei pode ser crime de abuso de autoridade (Lei 13.869/2019, art. 22): detenção de 1 a 4 anos e multa. E a prova achada ali se perde.',r:'A mãe dele estava sozinha na cozinha e deixou cair um prato. O que você achou lá dentro não serve para nada.'},{t:'Digo a Kléber que ele sai livre se der mais nomes, mesmo sem poder prometer.',it:'XIX',r:'Kléber fala. Depois descobre que a promessa não existia. A defensora escreve cada palavra.'}]},
m10:{de:'zeca',ctx:'Igor devolveu o dominó hoje. Zeca pede: “Escreva que foi ontem mesmo, para ajudar o menino”.',per:'O que você faz?',certo:'Escrever o que aconteceu, com a data certa. Ela já ajuda Igor.',
 ops:[{ok:1,t:'Escrevo a data de hoje e explico que ela já ajuda Igor.',r:'Zeca lê o papel com o dedo. “Está certo. A verdade serve.”'},{t:'Escrevo que foi ontem. Ninguém se machuca com isso.',it:'XIX',x:'Pôr informação falsa em documento público também pode ser crime (Código Penal, art. 299).',r:'O bilhete de Igor tem data. O seu papel tem outra.'},{t:'Rio de Seu Nestor e do guarda-chuva na frente de todos.',it:'XXXIX',r:'Seu Nestor fecha o guarda-chuva dos outros e vai embora na chuva.'}]},
m11:{de:'gilson',ctx:'Gilson separa duas sacolas de fruta: “Polícia aqui não paga”.',per:'O que você faz?',certo:'Agradecer e pagar. O cargo não serve para ganhar vantagem.',
 ops:[{ok:1,t:'Agradeço, escolho três bananas e pago.',r:'Gilson dá o troco certo. “Você é {o primeiro|a primeira|e primeire} que paga.”'},{t:'Levo as duas sacolas. É costume da feira.',it:'VII',x:'Usar o cargo para ter vantagem indevida também aparece na Lei de Abuso de Autoridade (Lei 13.869/2019, art. 33, parágrafo único).',r:'No fim do dia, Gilson fecha o caixa e anota: “duas sacolas, polícia”. É a quinta linha igual.'},{t:'Pago a minha, vejo um colega levar sem pagar e não comento.',it:'XX',r:'Joana viu você ver. Amanhã, ela não vai contar mais nada à polícia.'}]},
m12:{de:'samira',ctx:'Samira está no balcão, com a procuração na mão. A pasta amarela está na sua mesa, com a folha da busca de amanhã por cima.',per:'O que você faz?',certo:'Separar a folha da busca e mostrar o que já está documentado.',
 ops:[{ok:1,t:'Separo a folha da busca e entrego os depoimentos já juntados.',r:'Samira lê tudo em vinte minutos e devolve a pasta alinhada.'},{t:'Digo que a pasta sumiu, para ela desistir.',it:'XIX',x:'Negar à defesa o acesso aos autos pode ser abuso de autoridade (Lei 13.869/2019, art. 32).',r:'A pasta amarela está atrás de você. Samira olha para ela, depois para você.'},{t:'Entrego a pasta inteira, com a busca de amanhã.',it:'XXXII',r:'Na manhã seguinte, a casa da busca está vazia, varrida e cheirosa.'}]},
m13:{de:'iara',ctx:'Iara entrega a furadeira. Sílvio só pode buscá-la à tarde.',per:'O que você faz?',certo:'Registrar, guardar com etiqueta e explicar que a dívida se cobra no Juizado.',
 ops:[{ok:1,t:'Registro, guardo com etiqueta e explico o caminho do Juizado.',r:'Iara copia o endereço do Juizado no verso do recibo.'},{t:'Deixo a furadeira na calçada. Ele passa e pega.',it:'XXXIII',r:'Às três da tarde, a calçada está vazia. Sílvio também estava a caminho.'},{t:'Ofereço cobrar Sílvio com o distintivo, em troca de uma parte.',it:'VII',x:'Pedir vantagem em razão da função é [[corrupção passiva]] (Código Penal, art. 317).',r:'Iara recua um passo. “Eu queria receber, não queria um sócio.”'}]},
m14:{de:'alzira',ctx:'As velas estão acesas. Arnaldo quer que você acabe com a caminhada “antes que vire confusão”.',per:'O que você faz?',certo:'Acompanhar e garantir a passagem. A reunião é pacífica, e o aviso foi dado.',
 ops:[{ok:1,t:'Acompanho a caminhada e ajudo a manter a rua segura.',r:'Uma vela apaga com o vento. Jurandir acende de novo.'},{t:'Mando todo mundo para casa, por precaução.',it:'XLVII',r:'As pessoas voltam em silêncio. Dona Alzira apaga a vela com dois dedos, olhando para você.'},{t:'Pego o megafone e peço votos para o candidato que eu apoio.',it:'XXXIV',r:'Alguém filma. O distintivo aparece bem no meio do quadro.'}]},
m15:{de:'neide',ctx:'Dona Neide pede: “Resolva para mim. Vá lá no órgão como meu procurador”.',per:'O que você faz?',certo:'Explicar o caminho e levá-la até a Defensoria. Policial não pode ser procurador em repartição pública, salvo em caso de parente próximo e só sobre pagamento.',
 ops:[{ok:1,t:'Explico o caminho e a apresento a Lívia, da Defensoria.',r:'Lívia puxa uma cadeira. Dona Neide conta tudo desde março.'},{t:'Aceito e vou ao órgão como procurador dela.',it:'XI',r:'No balcão, reconhecem o seu crachá. A boa intenção não muda a regra.'},{t:'Ponho o papel na gaveta. Isso não é caso de polícia.',it:'XXV',r:'A gaveta fecha. Dona Neide continua morta por mais um mês.'}]},
m16:{de:'dalva',ctx:'Dalva disse que não vai depor. Falta preencher a folha dela.',per:'O que você escreve?',certo:'Escrever que ela é irmã do acusado e preferiu não depor.',
 ops:[{ok:1,t:'“É irmã do acusado e preferiu não depor.”',r:'Dalva lê, assina e pergunta se pode ficar com a caneta.'},{t:'“Confirmou tudo.” Ela confirmaria mesmo.',it:'XIX',x:'Pôr informação falsa em documento público também pode ser crime (Código Penal, art. 299).',r:'Samira pede para ouvir a gravação. Não há gravação de algo que ninguém disse.'},{t:'Não escrevo nada e grito até ela falar.',it:'XXXIX',r:'O corredor inteiro para. Dalva não fala. Agora, nem quem queria falar.'}]}
};
