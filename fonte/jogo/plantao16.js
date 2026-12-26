/* Extra 4: Não abra o anexo (Informática). Fora da história dos doze. */
PLANTOES[16]={n:16,extra:1,nome:'Não abra o anexo',questoes:Array.from({length:16},(x,i)=>'p16q'+(i+1)),
resumo:'Caíque clicou em uma fatura falsa, e os arquivos da equipe travaram. Há um relatório para entregar de manhã.',
mudou:m=>[{limpo:'Caíque contou a Iracema sobre o clique e virou o primeiro a avisar quando chega mensagem estranha.',calma:'Caíque dormiu quarenta minutos. Depois, contou tudo a Iracema por conta própria.'}[m.clique]||''].filter(Boolean),
fontes:[{caso:'A fatura falsa',rot:'comum',txt:'Alguém cansado clica em uma mensagem que parece verdadeira. A delegacia, a fatura e os arquivos são inventados. As orientações de defesa seguem a Cartilha de Segurança do CERT.br.',link:'https://cartilha.cert.br/livro/'}],
cenas:[
async j=>{
 await j.lugar('delegacia','noite','21:15');
 j.poe('eu',9,6.4,180);j.poe('caique',7.4,5,120);j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('Plantão extra 4','Não abra o anexo','Cartório. Nove e quinze da noite.');
 await j.fala('caique','{nome}... eu acho que fiz uma besteira. Chegou uma fatura do banco. Pedia para clicar. Eu cliquei.');
 await j.narra('Na tela de Caíque, os nomes dos arquivos viraram uma sopa de letras. No meio, um aviso com um relógio andando para trás.');
 await j.fala('otavio','Tirem o cabo da rede. Agora.');
 await j.narra('Caíque puxa o cabo com as duas mãos, como quem tira uma panela do fogo.');
 await j.fala('caique','Mas a mensagem tinha até o desenho do banco!');
 await j.q('p16q1',{ok:async()=>{await j.fala('otavio','A isca era boa. Por isso funciona. Da próxima, olhe o endereço de quem mandou.');}});
 await j.fala('jurandir','E esse relógio? Está pedindo dinheiro?');
 await j.q('p16q2',{ok:async()=>{await j.fala('otavio','E ninguém aqui vai pagar. Pagar não garante nada.');}});
 await j.fala('jurandir','Isso pula para o meu computador também?');
 await j.q('p16q3',{x:async()=>{await j.fala('otavio','Um precisa de carona, o outro anda sozinho. Por isso eu mandei tirar o cabo.');}});
 j.decide('Tiramos o computador de Caíque da rede antes de qualquer outra coisa.');
},
async j=>{
 await j.lugar('delegacia','noite','22:00');
 j.poe('eu',16.9,13.2,180);j.poe('naira',16.9,11.42,0);j.poe('caique',15.4,12.8,110);j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('22:00','A gaveta de Naira','Bancada de Naira');
 await j.narra('Naira abre uma gaveta com chave. Dentro, três discos com etiquetas: domingo, segunda e terça.');
 await j.fala('naira','Eu faço cópia todo dia e guardo fora da rede. Riam de mim em março. Podem rir agora.');
 await j.q('p16q4',{ok:async()=>{await j.fala('naira','Então preciso dos três, na ordem. Domingo primeiro.');},x:async()=>{await j.fala('naira','Se cada um guardasse tudo, eu só precisaria do último. Olhe as etiquetas de novo.');}});
 await j.ordem('Devolver os arquivos','Coloque na ordem mais segura.',['Tirar o computador da rede','Avisar a equipe e guardar o registro do que houve','Limpar o computador atingido','Trazer de volta o backup completo','Trazer os incrementais, do mais antigo ao mais novo','Abrir alguns arquivos para conferir'],'Naira encaixa o disco de domingo. Uma barrinha verde começa a andar.');
 j.pista('Três discos','Backup completo no domingo e incrementais na segunda e na terça, guardados fora da rede.');
 await j.fala('caique','E não tinha ninguém vigiando a porta da rede?');
 await j.q('p16q5',{ok:async()=>{await j.fala('naira','Tinha. Mas quem abriu a porta por dentro foi você. Porteiro nenhum resolve isso sozinho.');}});
 await j.narra('Caíque ri, mas não muito. Ele ainda não contou nada a Iracema, e a luz do gabinete está acesa.');
 await j.humana('caique','Os arquivos vão voltar. Caíque esfrega os olhos e olha para a sala da delegada.','O que você diz?',[
  {t:'Vamos contar agora. Eu entro com você.',ef:{conf:5,ener:-2},m:'limpo',d:'Fui com Caíque contar a Iracema sobre o clique.',faz:async()=>{await j.fala('iracema','Obrigada por avisar cedo. Quem esconde é que me dá trabalho.');}},
  {t:'Descanse um pouco. Depois você conta.',ef:{conf:3,ener:3},m:'calma',d:'Mandei Caíque descansar antes de contar o que houve.',faz:async()=>{await j.narra('Ele apaga no sofá em dois minutos, com o crachá ainda no pescoço.');}}],'clique');
},
async j=>{
 await j.lugar('delegacia','noite','23:10');
 j.poe('eu',4.9,8,-90);j.poe('lucia',2.5,8.1,90);j.poe('igor',1.3,10,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('23:10','Perguntas no balcão','A professora e o aluno');
 await j.fala('lucia','Boa noite. Recebi a mesma fatura e não cliquei. Quero avisar os outros professores por e-mail.');
 await j.q('p16q6',{});
 await j.fala('lucia','São quarenta pessoas. Não quero mostrar o endereço de uma para a outra.');
 await j.q('p16q7',{ok:async()=>{await j.fala('lucia','Um “o” que esconde quarenta endereços. Vou ensinar isso na segunda.');}});
 await j.fala('igor','Professora, achei a página do governo sobre golpes. Mas vieram mil resultados.');
 await j.q('p16q8',{x:async()=>{await j.fala('igor','Continua vindo de todo lado. Eu queria só o site do governo.');}});
 await j.fala('igor','E isso tudo aí é coisa da deep web, não é? Coisa de crime.');
 await j.q('p16q9',{ok:async()=>{await j.fala('igor','Então eu uso a deep web para ver minhas notas. Vou contar isso na escola.');}});
 j.pista('A mesma fatura','A professora Lúcia recebeu o golpe também e avisou os colegas.');
},
async j=>{
 await j.lugar('delegacia','noite','01:30');
 j.poe('eu',10.7,2.5,-130);j.poe('otavio',9,.95,0,{senta:1});j.poe('naira',7.3,2.1,60);j.poe('caique',11.7,1.6,-100);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('01:30','O relatório das oito','Mesa de Otávio');
 await j.narra('A barrinha verde chegou ao fim. Os nomes dos arquivos voltaram a ser nomes. Falta o relatório, para as oito da manhã.');
 await j.fala('otavio','Primeiro, uma cópia no pendrive. Eu arrasto, mas tenho medo de o arquivo sumir daqui.');
 await j.q('p16q10',{});
 await j.fala('naira','A minha tabela não cabe na folha em pé. Só a página 5 precisa deitar.');
 await j.q('p16q11',{x:async()=>{await j.fala('naira','Agora deitou tudo. O relatório inteiro está dormindo.');}});
 await j.fala('caique','Todo mundo vai mexer no texto. Como eu sei quem mudou o quê?');
 await j.q('p16q12',{ok:async()=>{await j.fala('otavio','E assim eu descubro quem tira as minhas vírgulas.');}});
 await j.fala('naira','A planilha dos custos. Copiei a fórmula para baixo, e quero ter certeza do que ela virou.');
 await j.q('p16q13',{});
 await j.q('p16q14',{x:async()=>{await j.fala('naira','Quantos números há de verdade ali? Conte com o dedo.');}});
},
async j=>{
 await j.lugar('delegacia','manha','07:30');
 j.poe('eu',15.2,3,180);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('caique',13.8,3.2,140);j.poe('naira',16.8,3.6,-160);j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('07:30','Meia hora antes','Sala da delegada');
 await j.narra('O relatório está impresso, ainda morno. Iracema quer mostrar tudo em cinco slides.');
 await j.fala('iracema','Caíque, por que o texto entra girando? Isso é uma reunião, não um circo.');
 await j.q('p16q15',{ok:async()=>{await j.fala('caique','Tirei a animação. Deixei só a transição, bem quietinha.');}});
 await j.fala('naira','Última coisa. Quero receber o arquivo de um jeito que só eu consiga abrir.');
 await j.q('p16q16',{x:async()=>{await j.fala('naira','Pense em um cadeado. Todo mundo pode fechar. Só eu tenho a chave que abre.');}});
 await j.narra('Às oito em ponto, o relatório está na mesa. Na tela de Caíque há um papel colado: “Fatura? Eu nem tenho conta nesse banco.”');
 j.decide(j.certa('p16q1','p16q2')?'Reconheci o golpe pelo que ele fazia, não pelo nome bonito.':'Anotei a diferença entre os golpes para não confundir de novo.');
 j.fim('Os arquivos voltaram pelo backup, sem pagar nada. O relatório foi entregue às oito.');
}]};
