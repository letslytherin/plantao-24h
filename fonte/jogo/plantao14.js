/* Extra 2: Que dia foi isso? (lei penal no tempo e no espaço, princípios). Fora da história dos doze. */
PLANTOES[14]={n:14,extra:1,nome:'Que dia foi isso?',questoes:Array.from({length:14},(x,i)=>'p14q'+(i+1)),
resumo:'Uma goteira molhou o arquivo. Ao salvar as pastas, a equipe descobre que a resposta de cada caso depende de uma data.',
mudou:m=>[{contou:'Jurandir soube que a pasta dele estava errada e corrigiu com a própria letra.',calou:'A pasta foi corrigida. Jurandir percebeu a letra diferente e não perguntou.'}[m.pasta]||''].filter(Boolean),
fontes:[{caso:'As pastas molhadas',rot:'comum',txt:'As pastas, as pessoas e as leis “novas” deste plantão são inventadas para treino. As regras sobre qual lei vale são as do Código Penal e da Constituição.'},
{caso:'O troco do guichê',rot:'real',txt:'Súmula 599 do STJ: o princípio da insignificância não se aplica aos crimes contra a administração pública. O guichê e o servidor são inventados.',link:'https://scon.stj.jus.br/docs_internet/jurisprudencia/tematica/download/SU/Verbetes/VerbetesSTJ.pdf'}],
cenas:[
async j=>{
 await j.lugar('delegacia','noite','19:30');
 j.poe('eu',15.2,3,180);j.poe('livia',13.8,3.2,140);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});j.poe('caique',12.4,10.2,180);
 await j.titulo('Plantão extra 2','Que dia foi isso?','Sala da delegada. A goteira venceu o balde.');
 await j.fala('iracema','A água entrou no arquivo. Salvamos as pastas, mas a doutora Lívia precisa saber qual lei vale em cada uma.');
 await j.fala('livia','Eu só faço uma pergunta para cada pasta: que dia foi isso? Vamos treinar com leis inventadas.');
 await j.q('p14q1',{ok:async()=>{await j.fala('livia','Isso. Ninguém pode ser cobrado por uma regra que ainda não existia.');},x:async()=>{await j.fala('livia','Imagine uma multa por algo que só foi proibido na semana seguinte. Parece justo?');}});
 await j.fala('livia','Segunda pasta. O homem está cumprindo pena, e a lei nova diz que aquilo não é mais crime.');
 await j.q('p14q2',{x:async()=>{await j.fala('livia','Se não é mais crime, por que ele continuaria preso? Já o prejuízo da vítima é outra conversa.');}});
 await j.fala('iracema','E se continua sendo crime, mas a pena ficou menor?');
 await j.q('p14q3',{});
 j.decide(j.certa('p14q1','p14q3')?'Separei as pastas por uma pergunta: a lei nova ajuda ou piora?':'Confundi quando a lei nova volta no tempo. Anotei para rever.');
},
async j=>{
 await j.lugar('delegacia','noite','20:40');
 j.poe('eu',16.9,13.4,180);j.poe('naira',16.9,11.42,0);j.poe('livia',17.45,13.9,-150);j.poe('jurandir',15.4,12.8,110);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('20:40','Papel no varal','Bancada de Naira');
 await j.narra('Naira estendeu um barbante. As folhas secam em fila, presas com pregadores. O cheiro é de chuva e cola velha.');
 await j.fala('naira','Esta aqui fala de uma lei que durou três meses. Já acabou. Jogo fora?');
 await j.q('p14q4',{x:async()=>{await j.fala('livia','Se fosse assim, bastava esperar o prazo acabar. A lei temporária perderia a força no primeiro dia.');}});
 await j.fala('jurandir','Essa eu lembro. A carga ficou no depósito de fevereiro a junho. A lei mudou no meio.');
 await j.q('p14q5',{ok:async()=>{await j.fala('jurandir','Então ele atravessou a lei nova com a carga na mão. Podia ter parado, e não parou.');}});
 await j.fala('naira','O laudo deste golpe diz: mensagens na sexta, dinheiro na segunda. No sábado, o rapaz fez 18 anos.');
 await j.q('p14q6',{x:async()=>{await j.fala('livia','Na hora em que ele fez, quantos anos tinha? É só isso que o Código pergunta.');}});
 await j.narra('Na pasta seguinte, você reconhece a letra de Jurandir. A data do fato está trocada pela data da ocorrência. Ele está de costas, prendendo folhas.');
 await j.humana('jurandir','O erro é antigo e tem conserto: basta uma folha de correção. Jurandir ainda não viu que você viu.','O que você faz?',[
  {t:'Mostro a pasta para ele e corrigimos juntos.',ef:{conf:4,leg:2},m:'contou',d:'Mostrei a Jurandir a data trocada, e ele mesmo corrigiu.',faz:async()=>{await j.fala('jurandir','Olha só. Eu era novo e tinha pressa. Me dê a caneta.');}},
  {t:'Corrijo e ponho o meu nome na correção.',ef:{leg:3},m:'calou',d:'Corrigi a data trocada e assinei a correção, sem comentar com Jurandir.',faz:async()=>{await j.narra('Você escreve a data certa, assina e prende a folha no varal. O barbante balança.');}}],'pasta');
},
async j=>{
 await j.lugar('delegacia','noite','22:00');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('henrik',2.5,8.1,90);j.poe('livia',6.6,6.6,-120);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('22:00','O mundo no balcão','Henrik voltou, com um mapa');
 await j.fala('henrik','Boa noite. Meu primo mandou mensagem falsa... não, recebeu mensagem falsa! De outro país. O crime é de lá ou daqui?');
 await j.q('p14q7',{ok:async()=>{await j.fala('henrik','Dos dois! Crime com dois endereços. Vou contar para ele.');}});
 await j.fala('caique','E se for no meio do mar? Lá não é de ninguém.');
 await j.q('p14q8',{x:async()=>{await j.fala('livia','O mar pode não ter dono. O navio tem bandeira.');}});
 await j.fala('henrik','Última! Brasileiro faz crime no meu país e volta correndo para cá. Acabou o problema dele?');
 await j.q('p14q9',{x:async()=>{await j.fala('livia','A lei brasileira pode alcançar, mas pede algumas condições. Todas juntas.');}});
 await j.fala('caique','Doutora, uma dúvida boba. Quem é preso às onze da noite perde aquele dia?');
 await j.q('p14q10',{ok:async()=>{await j.fala('livia','Não é boba. Para quem está preso, um dia é um dia.');}});
 j.pista('Dois endereços','Lugar do crime: onde agiu e onde veio o resultado.');
},
async j=>{
 await j.lugar('delegacia','noite','23:50');
 j.poe('eu',9,6.4,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('livia',10.6,5.1,-140);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('caique',7.4,5,120);j.poe('iracema',12.2,5.1,-120);
 await j.titulo('23:50','Coisa pequena','As últimas quatro pastas');
 await j.narra('Sobraram quatro pastas finas. Na primeira, um homem levou um xampu de um mercado e foi absolvido.');
 await j.fala('jurandir','Absolvido? Mas ele levou. Está na câmera.');
 await j.q('p14q11',{ok:async()=>{await j.fala('jurandir','Então não é que ele não fez. É que não chegou a ser crime.');}});
 await j.fala('caique','Então tudo o que é barato pode?');
 await j.q('p14q12',{x:async()=>{await j.fala('livia','Preço é só o começo da conversa. São quatro perguntas, e todas precisam dar certo.');}});
 await j.fala('iracema','Agora esta. Quarenta reais do guichê de uma repartição. Quem ficou com o dinheiro foi o próprio servidor.');
 await j.q('p14q13',{ok:async()=>{await j.fala('iracema','Quarenta reais e a confiança de todo mundo que estava na fila.');}});
 await j.fala('otavio','A última é um recorte de jornal. “Governo quer criar crime amanhã cedo.” Pode?');
 await j.q('p14q14',{x:async()=>{await j.fala('livia','A pressa não muda quem pode fazer a lei. Nem faz a lei andar para trás.');}});
 await j.ordem('Que lei vale?','Coloque as perguntas na ordem em que você vai usá-las na prova.',['Em que dia a pessoa agiu?','Que lei valia nesse dia?','Veio uma lei nova depois?','A nova ajuda ou piora?','Se ajuda, volta. Se piora, não volta.'],'Lívia copia as cinco perguntas na capa da última pasta.');
 await j.narra('A goteira para. Ninguém comenta, para não dar azar. No varal, a última folha já não pinga.');
 j.decide('Terminei as pastas molhadas com a mesma pergunta do começo: que dia foi isso?');
 j.fim('As pastas secaram, e cada uma ganhou uma folha com a data do fato bem à vista.');
}]};
