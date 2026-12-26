/* Plantão 10: A rede do galpão. Marcas: 'bar' (ok/x, pesa no final), 'ivone' (escolha: promessa volta no P12), 'caio'. */
PLANTOES[10]={n:10,nome:'A rede do galpão',questoes:['p10q1','p10q2','p10q3','p10q4','p10q5','p10q6','p10q7','p10q8','p10q9','p10q10'],mural:'p10m1',
resumo:'O quadro da sala está cheio de fios. Todos levam ao mesmo portão. Falta escolher as ferramentas certas.',
mudou:m=>[m.bar==='ok'?'O grupo do galpão foi observado do jeito certo, com aviso e ordem do juiz.':'O que foi ouvido no bar não vale. Aquela parte da investigação caiu.',{prometi:'Prometi a Ivone que nada ia acontecer com ela.',certo:'Disse a Ivone só o que eu podia garantir.',passo:'Ivone tem um telefone que atende de madrugada: o meu.'}[m.ivone]||'',m.caio==='ok'?'Caio não foi tratado como traficante sem prova.':'Caio passou horas tratado como traficante por causa do peso.'].filter(Boolean),
fontes:[
{caso:'Ficar amigo deles',rot:'real',txt:'STF, HC 147.837, 2ª Turma, julgado em 26/2/2019. Um policial ganhou a confiança de um grupo e colheu provas sem ordem do juiz. Era infiltração ilegal, e a prova foi anulada. O caso real não envolvia carga nem galpão.',link:FL.infil},
{caso:'A escuta que se renova',rot:'real',txt:'STF, RE 625.263, Tema 661, 2022. A escuta pode ser renovada mais de uma vez, com motivo concreto em cada decisão.',link:FL.escuta},
{caso:'Trinta gramas',rot:'real',txt:'STF, RE 635.659, Tema 506, julgado em 26/6/2024. Até 40 gramas de maconha, presume-se uso, e a presunção pode cair. Caio é inventado.',link:FL.maconha},
{caso:'Quem escreveu a carta',rot:'comum',txt:'Alguém que ajudou um grupo por medo decide contar o que sabe, com defesa e dentro da lei.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','manha','08:15');
 j.poe('eu',15.6,8.2,60);j.poe('iracema',17.2,7.6,-60);j.poe('naira',15.4,9.8,60);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('caique',14.2,9.9,70);j.poe('otavio',9,.95,0,{senta:1});
 await j.titulo('Plantão 10','A rede do galpão','Sala da equipe. Sem Wagner.');
 await j.narra('Caíque prendeu fotos e papéis no quadro e ligou tudo com linha de costura azul. No meio, o portão da rua do Farol.');
 await j.explora('Leia o quadro com a equipe',[
  {id:'qua',em:[17,8.8],alt:1.6,rot:'Quadro',faz:async()=>{await j.narra('A carta sem nome. A cápsula. A foto do portão. As caixas da travessa. O depósito para Wagner. Cinco papéis que nasceram longe um do outro.');j.pista('O quadro','Todas as pistas levam ao galpão da rua do Farol.');}},
  {id:'nai',npc:'naira',rot:'Naira',faz:async()=>{await j.fala('naira','Quatro papéis com nome: Baltazar manda. Um motorista leva. Leandro e outros vendem. E alguém recebe o dinheiro. Só não sei quem está nesta quarta foto.');await j.narra('A quarta foto é uma folha branca com um ponto de interrogação.');}},
  {id:'jur',npc:'jurandir',rot:'Jurandir',livre:1,faz:async()=>{await j.fala('jurandir','Wagner colava as fotos tortas. Eu reclamava todo dia. Hoje estão retas, e eu não gostei.');}}]);
 await j.fala('iracema','Antes de escolher ferramenta, a gente dá o nome certo. O que é isto aqui?');
 await j.q('p10q1',{ok:async()=>{await j.fala('iracema','Quatro, com tarefas. Então a Lei 12.850 abre as portas dela.');},x:async()=>{await j.fala('naira','Conte de novo comigo. Manda, leva, vende, recebe.');}});
 await j.fala('caique','E a lei deste ano, a das facções? Não serve?');
 await j.q('p10q2',{ok:async()=>{await j.fala('iracema','Três, mas com domínio pela força. Aqui, por enquanto, ninguém manda no bairro. Não vou pôr no papel uma palavra maior do que a prova.');},x:async()=>{await j.fala('iracema','A conta mudou em março. Leia o parágrafo segundo. E repare: não basta contar gente, tem de haver domínio pela força.');}});
 await j.fala('jurandir','E se fossem só três, sem dono de rua, combinando furto na esquina?');
 await j.q('p10q3',{ok:async()=>{await j.fala('jurandir','A velha associação. Essa eu prendia no século passado, com outro nome: quadrilha.');},x:async()=>{await j.fala('jurandir','Essa é do meu tempo. Chamava quadrilha, e pedia mais de três. Hoje, três já bastam.');}});
},
async j=>{
 await j.lugar('farol','tarde','16:30');
 j.poe('eu',5.2,3.2,-150);j.poe('jurandir',6.6,3.3,-140);j.poe('baltazar',-2.6,1,40);j.poe('fig3',-4.2,1.2,60);j.poe('iara',4.8,.4,20);j.poe('nestor',10,2.6,-90,{rotina:[[10,2.6],[8.6,1.6],[11,3.6]]});
 await j.titulo('16:30','A mesa do bar','Caso principal');
 await j.narra('Toda tarde, Baltazar e os outros bebem no bar ao lado do galpão. Falam alto. Sobra sempre uma cadeira.');
 await j.fala('jurandir','Eu tenho cara de quem bebe nesse bar. Sento, pago uma rodada, digo que sou caminhoneiro. Em duas semanas, estou no churrasco deles. E anoto tudo.');
 await j.narra('A ideia é boa. Este é o problema dela.');
 await j.q('p10q6',{ok:async()=>{await j.fala('eu','Se você sentar ali fingindo ser outra pessoa, a gente precisa do juiz antes. Sem isso, cada frase que você ouvir vai para o lixo.');await j.fala('jurandir','Então a gente só olha. Da calçada, como gente normal que não tem o que fazer.');await j.narra('Vocês olham. Iara, da oficina, traz dois cafés sem perguntar nada. Um caminhão branco para, e o motorista entra pelos fundos.');j.pista('O caminhão das quatro e meia','Visto da rua. Placa anotada.');j.ef({prova:4});},
  x:async()=>{await j.narra('Jurandir senta à mesa. Em duas horas, ri com eles. Volta com um guardanapo cheio de nomes, datas e uma confissão inteira.');await j.fala('jurandir','Ouro puro, {nome}. Ouro.');await j.narra('Iracema lê o guardanapo de pé. Depois dobra e põe num envelope. Por fora, escreve: “Não usar”.');await j.fala('iracema','Eles contaram isso a um caminhoneiro que não existe. O juiz não sabia. Tudo o que está aqui, e tudo o que vier daqui, eu perdi.');}},{ok:{leg:10,prova:7,conf:4},x:{leg:-16,prova:-16,conf:-6},marca:'bar',dOk:'Não deixei a investigação virar infiltração sem ordem do juiz.',dX:'Deixei Jurandir se infiltrar no bar sem ordem do juiz.'});
 await j.fala('jurandir',j.m('bar')==='ok'?'Trinta e um anos e eu ainda quero resolver na conversa. Obrigado por ser chat{o|a|e}.':'Fui eu que propus. Vou escrever que fui eu.');
},
async j=>{
 await j.lugar('delegacia','noite','19:00');
 j.poe('eu',15.2,3,180);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('amaro',21,8.1,0,{senta:1});j.poe('naira',16.9,11.42,0);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('caique',12.4,10.2,180);
 await j.titulo('19:00','Cada ferramenta tem uma chave','Sala da delegada');
 await j.fala('caique','E a escuta? Agora pode? No segundo plantão, a senhora disse que era cedo.');
 await j.fala('iracema','Era cedo. Me diga o que faria ser proibido ainda hoje.');
 await j.q('p10q9',{ok:async()=>{await j.fala('iracema','Já olhamos a rua, os papéis e o banco. Eles só combinam a hora por telefone. Agora eu posso escrever que não há outro meio.');},x:async()=>{await j.fala('iracema','Leia o pedido como se você fosse o juiz. A primeira pergunta dele é: não dava para descobrir de outro jeito?');}});
 await j.fala('otavio','São quinze dias. E se, no décimo quarto, eles ainda não tiverem dito nada que preste?');
 await j.q('p10q10',{ok:async()=>{await j.fala('otavio','Cada pedido com o motivo daquele dia. Nada de copiar e colar. Já risquei o modelo pronto.');},x:async()=>{await j.fala('otavio','A renovação existe. O que não existe é renovação sem explicação.');}});
 await j.explora('Alguém pediu para falar só pessoalmente',[
  {id:'ama',npc:'amaro',rot:'Amaro',faz:async()=>{
   await j.fala('amaro','Eu sou o vigia. Saí do hospital faz tempo. Demorei a vir porque liguei antes, e quem atendeu me disse para esquecer. Um tal de Wagner.');
   await j.fala('amaro','Quem atirou foi o motorista, de susto. Eu tinha visto a carga e disse que ia embora. O doutor Heitor estava lá. Viu tudo. Mandou lavar o chão.');
   await j.narra('Ele conta sem raiva. Só pede que escrevam direito o nome dele, com um “m” só.');
   j.pista('O que Amaro viu','O motorista atirou. Heitor estava presente e mandou limpar.');j.ef({prova:5});}},
  {id:'nai',npc:'naira',rot:'Naira',livre:1,faz:async()=>{await j.fala('naira',j.antes(3,'capsula')==='x'?'A cápsula ainda fala, com aquele pedaço sem dono na história dela. Vou ter de explicar isso no fórum.':'A cápsula está inteira, do chão da rua até a minha mesa. Se a arma aparecer, elas vão se reconhecer.');}},
  ...j.livres()]);
 await j.fala('iracema','Amanhã de madrugada sai uma carga. Se a gente parar o caminhão no portão, pega um motorista. Se esperar, vê quem recebe.');
 await j.q('p10q7',{ok:async()=>{await j.fala('iracema','Otávio, comunique ao juiz agora. Depois a gente espera. Esperar também é trabalho.');},x:async()=>{await j.fala('iracema','Esperar pode. Esperar escondido do juiz, não. O aviso vem antes.');}});
},
async j=>{
 await j.lugar('delegacia','noite','21:20');
 j.poe('eu',4.9,8,-90);j.poe('caio',1.3,10,0,{senta:1});j.poe('pmdan',2.4,6.7,70);j.poe('nelio',4.6,6.4,-100);j.poe('caique',4.9,9.4,-90);j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('21:20','Trinta gramas','Primeira ocorrência');
 await j.fala('pmdan','Estava num banco da praça. Trinta gramas de maconha, num potinho. Sem balança, sem dinheiro. Não correu.');
 await j.fala('nelio','Trinta gramas é coisa de quem vende. Pode fazer o flagrante de tráfico.');
 await j.fala('caio','Eu compro para o mês, para não ter que ir lá toda semana. Eu sei que é errado. Vão ligar para o meu trabalho?');
 await j.q('p10q5',{ok:async()=>{await j.narra('A droga vai para o envelope, com lacre. Caio assina o termo e fica sabendo que ainda vai ter de ir ao Juizado. Ninguém liga para o trabalho dele.');},
  x:async()=>{await j.narra('Caio passa três horas no banco, ouvindo a palavra “traficante” na porta ao lado. É Iracema quem lê o caso e balança a cabeça.');await j.fala('iracema','Cadê a balança? Cadê a venda? Me mostrem alguma coisa além do peso.');}},{ok:{leg:6,prova:2,conf:4},x:{leg:-9,prova:-3,conf:-7},marca:'caio'});
 await j.fala('nelio','E o amigo que estava com ele? Dois juntos já não é associação para o tráfico?');
 await j.q('p10q4',{ok:async()=>{await j.fala('eu','O número bate. O resto, não: precisam se unir para traficar, e de um jeito que dure. Dois amigos num banco são dois amigos num banco.');},x:async()=>{await j.fala('caique','Nélio, a conta desse artigo é outra. Mas, mesmo com o número certo, cadê o tráfico?');}});
 await j.narra('Caio pega o guarda-chuva errado na saída e volta para destrocar. Era o de Otávio.');
 j.decide(j.m('caio')==='ok'?'Tratei o caso de Caio como uso, porque não havia sinal de venda.':'Chamei Caio de traficante só pelo peso.');
},
async j=>{
 await j.lugar('delegacia','noite','23:40');
 j.poe('eu',2.8,11.9,-150);j.poe('ivone',1.05,13,90,{senta:1});j.poe('livia',4.55,13,-90,{senta:1});j.poe('iracema',5.2,11.6,-110);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',12.4,10.2,180);
 await j.titulo('23:40','Quem escreveu a carta','Segunda ocorrência');
 await j.narra('A costureira da rua do Farol está no sofá, com uma sacola de pano no colo. Ao lado dela, uma defensora pública que veio de sandália e capa de chuva.');
 await j.fala('ivone','Fui eu. A carta. Escrevi com a mão esquerda, para ninguém conhecer a letra. Costurei o envelope porque estava sem cola.');
 if(j.antes(2,'fio')==='viu')await j.narra('Linha azul. Você sabia desde o segundo plantão, e deixou que ela contasse quando quisesse.');
 await j.fala('ivone','Eles me pagavam para trocar as etiquetas das caixas. Eu costurava as novas. No começo, achei que era conserto. Depois eu soube, e continuei. Tenho medo deles. E tenho medo de vocês.');
 await j.fala('livia','Lívia, da Defensoria. Dona Ivone quer falar. Mas ela também pode ser investigada. Então vamos conversar sobre acordo, com tudo no lugar.');
 await j.q('p10q8',{ok:async()=>{await j.fala('livia','Isso. Nós aqui, o Ministério Público é ouvido, e o juiz só aparece no fim, para conferir. Podemos começar.');},x:async()=>{await j.fala('livia','Não. Quem vai julgar não pode sentar nesta mesa. Está no parágrafo sexto. Vamos pôr cada um na sua cadeira.');}});
 await j.narra('Ela fala por uma hora. Da sacola, tira um retalho com seis etiquetas costuradas, uma de cada mês. Guardou sem saber para quê.');
 j.pista('As etiquetas de Ivone','Seis etiquetas trocadas, com data. Entregues com defensora, por escrito.');j.ef({prova:7});
 await j.humana('ivone','“E se eles descobrirem que fui eu? Você garante que não vai acontecer nada comigo?”','O que você responde?',[
  {t:'“Eu garanto. Nada vai acontecer com a senhora.”',ef:{conf:6},m:'prometi',d:'Prometi a Ivone que nada ia acontecer com ela.',faz:async()=>{await j.narra('Ela chora de alívio. Lívia olha para você por cima dos óculos. Não corrige. Só olha.');}},
  {t:'“Isso eu não posso garantir. Posso dizer o que vamos fazer.”',ef:{conf:3},m:'certo',d:'Disse a Ivone só o que eu podia garantir.',faz:async()=>{await j.narra('Você conta nos dedos: sigilo do acordo, pedido de proteção, um número para ligar, a ronda da cabo Dandara. Quatro dedos. Ela pede para repetir o terceiro.');}},
  {t:'“Não sei. Este é o meu número. Eu atendo.”',ef:{conf:4,ener:-4},m:'passo',d:'Dei a Ivone o meu número e disse que atendo.',faz:async()=>{await j.narra('Ela não guarda o papel na bolsa. Costura por dentro da manga, com três pontos, ali mesmo.');}}
 ],'ivone');
},
async j=>{
 const ok=j.m('bar')==='ok';
 await j.lugar('farol','noite','04:20');
 j.poe('eu',7.6,3,-120);j.poe('jurandir',8.8,3.2,-120);j.poe('iracema',6.4,3.6,-140);j.poe('baltazar',-3.6,.8,30);j.poe('fig3',-6,1.4,60);j.poe('pmdan',11,4,-110);j.poe('naira',10,4.4,-120);
 await j.titulo('04:20','Esperar','Rua do Farol, sem luz');
 await j.narra('Uma hora e meia dentro de um carro que cheira a pastel. Jurandir ronca de olho aberto. O caminhão branco sai, dá a volta no bairro e retorna com outra placa.');
 await j.narra('Baltazar abre o portão. Conta as caixas. Pega um caderno e anota. É a hora.');
 await j.anda('eu',-1.6,2);await j.anda('iracema',-2.6,2.2);
 await j.fala('iracema','Polícia Civil. Temos ordem do juiz. Fiquem onde estão, por favor.');
 await j.narra('Ninguém corre. O motorista senta no meio-fio, com cara de quem esperava por isso há semanas. Debaixo do banco do caminhão, Naira acha uma arma e chama a cápsula pelo nome.');
 j.pista('O caminhão','Vigiado do portão ao destino. A arma estava debaixo do banco.');j.ef({prova:ok?8:3});
 await j.fala('baltazar','Eu só alugo. O dono é o Heitor. Falem com ele.');
 await j.narra('O caderno que estava na mão dele não está mais. Só a caneta.');
 j.pista('O caderno de contas','Baltazar anotava num caderno. Ele sumiu na hora da prisão.');
 await j.fala('jurandir','Três fotos resolvidas. Falta a quarta.');
 j.decide('Esperei o caminhão chegar ao destino antes de agir, com o juiz avisado.');
 j.fim(ok?'O grupo foi preso com ordem do juiz, a arma apareceu e Ivone contou o que sabe. Falta provar o papel de Heitor.':'O grupo foi preso, mas tudo o que veio do bar ficou de fora. Falta provar o papel de Heitor, com menos do que se poderia ter.');
}]};
