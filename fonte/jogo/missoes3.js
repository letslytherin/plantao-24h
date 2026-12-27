/* Missões 17 a 22: uma matéria só em cada uma. Pessoas e fatos inventados. */
MISSOES.push(
{id:'m17',lugar:'travessa',de:'moacir',em:[-.4,2.4,60],nome:'O aviso na padaria',tema:'Português: sujeito, orações e palavras',mat:'Português',questoes:['m17q1','m17q2','m17q3'],
pede:'Sumiram duas bandejas, e eu escrevi um aviso. Agora a rua inteira discute o aviso. Ninguém fala das bandejas.',
depois:'As bandejas voltaram com um bilhete sem nenhum erro. Desconfio de Lúcia.',
fim:m=>m.a==='ok'?'O aviso ficou claro na primeira leitura. As bandejas apareceram antes do pão da tarde.':'O aviso foi reescrito três vezes. Na terceira, alguém devolveu as bandejas para acabar com a discussão.',
cena:async j=>{await j.lugar('travessa','tarde','16:30',{seco:true});j.poe('eu',1.8,3.6,-150);j.poe('moacir',-.4,2.4,60);j.poe('lucia',4.4,3.4,-100);j.poe('celeste',-3.4,2.4,60);
 await j.fala('moacir','Escrevi “Sumiram duas bandejas”. Um disse que está errado. Outro disse que falta gente na frase.');
 await j.explora('Leia o aviso e ouça Celeste',[{id:'a',em:[1.8,1],alt:1.2,rot:'Aviso da padaria',faz:async()=>{await j.narra('“Sumiram duas bandejas da padaria ontem à noite.” A letra é firme. Embaixo, a lápis, alguém escreveu: “cadê o sujeito?”.');j.pista('O aviso','“Sumiram duas bandejas da padaria ontem à noite.”');}},
  {id:'c',npc:'celeste',rot:'Celeste',faz:async()=>{await j.fala('celeste','A vizinha disse que viu a bandeja na calçada. Eu só repito o que ela disse. Pode anotar com as palavras dela.');j.pista('Celeste contou','A vizinha disse que viu a bandeja na calçada.');}}]);
 await j.q('m17q1',{ok:async()=>{await j.fala('moacir','O sujeito estava lá o tempo todo. Só chegou atrasado.');},x:async()=>{await j.fala('lucia','Pergunte ao verbo, com calma. O que foi que sumiu?');}},{marca:'a'});
 await j.q('m17q2',{ok:async()=>{await j.fala('lucia','Disse isto. É só trocar, e a frase se explica.');},x:async()=>{await j.fala('celeste','Eu falei tão simples. Como é que ficou difícil?');}});
 await j.conduta('m17');await j.q('m17q3');}},

{id:'m18',lugar:'feira',de:'gilson',em:[-2.2,1.2,30],nome:'O caderno do sábado',tema:'Contabilidade: resultado e conferência',mat:'Contabilidade',questoes:['m18q1','m18q2','m18q3'],
pede:'Vendi como nunca no sábado e fiquei sem dinheiro no bolso. Ou me roubaram, ou eu não sei fazer conta.',
depois:'Ninguém me roubou. Era fiado. Agora o caderno tem uma folha só para isso.',
fim:m=>m.a==='ok'?'Gilson não registrou furto nenhum. Registrou o fiado. Na segunda, cobrou com educação.':'Gilson quase acusou o ajudante. A conta certa chegou antes da acusação, por pouco.',
cena:async j=>{await j.lugar('feira','manha','09:40',{seco:true});j.poe('eu',-3.4,2.8,-160);j.poe('gilson',-2.2,1.2,30);j.poe('joana',2.6,1.9,180);j.poe('naira',4.4,3,-160);
 await j.fala('gilson','O caderno diz uma coisa. A gaveta diz outra. O banco diz uma terceira. Eu acredito na gaveta.');
 await j.explora('Leia o caderno e fale com Joana',[{id:'c',em:[-3.2,.6],alt:1,rot:'Caderno de Gilson',faz:async()=>{await j.narra('Sábado: vendido, 500. Na mão, 300. Fiado, 200. Mercadoria, 320. Ao lado do fiado, um desenho de carinha triste.');j.pista('O sábado no caderno','Vendeu 500: 300 na hora e 200 fiado. As mercadorias custaram 320.');}},
  {id:'j',npc:'joana',rot:'Joana',faz:async()=>{await j.fala('joana','O ajudante dele é honesto. Eu fico na banca ao lado e vejo tudo. O problema é que Gilson vende para quem sorri.');j.pista('Joana','Não viu ninguém mexer na gaveta.');}}]);
 await j.q('m18q1',{ok:async()=>{await j.fala('gilson','Então eu ganhei. Só não vi a cor do dinheiro.');},x:async()=>{await j.fala('naira','Separe duas perguntas: quanto ele vendeu e quanto entrou na gaveta.');}},{marca:'a'});
 await j.fala('gilson','A soma dos dois lados bateu. Pronto, o caderno está perfeito.');
 await j.q('m18q2',{ok:async()=>{await j.fala('naira','Bater a soma é um bom começo. Só não é o fim.');},x:async()=>{await j.fala('naira','E se ele anotou o gelo na linha do transporte?');}});
 await j.conduta('m18');await j.q('m18q3');}},

{id:'m19',lugar:'praca',de:'bira',em:[1.2,3,-130],nome:'O muro e a mesa de dominó',tema:'Raciocínio Lógico: contas do bairro',mat:'Raciocínio Lógico',questoes:['m19q1','m19q2','m19q3'],
pede:'Vamos pintar o muro da praça hoje, antes do campeonato. Cada um faz uma conta e chega a um número diferente.',
depois:'O muro ficou verde. Zeca queria azul. Ele joga de costas para o muro.',
fim:m=>m.a==='ok'?'A tinta secou às cinco, e o campeonato começou às cinco e cinco.':'Chamaram gente demais e tinta de menos. O muro tem duas demãos de um lado e uma do outro.',
cena:async j=>{await j.lugar('praca','tarde','14:20',{seco:true});j.poe('eu',2.4,3.6,-150);j.poe('bira',1.2,3,-130);j.poe('lucia',-3.6,-1.45,0,{senta:1});j.poe('zeca',5.2,2.6,-120);
 await j.fala('bira','Ano passado, seis pessoas levaram quatro horas. Hoje somos oito. O Zeca jura que vai demorar mais.');
 await j.explora('Fale com Lúcia e veja o cartaz',[{id:'l',npc:'lucia',rot:'Lúcia',faz:async()=>{await j.fala('lucia','Tenho quarenta crianças na lista. Vinte e cinco no futebol, dezoito no dominó. Oito querem os dois, claro.');j.pista('A lista de Lúcia','40 crianças: 25 no futebol, 18 no dominó, 8 nos dois.');}},
  {id:'c',em:[-3,-.9],alt:.7,rot:'Cartaz da mesa',faz:async()=>{await j.narra('“Mesa de jogos: 30 reais de taxa, mais 5 por hora.” Alguém riscou o 30 e escreveu 3. Alguém riscou o 3.');j.pista('O preço da mesa','30 reais fixos, mais 5 por hora.');}}]);
 await j.q('m19q1',{ok:async()=>{await j.fala('bira','Três horas. Dá tempo de pintar e de reclamar da cor.');},x:async()=>{await j.fala('zeca','Mais gente e mais demora? Até eu achei estranho agora.');}},{marca:'a'});
 await j.fala('zeca','A mesa do ano passado custou setenta e cinco. Eu achei caro. Quantas horas a gente jogou?');
 await j.q('m19q2',{ok:async()=>{await j.fala('zeca','Nove horas. E eu perdi em todas elas.');},x:async()=>{await j.fala('lucia','Tire primeiro o que é fixo. O resto se repete.');}});
 await j.conduta('m19');await j.q('m19q3');}},

{id:'m20',lugar:'farol',de:'naira',em:[2.2,3,80],nome:'A chuva tem culpa?',tema:'Estatística: correlação e assimetria',mat:'Estatística',questoes:['m20q1','m20q2','m20q3'],
pede:'Um jornal quer escrever que a chuva esvazia a feira e atrasa a viatura. Eu tenho os números. Quero ver o que eles dizem de verdade.',
depois:'O jornal publicou a tabela inteira. Uma leitora achou um erro meu. Mandei flores.',
fim:m=>m.a==='ok'?'A nota saiu com uma frase boa: “andam juntas, mas não se sabe quem puxa quem”.':'A primeira versão culpava a chuva por tudo. Naira telefonou para o jornal às onze da noite.',
cena:async j=>{await j.lugar('farol','manha','08:20',{seco:true});j.poe('eu',5.6,3.2,-160);j.poe('naira',2.2,3,80);j.poe('nestor',7.6,2.6,-110);j.poe('ivone',9.4,.75,0,{senta:1});
 await j.fala('naira','Anotei a chuva, a feira e o tempo de espera, dia por dia. Três colunas. Muita gente vê uma história antes de olhar as três.');
 await j.explora('Ouça Ivone e leia a tabela',[{id:'i',npc:'ivone',rot:'Ivone',faz:async()=>{await j.fala('ivone','A viatura chega rápido. Só naquela noite da ponte demorou quatro horas. Todo mundo lembra dessa. Das outras, ninguém lembra.');j.pista('Ivone','Quase sempre é rápido. Poucas vezes demora muito.');}},
  {id:'t',em:[-4.6,1],alt:.9,rot:'Tabela de Naira',faz:async()=>{await j.narra('Nos dias de mais chuva, a coluna da feira fica mais baixa. Ao lado, Naira escreveu: “olhar o sinal”.');j.pista('A tabela','Mais chuva, menos gente na feira.');}}]);
 await j.q('m20q1',{ok:async()=>{await j.fala('naira','Sinal de menos. E nem uma palavra sobre culpa.');},x:async()=>{await j.fala('nestor','Quando chove, eu não vou à feira. Isso é para mais ou para menos?');}},{marca:'a'});
 await j.q('m20q2',{ok:async()=>{await j.fala('naira','Fica entre menos um e um. Sempre. É uma regra que me acalma.');},x:async()=>{await j.fala('naira','Confira se o resultado cabe entre menos um e um.');}});
 await j.conduta('m20');await j.q('m20q3');}},

{id:'m21',lugar:'loja',de:'valdemar',em:[7.4,1.6,0],nome:'A quinta-feira sem arquivos',tema:'Informática: backup, cadeado e rede',mat:'Informática',questoes:['m21q1','m21q2','m21q3'],
pede:'O computador da loja amanheceu vazio. Eu fazia as cópias, juro. Tenho quatro disquinhos e não sei qual deles usar.',
depois:'Voltou tudo, até a foto do meu cachorro. Agora eu escrevo o dia da semana em cada disco.',
fim:m=>m.a==='ok'?'Os quatro discos entraram na ordem certa. Ao meio-dia, a loja vendia botão outra vez.':'Caíque tentou só o último disco. Faltaram dois dias de vendas até ele voltar ao começo.',
cena:async j=>{await j.lugar('loja','manha','08:30',{seco:true});j.poe('eu',5.5,7.2,180);j.poe('valdemar',7.4,1.6,0);j.poe('caique',6.8,6.9,180);j.poe('ivone',3.4,6.4,120);
 await j.fala('valdemar','Domingo eu copio tudo. Nos outros dias, copio só o que mudou. Minha neta ensinou.');
 await j.explora('Veja os discos e ouça Caíque',[{id:'d',em:[4.6,.6],alt:1.5,rot:'Discos na prateleira',faz:async()=>{await j.narra('Quatro discos, cada um com uma etiqueta: domingo, segunda, terça, quarta. O de domingo é o único cheio.');j.pista('Os quatro discos','Domingo tem tudo. Segunda, terça e quarta têm só o que mudou em cada dia.');}},
  {id:'c',npc:'caique',rot:'Caíque',faz:async()=>{await j.fala('caique','E tem outra coisa. O site do fornecedor não abre pelo nome, mas abre pelo número. Eu nem sabia que dava para fazer isso.');j.pista('O site do fornecedor','Abre pelo número. Pelo nome, não.');}}]);
 await j.q('m21q1',{ok:async()=>{await j.fala('valdemar','Os quatro, em fila. Como botão em cartela.');},x:async()=>{await j.fala('caique','Pus só o de quarta e veio quase nada. O que falta?');}},{marca:'a'});
 await j.fala('ivone','Eu comprei linha em um site com cadeado. Com cadeado, é loja séria, não é?');
 await j.q('m21q2',{ok:async()=>{await j.fala('ivone','O cadeado cuida do caminho. Da loja, cuido eu.');},x:async()=>{await j.fala('caique','Dona Ivone, golpista também sabe pôr cadeado.');}});
 await j.conduta('m21');await j.q('m21q3');}},

{id:'m22',lugar:'delegacia',de:'caique',em:[6.9,8,-90],nome:'Dez cadeiras e um telhado',tema:'Administrativo: licitação do começo',mat:'Direito Administrativo',questoes:['m22q1','m22q2','m22q3'],
pede:'Me deram o pedido de dez cadeiras novas. Achei que era só ir à loja. Otávio riu durante um minuto inteiro.',
depois:'As cadeiras chegaram. Otávio testou as dez e ficou com a antiga.',
fim:m=>m.a==='ok'?'O pedido saiu com o nome certo e as fases na ordem. O telhado foi consertado antes da próxima chuva.':'O pedido voltou duas vezes. Na terceira, Caíque já sabia as fases de cor.',
cena:async j=>{await j.lugar('delegacia','manha','09:50');j.poe('eu',5.4,7.4,60);j.poe('caique',6.9,8,-90);j.poe('jurandir',5.2,9.4,120);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.fala('caique','O formulário pergunta a modalidade. Eu escrevi “urgente”. Parece que não é isso.');
 await j.explora('Fale com Otávio e com Jurandir',[{id:'o',npc:'otavio',rot:'Otávio',faz:async()=>{await j.fala('otavio','Cadeira de escritório existe em qualquer loja. Dá para descrever em três linhas. A lei tem um caminho para compra assim.');j.pista('As cadeiras','Produto comum, fácil de descrever.');}},
  {id:'j',npc:'jurandir',rot:'Jurandir',faz:async()=>{await j.fala('jurandir','A chuva desta madrugada levou um pedaço do telhado, bem em cima do arquivo. Pus um balde. O balde encheu.');j.pista('O telhado','A água ameaça o arquivo. Não dá para esperar.');}}]);
 await j.q('m22q1',{ok:async()=>{await j.fala('caique','Então tem nome. E não é “urgente”.');},x:async()=>{await j.fala('otavio','Esse nome é da lei velha, ou serve para outra coisa. Leia de novo.');}},{marca:'a'});
 await j.q('m22q2',{ok:async()=>{await j.fala('otavio','Primeiro a proposta, depois os papéis. Economiza meio dia de leitura.');},x:async()=>{await j.fala('iracema','Pense no trabalho: conferir os papéis de trinta empresas, ou de uma?');}});
 await j.conduta('m22');
 await j.fala('jurandir','E o telhado? O segundo balde já está pela metade.');await j.q('m22q3');}}
);
Object.assign(window.CONDUTAS=window.CONDUTAS||{},{
m17:{de:'celeste',ctx:'Celeste conta o que a vizinha falou. A vizinha não está ali, e você precisa pôr isso no papel.',per:'O que você escreve?',certo:'Escrever que Celeste ouviu da vizinha. Quem lê precisa saber quem viu e quem só ouviu.',
 ops:[{ok:1,t:'“Celeste informou que a vizinha disse ter visto a bandeja.”',r:'Celeste lê e aponta com o dedo. “Foi isso. Eu não vi, eu ouvi.”'},{t:'“Celeste viu a bandeja na calçada.” Fica mais curto.',it:'XIX',x:'Pôr informação falsa em documento público também pode ser crime (Código Penal, art. 299).',r:'Celeste para na segunda linha. “Mas eu não vi nada, {moço|moça|moce}.”'},{t:'Digo que fofoca não vale o meu papel e fecho o bloco.',it:'XXXIX',r:'Celeste recolhe a cadeira da calçada. A travessa fica mais quieta.'}]},
m18:{de:'gilson',ctx:'Gilson pede: “Escreva aí que o ajudante pegou o dinheiro. Depois eu vejo se foi ele mesmo”.',per:'O que você faz?',certo:'Registrar só o que se sabe e explicar que acusar alguém sem prova tem consequência.',
 ops:[{ok:1,t:'Explico que não há sinal de furto e registro só os números.',r:'Gilson olha para o ajudante, que arruma as bananas. Guarda o que ia dizer.'},{t:'Escrevo como ele pediu. Se for mentira, a gente corrige.',it:'XIX',x:'Quem faz a polícia investigar alguém que sabe ser inocente pode responder por denunciação caluniosa (Código Penal, art. 339).',r:'O nome do ajudante vai para um papel. Papel anda mais rápido do que correção.'},{t:'Resolvo o caso em troca de uma caixa de manga.',it:'VII',x:'Pedir vantagem em razão da função é [[corrupção passiva]] (Código Penal, art. 317).',r:'A caixa está na sua mão. A feira inteira olha para a caixa.'}]},
m19:{de:'bira',ctx:'Você está de serviço. Bira entrega um pincel e pede ajuda com o muro. O rádio está ligado.',per:'O que você faz?',certo:'Agradecer e continuar o trabalho. O muro pode ser outro dia, na folga.',
 ops:[{ok:1,t:'Agradeço, fico no serviço e combino de ajudar na folga.',r:'Bira guarda um pincel com o seu nome. No sábado, ele ainda está lá.'},{t:'Desligo o rádio e pinto até acabar.',it:'XXV',r:'O muro fica bonito. Houve dois chamados na rua de trás, e ninguém respondeu.'},{t:'Digo que polícia tem mais o que fazer do que brincar de pintor.',it:'XXXIX',r:'Bira recolhe o pincel sem dizer nada. As crianças ouviram.'}]},
m20:{de:'naira',ctx:'Um repórter liga e pede os endereços dos chamados, “só para ilustrar a matéria”.',per:'O que você faz?',certo:'Não passar. Informação de investigação só sai com autorização. Os números sem nome já foram liberados.',
 ops:[{ok:1,t:'Passo só a tabela já autorizada, sem nome e sem endereço.',r:'O repórter agradece e faz um gráfico. Naira corrige o eixo por telefone.'},{t:'Passo os endereços. Matéria boa ajuda a polícia.',it:'XXXII',r:'No dia seguinte, há uma câmera na porta de Dona Ivone.'},{t:'Vejo um colega passar a lista e não comento com ninguém.',it:'XX',r:'A lista sai no jornal. Perguntam quem sabia. Você sabia.'}]},
m21:{de:'valdemar',ctx:'Os discos de Valdemar estão na sua mão. São a única cópia do trabalho dele.',per:'O que você faz com os discos?',certo:'Fazer tudo na frente dele, ou registrar e guardar com etiqueta e recibo.',
 ops:[{ok:1,t:'Restauro na frente dele e devolvo os quatro na mesma hora.',r:'Valdemar conta: um, dois, três, quatro. Respira a cada número.'},{t:'Deixo os discos no painel da viatura e volto mais tarde.',it:'XXXIII',r:'O sol bate no painel a manhã inteira. O disco de terça não abre mais.'},{t:'Digo que vou registrar o caso e não escrevo nada.',it:'XXV',r:'Valdemar liga três vezes para saber do registro. Não existe registro.'}]},
m22:{de:'otavio',ctx:'O cunhado de um colega vende cadeiras. O colega sugere descrever a cadeira de um jeito que só o cunhado tenha.',per:'O que você faz?',certo:'Recusar, descrever o que o serviço precisa e comunicar o pedido à chefia.',
 ops:[{ok:1,t:'Recuso, descrevo a cadeira comum e conto a Iracema.',r:'Iracema escuta de pé. “Obrigada. Eu cuido do resto.”'},{t:'Recuso, mas fico em silêncio sobre o pedido.',it:'XX',r:'Um mês depois, outra compra sai com a mesma cadeira impossível.'},{t:'Aceito. Cadeira é cadeira, e ele dá um desconto.',it:'VII',x:'Fraudar a disputa de uma licitação para dar vantagem a alguém é crime (Código Penal, art. 337-F).',r:'Só uma empresa aparece. Otávio lê a descrição duas vezes e tira os óculos.'}]}
});
