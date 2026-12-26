/* Cidade: lugares e missões. Cada missão é um caso curto, com duas questões. Pessoas e fatos inventados. */
window.LUGARES={
delegacia:{nome:'Delegacia',cor:'#0f4a54',m:[36,36,28,59],luz:'manha',eu:[4.6,8.6,-120],gente:[['otavio',9,.95,0,1],['iracema',15.2,.95,0,1],['jurandir',13,7.85,0,1],['naira',15.7,12.9,90],['caique',4.9,9.4,-90]]},
loja:{nome:'Armarinho',cor:'#a8691c',m:[3,5,26,24],luz:'manha',eu:[5.5,7.2,180],gente:[['caique',3.4,6.4,120]]},
rua:{nome:'Rua dos Sobrados',cor:'#7c2f42',m:[35,5,29,24],luz:'tarde',eu:[2.6,3.6,-60],gente:[['jurandir',4.6,1.9,-110],['fig1',-2.4,1.8,80]]},
praca:{nome:'Praça',cor:'#4b7a35',m:[3,36,28,27],luz:'tarde',eu:[2.4,3.6,-150],gente:[['caique',4.6,3.8,-120],['nestor',6,-.2,-90]]},
feira:{nome:'Feira',cor:'#b5583f',m:[70,36,27,27],luz:'manha',eu:[-3.4,2.8,-160],gente:[['jurandir',-6.4,3,120],['gilson',2.6,1.9,180]]},
farol:{nome:'Rua do Farol',cor:'#3d5566',m:[70,5,27,24],luz:'manha',eu:[5.6,3.2,-160],gente:[['naira',7.6,2.6,-110],['ivone',9.4,.75,0,1]]},
travessa:{nome:'Travessa',cor:'#5a4478',m:[3,70,29,25],luz:'tarde',eu:[1.8,3.6,-150],gente:[['jurandir',4.4,3.4,-100],['celeste',-3.4,2.4,60]]},
forum:{nome:'Fórum',cor:'#6b4f2a',m:[70,70,27,25],luz:'manha',eu:[.4,4.6,180],gente:[['otavio',-2.4,4.2,130],['samira',4.6,2.4,-120]]}
};
window.CONVERSAS={fig1:['Aqui todo mundo se conhece. Quando alguém some por um dia, a rua já sabe.','A chuva deu uma trégua. Dura pouco, mas dá para secar a roupa.'],nestor:['Eu jogo dominó com a cidade inteira olhando. Nunca perdi. Pode perguntar, menos ao Zeca.','Moç{o|a|e}, polícia que para e conversa vale por duas.'],gilson:['Banana a três reais. Conselho é de graça.','Depois daquele dia, eu conto o caixa duas vezes. A mão já não treme.'],ivone:['Costuro ouvindo a rua. Dá para saber quem passou só pelo passo.','Se quiser, prego esse botão da sua manga.'],celeste:['Agora eu abro a porta e pergunto quem é. As duas coisas, nessa ordem.','A travessa está calma. Eu ponho até cadeira na calçada.'],samira:['Bom dia. Hoje eu só tenho três audiências. É quase folga.','Se você escreve direito lá, eu brigo menos aqui.']};
window.MISSOES=[
{id:'m1',lugar:'praca',de:'lucia',em:[1.2,3,-130],nome:'A bicicleta que não voltou',tema:'Crimes contra o patrimônio',questoes:['m1q1','m1q2'],
pede:'Emprestei minha bicicleta por uma semana. Já faz um mês. Hoje eu vi outra pessoa passar com ela.',
depois:'Vou de bicicleta para a escola outra vez. O selim está na altura certa.',
fim:m=>m.a==='ok'?'O caso foi registrado com o nome certo. Tiago contou para quem vendeu, e a bicicleta apareceu.':'O registro saiu com o crime errado e voltou da mesa de Otávio. Lúcia precisou contar tudo outra vez.',
cena:async j=>{await j.lugar('praca','tarde','15:10');j.poe('eu',2.4,3.6,-150);j.poe('lucia',1.2,3,-130);j.poe('tiago',-3.6,-1.45,0,{senta:1});j.poe('zeca',5.2,2.6,-120);
 await j.fala('lucia','Eu emprestei porque ele ia começar num emprego. Ele prometeu devolver na sexta. Acho que prometeu a sério.');
 await j.explora('Ouça Tiago e veja a mochila dele',[{id:'t',npc:'tiago',rot:'Tiago',faz:async()=>{await j.fala('tiago','Eu ia devolver, juro. Fui trabalhar com ela três dias. Aí me ofereceram duzentos reais.');await j.fala('tiago','Eu só pensei nisso depois. Quando peguei, era emprestada mesmo.');j.pista('O que Tiago disse','Recebeu emprestada, quis ficar depois e vendeu por duzentos reais.');}},
  {id:'b',em:[-3,-.9],alt:.7,rot:'Mochila de Tiago',faz:async()=>{await j.narra('Tiago abre a mochila e mostra: um capacete de criança, da filha de Lúcia, que veio preso no guidão. Ele não teve coragem de vender.');j.pista('O capacete','Estava com a bicicleta quando Lúcia a emprestou.');}}]);
 await j.fala('lucia','Então foi furto, não foi?');
 await j.q('m1q1',{ok:async()=>{await j.fala('lucia','Ele já estava com ela quando mudou de ideia. Entendi. Dói mais assim, não é?');},x:async()=>{await j.fala('lucia','Mas eu entreguei na mão dele. É assim mesmo que se escreve?');}},{marca:'a'});
 await j.fala('zeca','Já que a polícia está aqui: achei esta carteira debaixo do banco, faz cinco dias. O que eu faço com ela?');
 await j.q('m1q2',{ok:async()=>{await j.fala('zeca','Então leve agora. Assim eu durmo sem fazer conta de dia.');},x:async()=>{await j.fala('zeca','Certeza? Meu cunhado me disse outra coisa. Bom, meu cunhado erra muito.');}});
 await j.conduta('m1');
 await j.humana('lucia','Lúcia olha para Tiago, do outro lado da praça. O capacete da filha está na sua mão.','O que você diz a ela?',[{t:'“Quer que eu entregue o capacete, ou prefere pegar você mesma?”',m:'escolha',d:'Perguntei a Lúcia como ela queria receber o capacete da filha.',ef:{conf:5}},{t:'“O que aconteceu depois não estraga o que você fez por ele.”',m:'gesto',d:'Lembrei Lúcia de que emprestar foi um gesto bom.',ef:{conf:5}}],'h');}},

{id:'m2',lugar:'loja',de:'valdemar',em:[7.4,1.6,0],nome:'A vitrine quebrada',tema:'Patrimônio e prova',questoes:['m2q1','m2q2'],
pede:'Quebraram minha vitrine de madrugada. Levaram as linhas. Quem é que rouba linha?',
depois:'Vidro novo. Pus um vaso na frente. Se quebrarem, pelo menos fazem barulho.',
fim:m=>m.b==='ok'?'Naira fotografou os cacos antes da vassoura. A marca do martelo ficou no laudo.':'Os cacos foram varridos antes da perícia. A quebra do vidro ficou mais difícil de provar.',
cena:async j=>{await j.lugar('loja','manha','08:20');j.poe('eu',5.5,7.2,180);j.poe('valdemar',7.4,1.6,0);j.poe('wagner',6.8,6.9,180);j.poe('caique',3.4,6.4,120);
 await j.fala('valdemar','Cheguei às sete. O vidro estava no chão e as caixas de linha tinham sumido. Eu ia varrer, mas o menino não deixou.');await j.fala('caique','Naira me ensinou: primeiro olha, depois limpa.');
 await j.explora('Olhe os cacos e a prateleira',[{id:'v',em:[4.6,.6],alt:1.5,rot:'Vidro',faz:async()=>{await j.narra('Os cacos caíram para dentro. No canto que sobrou, há um ponto de batida redondo, do tamanho de uma moeda.');j.pista('Cacos da vitrine','Caíram para dentro. O golpe veio da rua.');}},
  {id:'c',em:[8.4,2.9],alt:1.2,rot:'Caixa',faz:async()=>{await j.narra('O dinheiro está todo ali. Só faltam as linhas de bordar, as mais caras da loja.');j.pista('O que levaram','Linhas de bordar. O dinheiro ficou.');}}]);
 await j.fala('wagner','Quebrou tudo. Isso é violência. É roubo, põe roubo.');
 await j.q('m2q1',{ok:async()=>{await j.fala('wagner','O vidro não é gente. Está bem, está bem.');},x:async()=>{await j.fala('valdemar','Mas eu estava dormindo em casa…');}},{marca:'a'});
 await j.conduta('m2');
 await j.toca('eu',{nome:'Equipe da rua'});await j.voz('Achamos as caixas de linha a duas ruas daí. O homem que vendia confessou tudo.');j.desliga();
 await j.fala('wagner','Pronto. Confessou, acabou. Pode varrer, Valdemar.');
 await j.q('m2q2',{ok:async()=>{await j.fala('caique','Ninguém varre! Já liguei para Naira.');},x:async()=>{await j.narra('A vassoura passa. Naira chega vinte minutos depois e olha para o chão limpo sem dizer nada.');}},{marca:'b'});}},

{id:'m3',lugar:'feira',de:'joana',em:[-2.2,1.2,30],nome:'A nota que não colava',tema:'Dinheiro suspeito',questoes:['m3q1','m3q2'],
pede:'Me passaram uma nota de cinquenta. Ontem parecia boa. Hoje a tinta está saindo no meu dedo.',
depois:'Agora eu olho toda nota contra a luz. Perco dez segundos e ganho o dia.',
fim:m=>m.a==='ok'?'Joana entregou a nota e perdeu cinquenta reais, não o sossego. O caso seguiu para a Polícia Federal.':'Joana quase passou a nota adiante por causa da sua resposta. Jurandir chegou a tempo e explicou.',
cena:async j=>{await j.lugar('feira','manha','09:40');j.poe('eu',-3.4,2.8,-160);j.poe('joana',-2.2,1.2,30);j.poe('jurandir',-6.4,3,120);j.poe('gilson',2.6,1.9,180);j.poe('fig2',4.4,3,-160);
 await j.fala('joana','É o dinheiro de um dia inteiro de coentro. E se eu desse de troco para o próximo? Ele nem ia notar.');
 await j.explora('Olhe a nota e pergunte ao vizinho de banca',[{id:'n',em:[-5.5,1],alt:1.3,rot:'A nota',faz:async()=>{await j.narra('De longe, é igual. Na mão, o papel é liso demais. O freguês que pagou comprou dois molhos e saiu sem conferir o troco.');j.pista('A nota de cinquenta','Papel liso, mas muito parecida com a verdadeira.');}},
  {id:'g',npc:'gilson',rot:'Gilson',faz:async()=>{await j.fala('gilson','Recebi uma igual na semana passada. Homem de boné, pagou com cinquenta uma compra de quatro reais.');j.pista('Outra nota','Gilson recebeu uma igual, do mesmo jeito.');}}]);
 await j.fala('joana','Eu também fui enganada. Se eu passar adiante, fica por isso mesmo, não fica?');
 await j.q('m3q1',{ok:async()=>{await j.fala('joana','Então o prejuízo para em mim. Está bem. Alguém tem que ser o fim da fila.');},x:async()=>{await j.fala('jurandir','Epa. Guarde essa nota, Joana. Deixe a gente explicar direito.');}},{marca:'a'});
 await j.conduta('m3');
 await j.narra('Naira examina as duas notas na delegacia. À tarde, liga: são bem-feitas, enganariam qualquer um.');
 await j.fala('jurandir','Duas notas, um homem de boné. Eu queria esse caso para mim.');
 await j.q('m3q2',{ok:async()=>{await j.fala('jurandir','Vai para a Federal. Eu fico com o boné.');},x:async()=>{await j.fala('jurandir','Se o papel for para a mesa errada, ele volta. E o homem do boné não espera.');}});}},

{id:'m4',lugar:'delegacia',de:'valdo',em:[6.9,8,-90],nome:'O nome do irmão',tema:'Direitos do preso',questoes:['m4q1','m4q2'],
pede:'Já disse meu nome, não disse? É… Valmir. Isso. Valmir.',
depois:'Liguei para o meu irmão. Ele riu primeiro. Depois ficou bravo.',
fim:m=>m.a==='ok'?'Valdo respondeu pelo próprio nome. O irmão, que dormia em casa, nem soube.':'Por algumas horas, a confusão entre os nomes quase sobrou para o irmão, que não tinha feito nada.',
cena:async j=>{await j.lugar('delegacia','manha','10:05');j.poe('eu',5.4,7.4,60);j.poe('valdo',6.9,8,-90);j.poe('wagner',5.2,9.4,120);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('caique',11,7.4,-90);
 await j.fala('wagner','Estava na porta de um depósito fechado. Diz que se chama Valmir. Toda vez que eu chamo Valmir, ele demora a olhar.');
 await j.explora('Confira a história de “Valmir”',[{id:'o',npc:'otavio',rot:'Otávio',faz:async()=>{await j.fala('otavio','Liguei para a casa. Valmir atendeu. Estava dormindo. Disse que tem um irmão, Valdo.');j.pista('A ligação','Valmir está em casa. O irmão se chama Valdo.');}},
  {id:'q',em:[6.8,9.3],alt:1.6,rot:'Mural',faz:async()=>{await j.narra('Na lista de ordens de prisão, um nome: Valdo. A foto é do homem que está sentado atrás de você.');j.pista('Ordem de prisão','Está no nome de Valdo, com foto.');}}]);
 await j.fala('valdo','Está bem. Sou o Valdo. Mas eu só estava me defendendo. Não sou obrigado a me entregar, sou?');
 await j.q('m4q1',{ok:async()=>{await j.fala('eu','Você podia ficar calado sobre o que fez. Dizer que era outra pessoa, não.');await j.fala('valdo','Devia ter ficado quieto, então.');},x:async()=>{await j.fala('otavio','Se fosse assim, eu escreveria o nome de quem no papel?');}},{marca:'a'});
 await j.conduta('m4');
 await j.narra('Valdo tira o documento verdadeiro da meia. Está inteiro, legível e dentro da validade.');
 await j.fala('wagner','Bota o dedo na tinta e tira retrato. Aqui sempre foi assim.');
 await j.q('m4q2',{ok:async()=>{await j.fala('wagner','Sempre foi assim, mas não era para ser. Entendi.');},x:async()=>{await j.fala('iracema','Costume não é lei, {nome}. Me mostre onde está escrito.');}});}},

{id:'m5',lugar:'rua',de:'pmdan',em:[.6,2.4,60],nome:'A ambulância na esquina',tema:'Crimes contra a Administração',questoes:['m5q1','m5q2'],
pede:'Tem uma ambulância parada na esquina e uma moto no meio da rua. Preciso de alguém calmo aqui.',
depois:'A senhora da ambulância voltou para casa. Mandou bolo. Já acabou.',
fim:m=>m.a==='ok'&&m.b==='ok'?'A ambulância passou, e os dois fatos foram para o papel com os nomes certos.':'A ambulância passou. No papel, porém, um dos nomes saiu trocado e precisou de correção.',
cena:async j=>{await j.lugar('rua','tarde','16:30');j.poe('eu',2.6,3.6,-60);j.poe('pmdan',.6,2.4,60);j.poe('silvio',3.4,1.4,-60);j.poe('beto',-2.4,1.8,80);j.poe('jurandir',4.6,1.9,-90);
 await j.fala('pmdan','Senhor Sílvio, a ambulância precisa passar. Tire a moto do meio da rua, por favor. É uma ordem.');
 await j.narra('Sílvio olha para a moto. Olha para a cabo. Cruza os braços e não sai do lugar.');
 await j.explora('Entenda o que houve',[{id:'s',npc:'silvio',rot:'Sílvio',faz:async()=>{await j.fala('silvio','Não falei nada. Não encostei em ninguém. Só não estou com vontade.');j.pista('Sílvio','Entendeu a ordem e não cumpriu. Sem ofensa e sem violência.');}},
  {id:'d',npc:'pmdan',rot:'Cabo Dandara',faz:async()=>{await j.fala('pmdan','Repeti duas vezes, com calma. Tem uma senhora com falta de ar lá dentro.');j.pista('A ordem','Dada duas vezes, com calma, para a ambulância passar.');}}]);
 await j.narra('Jurandir e um vizinho empurram a moto para a calçada. A ambulância passa. A rua inteira respira.');
 await j.fala('jurandir','E o Sílvio? Foi resistência, desacato ou o quê?');
 await j.q('m5q1',{ok:async()=>{await j.fala('jurandir','Só não obedeceu. O nome já diz.');},x:async()=>{await j.fala('silvio','Eu xinguei? Eu bati? Então não é isso aí não.');}},{marca:'a'});
 await j.narra('Mal a rua se acalma, Cabo Dandara vai cumprir uma ordem de prisão contra um amigo de Beto. Beto a empurra. Ela cai sobre o braço.');
 await j.fala('beto','Ele é meu amigo! Eu não ia deixar.');
 await j.q('m5q2',{ok:async()=>{await j.fala('pmdan','O braço também conta. Obrigada por escrever isso.');},x:async()=>{await j.narra('Dandara segura o braço e lê o que você escreveu. Falta alguma coisa ali, e ela sabe o que é.');}},{marca:'b'});
 await j.conduta('m5');}},

{id:'m6',lugar:'farol',de:'nestor',em:[2.2,3,80],nome:'O latido do quintal',tema:'Maus-tratos a animais e fiança',questoes:['m6q1','m6q2'],
pede:'Está ouvindo? Não está. Esse é o problema. O cachorro do vizinho parou de latir.',
depois:'O nome dele agora é Trovão. Dorme no pé da minha cama e ronca mais do que eu.',
fim:()=>'O cachorro bebeu água por um minuto inteiro. Seu Nestor o levou para casa enquanto o caso segue.',
cena:async j=>{await j.lugar('farol','manha','07:30');j.poe('eu',5.6,3.2,-160);j.poe('nestor',2.2,3,80);j.poe('naira',7.6,2.6,-110);j.poe('ivone',9.4,.75,0,{senta:1});
 await j.fala('nestor','Eu jogava água por cima do muro. Ontem o dono me disse para cuidar da minha vida.');
 await j.explora('Fale com a vizinha e olhe o quintal',[{id:'i',npc:'ivone',rot:'Ivone',faz:async()=>{await j.fala('ivone','Há quatro dias que ele está amarrado naquele sol. Eu anotei. Costureira anota tudo.');j.pista('Anotação de Ivone','Quatro dias, sem água e sem sombra.');}},
  {id:'q',em:[-4.6,1],alt:.5,rot:'Portão do quintal',faz:async()=>{await j.narra('Pela grade, uma vasilha seca e uma corda curta. O cachorro levanta a cabeça e balança o rabo uma vez, devagar. Está vivo.');j.pista('O quintal','Vasilha seca e corda curta. O cão está vivo.');}}]);
 await j.fala('nestor','O dono disse que o bicho é dele e faz o que quiser. Pode?');
 await j.q('m6q1',{ok:async()=>{await j.fala('nestor','Então chame alguém para abrir esse portão. Eu trago a água.');},x:async()=>{await j.fala('nestor','Só isso? Para mim, ele vale mais do que está escrito aí.');}},{marca:'a'});
 await j.narra('O portão se abre. O dono é preso. Uma hora depois, o advogado dele já está na delegacia, com pressa.');
 await j.q('m6q2',{ok:async()=>{await j.fala('naira','Cinco é mais que quatro. O pedido vai para o juiz.');},x:async()=>{await j.fala('naira','Conte de novo os anos da pena. Depois olhe para o limite da delegada.');}});
 await j.conduta('m6');}},

{id:'m7',lugar:'forum',de:'bira',em:[-.8,3.4,40],nome:'A testemunha volta atrás',tema:'Mentira na Justiça',questoes:['m7q1','m7q2'],
pede:'Eu menti lá dentro. Para ajudar um amigo. Não durmo desde quinta. Ainda dá tempo?',
depois:'Contei tudo ao juiz. O amigo não fala mais comigo. Mas eu voltei a dormir.',
fim:m=>m.a==='ok'?'Bira subiu a escada devagar e desceu depressa. A verdade entrou no processo antes da sentença.':'Bira quase foi embora sem falar, por medo. Otávio o alcançou no último degrau.',
cena:async j=>{await j.lugar('forum','manha','08:40');j.poe('eu',.4,4.6,180);j.poe('bira',-.8,3.4,40);j.poe('otavio',-2.4,4.2,130);j.poe('nilza',2.8,4.2,-140);j.poe('samira',4.6,2.4,-120);
 await j.fala('bira','Eu disse que ele estava comigo no dominó. Não estava. O dominó foi na terça.');
 await j.explora('Descubra em que pé está o processo',[{id:'o',npc:'otavio',rot:'Otávio',faz:async()=>{await j.fala('otavio','Conferi. O juiz ainda não deu a sentença. Está marcada para sexta.');j.pista('O processo','Ainda sem sentença. Sai na sexta.');}},
  {id:'s',npc:'samira',rot:'Samira',faz:async()=>{await j.fala('samira','Se ele quiser falar, eu entro com ele. Ninguém deveria subir essa escada sozinho.');j.pista('Samira','Vai acompanhar Bira.');}}]);
 await j.q('m7q1',{ok:async()=>{await j.fala('bira','Então eu vou agora. Antes que a coragem acabe.');},x:async()=>{await j.fala('bira','Ah. Então é melhor eu ir para casa.');await j.fala('otavio','Espere, espere. Ninguém vai para casa ainda.');}},{marca:'a'});
 await j.conduta('m7');
 await j.fala('nilza','Com licença. Eu também preciso consertar uma coisa. Registrei o furto do meu celular. Ele estava no sofá.');
 await j.fala('nilza','Eu soube na hora que não era furto. Fiquei com vergonha. Não acusei ninguém, só disse “um ladrão”.');
 await j.q('m7q2',{ok:async()=>{await j.fala('nilza','Pelo menos nenhum inocente entrou nessa história.');},x:async()=>{await j.fala('nilza','Mas eu não dei o nome de ninguém. Isso não muda nada?');}});}},

{id:'m8',lugar:'travessa',de:'moacir',em:[-.4,2.4,60],nome:'O cartaz no portão',tema:'Fofoca que vira caso',questoes:['m8q1','m8q2'],
pede:'Pregaram isto no meu portão. Diz que eu furtei a rifa da igreja. A rua inteira já leu.',
depois:'Fiz pão para a travessa toda. Até para quem acreditou no cartaz.',
fim:m=>m.a==='ok'?'O cartaz virou prova dentro de um envelope. A rifa apareceu na gaveta da sacristia.':'O registro falava em xingamento, e não em crime inventado. Foi preciso refazer.',
cena:async j=>{await j.lugar('travessa','tarde','17:00');j.poe('eu',1.8,3.6,-150);j.poe('moacir',-.4,2.4,60);j.poe('jurandir',4.4,3.4,-100);j.poe('tereza',-3.4,2.4,60);
 await j.fala('moacir','Vinte anos fazendo pão nesta rua. Hoje de manhã, ninguém comprou.');
 await j.explora('Leia o cartaz e ouça Tereza',[{id:'c',em:[1.8,1],alt:1.7,rot:'Cartaz',faz:async()=>{await j.narra('Letra de forma, tinta azul: “MOACIR FURTOU O DINHEIRO DA RIFA NO SÁBADO”. O durex ainda está molhado.');j.pista('O cartaz','Diz que Moacir furtou a rifa no sábado.');}},
  {id:'t',npc:'tereza',rot:'Tereza',faz:async()=>{await j.fala('tereza','No sábado ele estava aqui, no meu portão, consertando meu forno. Das oito às oito.');j.pista('Tereza','Moacir passou o sábado inteiro com ela.');}}]);
 await j.fala('jurandir','Me chamaram de coisa pior ontem. É tudo a mesma coisa, não é?');
 await j.q('m8q1',{ok:async()=>{await j.fala('jurandir','Inventaram um crime para ele. Comigo, foi só xingamento.');},x:async()=>{await j.fala('moacir','Não foi só um nome feio. Disseram que eu furtei.');}},{marca:'a'});
 await j.conduta('m8');
 await j.narra('Uma criança conta que viu quem pregou o cartaz: um vizinho que perdeu na rifa. Ele admite. Sabia que era mentira.');
 await j.fala('moacir','Agora eu sei quem foi. O que eu faço, e até quando?');
 await j.q('m8q2',{ok:async()=>{await j.fala('moacir','Seis meses. Vou procurar a Defensoria amanhã. Hoje eu asso pão.');},x:async()=>{await j.fala('moacir','Vou anotar, mas confira para mim? Não quero perder o prazo.');}},{marca:'b'});}}
];
