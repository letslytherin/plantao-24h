/* Extra 11: O livro de Seu Nestor (Informática). Fora da história dos doze. */
PLANTOES[23]={n:23,extra:1,nome:'O livro de Seu Nestor',questoes:Array.from({length:15},(x,i)=>'p23q'+(i+1)),
resumo:'Seu Nestor escreveu as histórias da rua por três anos. Hoje o computador engoliu o livro. O lançamento é às sete.',
mudou:m=>[{ler:'Seu Nestor leu a primeira página em voz alta. A voz falhou só no nome da rua.',igor:'Igor leu a primeira página. Seu Nestor mexia os lábios junto, sem som.'}[m.nestor]||''].filter(Boolean),
fontes:[{caso:'O livro de Seu Nestor',rot:'comum',txt:'Muita gente acha que perdeu um arquivo que só mudou de pasta. Seu Nestor, o livro e a rua são inventados.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','manha','09:10');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('nestor',2.5,8.1,90);j.poe('igor',3,9.6,70);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão extra 11','O livro de Seu Nestor','Balcão da delegacia. Nove e dez.');
 await j.fala('nestor','Quero registrar um furto. O computador levou o meu livro. Três anos de trabalho.');
 await j.fala('igor','Seu Nestor, computador não leva. Às vezes a gente é que manda embora sem querer.');
 await j.narra('Nestor põe um computador velho no balcão, embrulhado numa toalha de mesa.');
 await j.q('p23q1',{ok:async()=>{await j.fala('nestor','Então eu apertei uma tecla a mais. Aí ele não perguntou de novo.');},x:async()=>{await j.fala('igor','O Shift pula a Lixeira. Mas pode haver cópia em outro lugar.');}});
 await j.fala('igor','O senhor usava o editor pelo navegador, lembra? Eu mesmo mostrei.');
 await j.q('p23q14',{ok:async()=>{await j.fala('igor','Então a cópia mora no serviço, e não só aqui.');}});
 j.decide('Não registrei furto antes de procurar o arquivo.');
 j.pista('Uma cópia na nuvem','Nestor escrevia pelo navegador. Pode haver uma versão guardada no serviço.');
},
async j=>{
 await j.lugar('delegacia','manha','10:00');
 j.poe('eu',9,6.4,180);j.poe('igor',8,8.4,150);j.poe('nestor',10.4,7.6,-150);j.poe('caique',12.4,10.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('10:00','O arquivo voltou','Mas voltou bagunçado');
 await j.narra('O livro está lá, inteiro. Mas as letras são minúsculas, e a tela parece de outro tamanho.');
 await j.q('p23q2',{ok:async()=>{await j.fala('nestor','Agora eu enxergo. Antes parecia bula de remédio.');}});
 await j.fala('nestor','Eu fiz os títulos em letra bem grande. E o índice não aparece de jeito nenhum.');
 await j.q('p23q3',{x:async()=>{await j.fala('igor','Para o senhor, é título. Para o Word, é só uma frase que grita.');}});
 await j.fala('caique','E o nome da rua está em cima da capa. Capa não leva cabeçalho, leva?');
 await j.q('p23q4',{});
 await j.fala('nestor','No fim há uma tabela com os moradores antigos. Três folhas. Na segunda, eu já não sei qual coluna é qual.');
 await j.q('p23q5',{ok:async()=>{await j.fala('nestor','Ah! Agora cada folha se apresenta sozinha.');}});
 j.pista('O livro','Recuperado, com sumário, capa limpa e tabela legível.');
},
async j=>{
 await j.lugar('delegacia','tarde','13:30');
 j.poe('eu',9,3.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('lucia',7.4,2.5,50);j.poe('caique',10.8,3,-140);j.poe('nestor',1.3,10,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('13:30','A lista de convidados','Uma planilha de duzentas linhas');
 await j.fala('lucia','A rua mudou de nome, e a lista tem o nome velho em duzentas linhas. Eu não vou digitar tudo.');
 await j.q('p23q6',{ok:async()=>{await j.fala('lucia','Rua do Farol. Duzentas vezes, em um segundo.');}});
 await j.fala('caique','Eu pus em ordem alfabética! Só que agora Dona Zuleide tem o telefone do padeiro.');
 await j.q('p23q8',{x:async()=>{await j.fala('otavio','Ctrl + Z, rapaz. Depois ordene as duas colunas juntas.');}});
 await j.q('p23q7',{ok:async()=>{await j.fala('lucia','Três reais o exemplar. Ele quase doou o livro.');}});
 await j.fala('otavio','Os meses estão em pé. Na folha, só cabem deitados.');
 await j.q('p23q9',{});
 await j.fala('lucia','Fiz uma pesquisa com os leitores: conto, crônica, poesia e receita.');
 await j.q('p23q10',{ok:async()=>{await j.fala('nestor','Receita ganhou? Eu escrevi um livro inteiro, e a receita ganhou?');}});
 j.pista('A lista','Duzentos convidados, cada um com o telefone certo.');
},
async j=>{
 await j.lugar('delegacia','tarde','16:00');
 j.poe('eu',9,6.4,180);j.poe('igor',8,8.4,150);j.poe('nestor',10.4,7.6,-150);j.poe('naira',12.4,10.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('16:00','Quarenta slides','Três horas para o lançamento');
 await j.fala('igor','Falta pôr o farol no canto de todos os slides. São quarenta. Vou começar pelo primeiro.');
 await j.q('p23q11',{ok:async()=>{await j.fala('igor','Um só. Eu ia fazer quarenta.');},x:async()=>{await j.fala('naira','Existe um slide que manda nos outros. Procure por ele.');}});
 await j.fala('nestor','A história do circo tem de vir antes da enchente. Está ao contrário.');
 await j.q('p23q12',{});
 await j.fala('igor','Usei o computador daqui em janela anônima, para não deixar rastro. Ninguém fica sabendo, não é?');
 await j.q('p23q13',{ok:async()=>{await j.fala('naira','A rede sabe. E a foto do circo ficou na pasta Downloads.');}});
 await j.fala('otavio','E a página dos avisos internos não abre na casa dele. Nem deve.');
 await j.q('p23q15',{});
 j.decide(j.certa('p23q1','p23q14')?'Achei a cópia do livro pensando em onde ele tinha sido escrito.':'O livro estava guardado no serviço em que foi escrito.');
},
async j=>{
 await j.lugar('praca','noite','19:00',{seco:1});
 j.poe('eu',-1.6,3.4,-140);j.poe('igor',-.4,3.6,-150);j.poe('nestor',-3,1.2,40);j.poe('lucia',-2.8,3.9,120);j.poe('zuleide',.2,2.7,-110);j.poe('beto',.9,3.9,-110);
 await j.titulo('19:00','O lançamento','Praça da Maré Alta');
 await j.narra('Um lençol esticado entre dois postes. Cadeiras de três casas diferentes. O farol aparece no canto de cada imagem.');
 await j.humana('nestor','Chegou a hora de ler a primeira página. Nestor segura o livro com as duas mãos, e elas tremem.','O que você diz?',[
  {t:'Leia no seu tempo. Ninguém tem pressa.',ef:{conf:5},m:'ler',d:'Disse a Seu Nestor que lesse no tempo dele.',faz:async()=>{await j.narra('Ele tira os óculos, limpa, põe de novo. E lê.');}},
  {t:'Quer que Igor leia por você?',ef:{conf:5},m:'igor',d:'Ofereci que Igor lesse a primeira página.',faz:async()=>{await j.narra('Nestor entrega o livro ao rapaz e fica de pé ao lado dele.');}}],'nestor');
 await j.fala('zuleide','A minha tapioca está na página doze! E ele escreveu que é pouca.');
 await j.fala('nestor','Escrevi que acaba cedo. É elogio.');
 j.fim('O livro nunca foi furtado. Há uma cópia na nuvem, uma no pendrive e duzentas nas casas da rua.');
}]};
