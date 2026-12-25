/* Extra 1: O ofício que ninguém entendeu (Português). Fora da história dos doze. */
PLANTOES[13]={n:13,extra:1,nome:'O ofício que ninguém entendeu',questoes:Array.from({length:14},(x,i)=>'p13q'+(i+1)),
resumo:'O carrinho de tapioca de dona Zuleide sumiu na chuva. A câmera viu, mas o pedido da delegacia voltou: ninguém entendeu o texto.',
mudou:m=>[{junto:'Caíque escreveu o segundo ofício sozinho. Mostrou antes de mandar, por gosto.',refez:'O ofício ficou bom. Caíque guardou uma cópia para aprender com ela.'}[m.caique]||''].filter(Boolean),
fontes:[{caso:'O ofício que ninguém entendeu',rot:'comum',txt:'Um pedido confuso volta sem resposta, e a imagem da câmera tem prazo para ser apagada. A praça, a central e o carrinho são inventados.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','noite','20:10');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('zuleide',2.5,8.1,90);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão extra 1','O ofício que ninguém entendeu','Balcão da delegacia. Oito e dez da noite.');
 await j.fala('zuleide','Meu carrinho sumiu, {nome}. Fui me abrigar da chuva e, quando voltei, só tinha a poça.');
 await j.fala('caique','Eu já pedi as imagens da câmera! Mandei o texto para a central de trânsito faz uma hora.');
 await j.narra('Ele vira a tela, orgulhoso. A resposta da central tem uma linha: “Não entendemos o pedido. As imagens são apagadas à meia-noite.”');
 await j.fala('caique','Como assim, não entenderam? Eu escrevi “com o mais elevado respeito” duas vezes.');
 await j.q('p13q1',{ok:async()=>{await j.fala('caique','Só isso? Uma linha? A minha tinha onze.');await j.fala('otavio','E a sua não dizia o dia.');},x:async()=>{await j.fala('otavio','Faça de conta que eu sou da central e li isso aí. Qual câmera eu abro? Que dia? Que horas?');}});
 await j.fala('caique','E o nome do documento? Aprendi que, entre setores, é memorando.');
 await j.q('p13q2',{ok:async()=>{await j.fala('otavio','Um nome a menos para errar. Gostei dessa edição.');},x:async()=>{await j.fala('otavio','Isso era antes. Eu ainda tenho o manual velho, para segurar a porta.');}});
 await j.fala('otavio','Já que está no assunto: a doutora pediu um ofício para o chefe da Polícia Civil. Como termina?');
 await j.q('p13q3',{x:async()=>{await j.fala('otavio','São só dois fechos. Pense em quem está acima.');}});
 j.decide(j.certa('p13q1')?'Troquei onze linhas de cerimônia por uma que dizia tudo.':'Quase mandei outro pedido que ninguém ia entender.');
},
async j=>{
 await j.lugar('delegacia','noite','20:50');
 j.poe('eu',9,3.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',7.6,2.4,60);j.poe('zuleide',1.3,10,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('20:50','Letra por letra','Mesa de Otávio');
 await j.narra('Otávio liga a impressora, que tosse. Falta conferir o tratamento e a data.');
 await j.fala('caique','No fim eu pus “Vossa Senhoria”. Aí o verbo travou.');
 await j.q('p13q4',{ok:async()=>{await j.fala('caique','Então ela é importante, mas conjuga como você. Entendi.');}});
 await j.q('p13q5',{x:async()=>{await j.fala('otavio','São quatro coisinhas. Nenhuma derruba o ofício. Todas derrubam a questão.');}});
 await j.narra('Agora vem o relato de Zuleide. Ela falou, Caíque digitou: “O cadeado estava fechado; no entanto, o carrinho sumiu.”');
 await j.fala('caique','Já usei “no entanto” três vezes. O que eu ponho no lugar?');
 await j.q('p13q6',{ok:async()=>{await j.fala('zuleide','Pode ser “mas” também, meu filho. Eu falei “mas”.');}});
 await j.humana('caique','O ofício está quase pronto. Caíque olha para o teclado e depois para você. São nove horas. As imagens somem à meia-noite.','O que você faz?',[
  {t:'Deixo Caíque terminar e fico ao lado.',ef:{conf:5,ener:-3},m:'junto',d:'Deixei Caíque terminar o ofício, comigo ao lado.',faz:async()=>{await j.narra('Ele digita devagar. Apaga uma palavra bonita sem que você peça.');}},
  {t:'Eu mesm{o|a|e} termino, para ganhar tempo.',ef:{prova:3},m:'refez',d:'Terminei o ofício para ganhar tempo.',faz:async()=>{await j.narra('Você termina em quatro minutos. Caíque lê por cima do seu ombro e não diz nada.');}}],'caique');
 await j.ordem('As partes do ofício','Coloque na ordem em que aparecem na página, de cima para baixo.',['Cabeçalho com o nome do órgão','Número do ofício','Local e data','Para quem vai','Assunto','Texto','Fecho e nome de quem assina'],'Otávio lê de cima a baixo e não corrige nada. É o maior elogio dele.');
 j.pista('Ofício enviado','Câmera 4, dia 4 de maio, das 18h às 20h. Saiu às 21:05.');
},
async j=>{
 await j.lugar('praca','noite','21:40');
 j.poe('eu',-1.6,3.4,-140);j.poe('jurandir',-.4,3.6,-150);j.poe('nestor',-3,1.2,40);
 await j.titulo('21:40','A praça vazia','Praça da Maré Alta');
 await j.fala('jurandir','Enquanto a central procura, a gente pergunta. Anote do jeito que a pessoa falou.');
 await j.explora('Procure sinais do carrinho',[
  {id:'marca',em:[.2,2.7],alt:1.2,rot:'Marcas de roda',faz:async()=>{await j.narra('Dois riscos finos no barro, um ao lado do outro. Vão na direção da rua da oficina.');j.pista('Marcas de roda','Dois riscos no barro, na direção da oficina.');j.ef({prova:3});}},
  {id:'nes',npc:'nestor',rot:'Seu Nestor',faz:async()=>{await j.fala('nestor','Chovia muito, mas eu vi. Alguém de capa amarela, empurrando. Achei que fosse a própria Zuleide.');j.pista('Capa amarela','Seu Nestor viu alguém de capa amarela empurrando o carrinho.');j.ef({prova:3});}}]);
 await j.fala('jurandir','Escrevi “apesar da chuva, ele viu”. Está certo? Meu neto diz que eu repito muito “apesar”.');
 await j.q('p13q7',{x:async()=>{await j.fala('jurandir','Assim parece que a chuva fez o homem enxergar. Leia em voz alta.');}});
 await j.q('p13q8',{ok:async()=>{await j.fala('jurandir','Trinta anos escrevendo “haviam”. Ninguém nunca me avisou.');}});
 await j.narra('O celular vibra. É a central: “A central enviará as imagens até as 22h30.”');
 await j.fala('jurandir','Ponha no relatório. Mas comece pelas imagens, que é o que importa.');
 await j.q('p13q9',{x:async()=>{await j.fala('jurandir','Cuidado com o tempo do verbo. Elas ainda não chegaram.');}});
 await j.fala('nestor','Os guardas, que estavam na praça, me ajudaram a atravessar. Escreva isso também, são gente boa.');
 await j.q('p13q10',{x:async()=>{await j.fala('jurandir','Uma vírgula, e meia dúzia de guardas muda de lugar.');}});
},
async j=>{
 await j.lugar('delegacia','noite','22:30');
 j.poe('eu',9,6.4,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',12.4,10.2,180);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',11.4,5,180);j.poe('zuleide',1.3,10,0,{senta:1});
 await j.titulo('22:30','A câmera 4','As imagens chegaram');
 await j.narra('Na tela, a praça embaçada. Uma capa amarela atravessa o quadro empurrando o carrinho. Junto do vídeo, veio um texto da central.');
 await j.q('p13q13',{ok:async()=>{await j.fala('iracema','Isso. “Alguém”. Se você escrevesse “o ladrão”, eu devolvia o papel.');},x:async()=>{await j.fala('iracema','Onde está escrito isso? Mostre com o dedo. O papel só diz o que diz.');}});
 await j.fala('iracema','E seu Nestor? As imagens corroboram o que ele falou?');
 await j.q('p13q12',{});
 await j.fala('caique','No relatório: “Como informou o vigia, o portão estava aberto.” Esse “como” é de causa, não é?');
 await j.q('p13q11',{x:async()=>{await j.fala('iracema','Troque a palavra e leia. O ouvido resolve metade da gramática.');}});
 j.decide(j.certa('p13q13')?'Escrevi só o que a imagem mostrava, sem chamar ninguém de ladrão.':'Quase escrevi uma conclusão que a imagem não mostrava.');
},
async j=>{
 await j.lugar('praca','manha','07:20',{seco:1});
 j.poe('eu',-1.6,3.4,-140);j.poe('caique',-2.8,3.9,120);j.poe('zuleide',.2,2.7,-110);j.poe('beto',.9,3.9,-110);
 await j.titulo('07:20','Café da manhã','A praça, sem chuva');
 await j.narra('A capa amarela está dobrada no braço de Beto, o mecânico de bicicletas. O carrinho está ao lado dele, seco e com uma roda nova.');
 await j.fala('beto','A água estava subindo e o carrinho ia descer a ladeira. Levei para a oficina. Deixei um bilhete no banco.');
 await j.narra('O bilhete ainda está lá, grudado na madeira. A chuva apagou tudo, menos a palavra “carrinho”.');
 await j.fala('zuleide','Quarenta anos de praça e nunca me consertaram uma roda. Sentem. Hoje é por minha conta.');
 await j.fala('caique','Falta a última linha do relatório. Pus um acento no “a” e fiquei na dúvida.');
 await j.q('p13q14',{ok:async()=>{await j.fala('caique','Voltei ao parque, voltei à praça. Vou testar assim sempre.');}});
 await j.narra('Caíque lê o relatório inteiro em voz alta, entre uma tapioca e outra. Ninguém pede para ele repetir.');
 j.fim('O carrinho voltou para a praça com uma roda nova. O pedido claro chegou a tempo, antes de as imagens serem apagadas.');
}]};
