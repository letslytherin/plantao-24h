/* Plantão 9: Dentro de casa também. Marcas: 'relato' (ok/x), 'assumi' (sim/depois/nao; abre o final A porta aberta), 'caique', 'deco'. */
PLANTOES[9]={n:9,nome:'Dentro de casa também',questoes:['p9q1','p9q2','p9q3','p9q4','p9q5','p9q6','p9q7','p9q8','p9q9','p9q10','p9q11'],mural:'p9m1',
resumo:'Alguém avisou o galpão antes da operação. As luzes do corredor ficam acesas a noite toda.',aviso:'fala de maus-tratos a uma pessoa presa. Nada é encenado.',
mudou:m=>[m.relato==='ok'?'A apuração contra Wagner começou antes que ele soubesse.':'Wagner soube antes da hora e teve tempo de apagar mensagens.',{sim:'Escrevi o meu próprio erro. Iracema guardou a folha na mesma pasta da dela.',depois:'Disse a Iracema que eu também tinha algo a contar. Ainda não contei tudo.',nao:'Guardei para mim a minha parte na história de Wagner.'}[m.assumi]||'',m.deco==='ok'?'Os machucados de Deco foram examinados e registrados.':'O registro dos machucados de Deco começou tarde.','Caíque contou que comentou um caso com um amigo.'].filter(Boolean),
fontes:[
{caso:'Wagner vendia avisos',rot:'real',txt:'STJ, REsp 1.745.410, 6ª Turma, 2018. Há corrupção passiva mesmo que o favor vendido não seja tarefa oficial do servidor, se o cargo facilita. No caso real, eram outras pessoas e outro lugar. Wagner é inventado.',link:FL.corr},
{caso:'A confissão na viatura',rot:'real',txt:'STJ, AREsp 2.123.334, 3ª Seção, julgado em 20/6/2024. A confissão feita à polícia precisa ser formal, documentada e em local oficial. Deco é inventado.',link:FL.confis},
{caso:'O colega e o protesto',rot:'real',txt:'STF, ADPF 734, de Pernambuco, julgada em 12/4/2023. Continuam valendo os incisos IV e V do art. 31 do Estatuto do Policial Civil.',link:FL.estat}],
cenas:[
async j=>{
 await j.lugar('farol','noite','22:15');
 j.poe('eu',-3,1.6,-170);j.poe('iracema',-1.6,1.9,-160);j.poe('jurandir',-5.4,1.5,170);j.poe('naira',-7,1.8,-60);j.poe('wagner',2,2,-90);
 await j.titulo('Plantão 9','Dentro de casa também','Rua do Farol. Dez e quinze.');
 await j.narra('O mandado está certo, a hora está certa, o portão está aberto. E o galpão está vazio. Limpo. Alguém varreu.');
 await j.explora('Olhe o que sobrou',[
  {id:'chao',em:[-4.6,.6],alt:1,rot:'Portão',faz:async()=>{await j.narra('Marcas de caminhão de hoje. Saíram há pouco: a água ainda não encheu os sulcos.');j.pista('O galpão vazio','Saíram poucas horas antes da operação.');}},
  {id:'cafe',em:[-7.2,1.4],alt:.9,rot:'Copo no caixote',faz:async()=>{await j.narra('Um copo de café pela metade. Naira encosta as costas da luva. Morno.');await j.fala('naira','Quarenta minutos, no máximo. Eles não fugiram correndo. Foram avisados com tempo de tomar café.');j.pista('Café morno','Quem estava no galpão soube antes da operação.');j.ef({prova:4});}},
  {id:'wag',npc:'wagner',rot:'Wagner',faz:async()=>{await j.fala('wagner','Que azar, hein? Essa gente tem um faro.');await j.narra('Ele guarda o celular no bolso. A tela ainda está acesa, e o bolso brilha por um momento.');}}]);
 await j.fala('iracema','Quantas pessoas sabiam da hora?');
 await j.fala('jurandir','Cinco. Nós cinco.');
 await j.narra('Ninguém fala no carro. A chuva faz o barulho por todo mundo.');
},
async j=>{
 await j.lugar('delegacia','noite','00:40');
 j.poe('eu',11.4,8.9,150);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('caique',12.1,12.6,180);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('wagner',8.45,12.7,-90,{senta:1});
 await j.titulo('00:40','As luzes do corredor','Caso principal');
 await j.explora('Você só queria imprimir o relatório',[
  {id:'imp',em:[11.2,6],alt:1.3,rot:'Impressora',faz:async()=>{await j.narra('Na bandeja da impressora, embaixo do seu relatório, há uma folha esquecida. Um comprovante de depósito. O nome de Wagner. Quem pagou foi a empresa que aluga o galpão. A data é a da véspera da operação.');j.pista('O comprovante','Depósito da empresa do galpão para Wagner, na véspera da operação. Estava na impressora de todos.');j.ef({prova:5});}},
  {id:'cad',em:[9,8.7],alt:1.2,rot:'Seu caderno',faz:async()=>{await j.narra('Você volta as páginas. “Vai lá e traz ele.” O celular na rua do Farol. A pergunta sobre um mandado que ninguém tinha contado. Uma folha de cada plantão, sempre com o mesmo nome.');j.pista('O mesmo nome','Wagner aparece em anotações de vários plantões.');}},
  {id:'copa',npc:'wagner',rot:'Wagner na copa',livre:1,faz:async()=>{await j.fala('wagner','Café? Hoje eu pago. Eu sempre pago.');await j.narra('É verdade. Ele sempre paga. Você nunca tinha perguntado com que dinheiro.');}}]);
 await j.narra('A folha pesa pouco. Wagner canta baixinho na copa. Caíque ri de alguma coisa que ele diz.');
 await j.q('p9q11',{ok:async()=>{
   await j.narra('Você põe a folha num envelope, escreve onde e quando a encontrou e bate à porta de Iracema. Ninguém mais no corredor fica sabendo.');
   j.pista('O relato por escrito','Data, hora, lugar. Só o que foi visto.');},
  A:async()=>{await j.narra('Você chama Wagner para a calçada. Ele escuta, sorri e põe a mão no seu ombro. “Você é uma pessoa boa.” Quando volta, o celular dele já está sem nenhuma mensagem.');},
  x:async()=>{await j.narra('Em dez minutos, o corredor inteiro sabe. Wagner fecha a gaveta com chave e apaga alguma coisa no celular, sem pressa.');}},{ok:{leg:9,prova:7,conf:4},x:{leg:-10,prova:-10,conf:-5},marca:'relato',dOk:'Levei o que vi sobre Wagner à delegada, por escrito.',dX:'Falei sobre Wagner com a pessoa errada antes de levar à delegada.'});
},
async j=>{
 const contou=j.antes(1,'wagnerSabe')==='contou';
 await j.lugar('delegacia','noite','01:20');
 j.poe('eu',15.2,3,180);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('01:20','A porta fechada por dentro','Sala da delegada');
 await j.narra('Iracema lê a folha duas vezes. Depois vira o porta-retratos da mesa para baixo, como quem não quer testemunha.');
 await j.fala('iracema','O dono do bar da rua do Farol já tinha me procurado. Wagner foi lá e disse: “Se quiser me ajudar com um dinheiro, eu te aviso das operações”. Sem gritar. Sem ameaçar. Que crime é esse?');
 await j.q('p9q1',{ok:async()=>{await j.fala('iracema','Pediu. Não exigiu. Uma palavra de diferença, outro artigo.');},x:async()=>{await j.fala('iracema','Volte ao verbo. Ele exigiu, pediu ou só deixou de fazer?');}});
 await j.fala('iracema','Já sei o que vão dizer: que avisar não era função dele. Que era só um favor.');
 await j.q('p9q2',{ok:async()=>{await j.fala('iracema','O cargo abria a porta. Ele cobrava a entrada.');},x:async()=>{await j.fala('iracema','É o que ele vai alegar. O STJ já respondeu. Leia comigo.');}});
 await j.toca('iracema',{nome:'Gabinete de um superior',viva:1});
 await j.narra('Ela põe no viva-voz sem perguntar.');
 await j.fala('fausto','Iracema, esse caso do galpão já deu. Mande para outra unidade e tire o seu pessoal. É um pedido de amigo.');
 await j.fala('iracema','Então o amigo me manda por escrito, com o motivo. Até lá, a pasta fica comigo. Boa noite.');
 j.desliga();
 await j.narra('Ela desliga. A mão demora a sair do telefone.');
 await j.fala('iracema','Faz seis anos, uma voz igual a essa me pediu a mesma coisa. Eu obedeci. Escrevi numa folha o que faria diferente. Está nesta gaveta.');
 await j.humana('iracema',contou?'Você se lembra do primeiro dia. As chaves, o sobrinho, a câmera. Você contou tudo a Wagner na calçada.':'Você se lembra da pergunta sobre o mandado. Do telefone na rua do Farol. Você percebeu antes e não contou a ninguém.','O que você faz com isso?',[
  {t:contou?'“Eu também falei demais com ele. Quero escrever isso.”':'“Eu vi sinais antes e fiquei em silêncio. Quero escrever isso.”',ef:{leg:-3,conf:7},m:'sim',d:contou?'Escrevi que eu mesm{o|a|e} contei a Wagner o que vi no primeiro dia.':'Escrevi que percebi sinais sobre Wagner e demorei a contar.',faz:async()=>{await j.narra('Ela empurra uma folha em branco e uma caneta. Você escreve sem enfeite. Quando termina, Iracema abre a gaveta e guarda a sua folha em cima da dela.');await j.fala('iracema','Vai constar. E vai lhe custar uma conversa chata na corregedoria. Obrigada.');}},
  {t:'“Tem uma parte minha nisso. Posso contar amanhã?”',ef:{conf:2},m:'depois',d:'Disse a Iracema que tinha uma parte minha para contar.',faz:async()=>{await j.fala('iracema','Pode. Mas não deixe virar seis anos.');}},
  {t:'Não digo nada. Agora não é sobre mim.',ef:{ener:-6},m:'nao',d:'Não contei a Iracema a minha parte na história de Wagner.',faz:async()=>{await j.narra('Ela espera um instante a mais do que o normal. Depois acende a luminária e volta a ler.');}}
 ],'assumi');
},
async j=>{
 await j.lugar('delegacia','noite','03:10');
 j.poe('eu',18.8,9.4,60);j.poe('deco',21,8.1,0,{senta:1});j.poe('samira',21,9.8,180,{senta:1});j.poe('nelio',18.6,5.4,60);j.poe('iracema',16.8,5.2,60);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',12.4,10.2,180);
 await j.titulo('03:10','A confissão no carro','Primeira ocorrência');
 const p=await j.aviso('Esta ocorrência fala de maus-tratos a uma pessoa presa. Nada é mostrado, só o que se faz depois.');
 if(!p){
 await j.narra('A viatura de outra unidade deixou um rapaz e foi embora depressa. Nélio trouxe o papel que eles entregaram. O rapaz, Deco, segura o braço junto do corpo.');
 await j.fala('nelio','Eles disseram que ele já confessou. No carro. É só copiar.');
 await j.fala('samira','Meu cliente entrou naquele carro bem e saiu machucado. Quero que isso seja escrito agora, com a hora. E quero um médico.');
 }else await j.narra('Deco chegou com outra unidade. Dizem que ele confessou no carro. Ele está machucado, e Samira pede registro e médico.');
 await j.q('p9q8',{ok:async()=>{await j.fala('iracema','Então ninguém aqui vai ser essa pessoa. Médico agora, exame, e aviso ao juiz, ao Ministério Público e à Corregedoria.');await j.narra('Otávio escreve a hora. Você pergunta a Deco se ele quer água, e se quer que a porta fique aberta. Ele quer as duas coisas.');},
  x:async()=>{await j.fala('samira','A lei não pensa assim. Quem devia apurar e cruza os braços também responde.');await j.fala('iracema','Médico. Exame. Registro. Nessa ordem, e já.');}},{ok:{leg:9,prova:3,conf:8},x:{leg:-12,prova:-3,conf:-9},marca:'deco'});
 await j.fala('nelio','Certo. Mas e a confissão? Ele falou, não falou?');
 await j.q('p9q9',{ok:async()=>{await j.narra('Nélio olha para o papel que trouxe. Dobra em quatro. “Então isto aqui não é nada”, diz. É a primeira vez que você o vê envergonhado.');},x:async()=>{await j.fala('samira','Se isso entrar no processo, eu tiro. Prefiro que nem entre.');}});
 await j.fala('nelio','E eu? Outro dia li errado um artigo e soltei um sujeito que devia ter ficado. Isso é abuso de autoridade?');
 await j.q('p9q7',{ok:async()=>{await j.fala('samira','Errar a leitura não é abuso. Machucar alguém para ele falar é crime, e com outro nome.');},x:async()=>{await j.fala('samira','Não me tire o emprego. Leia o parágrafo primeiro do artigo primeiro.');}});
 j.decide(j.m('deco')==='ok'?'Pedi médico, exame e registro para Deco na mesma hora.':'Demorei a registrar o que fizeram com Deco.');
},
async j=>{
 await j.lugar('delegacia','manha','06:30');
 j.poe('eu',8,4.2,170);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',6.85,12.7,90,{senta:1});j.poe('nelio',6.9,10.2,180);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('06:30','Cada um com a sua gaveta','Antes de a Corregedoria chegar');
 await j.explora('Fale com quem ainda está de pé',[
  {id:'ota',npc:'otavio',rot:'Otávio',faz:async()=>{
   await j.fala('otavio','Passei a noite conferindo gavetas. Achei uma ocorrência que Wagner engavetou. Contra um amigo dele. Aqui ninguém pagou nada. Muda o nome?');
   await j.q('p9q3',{ok:async()=>{await j.fala('otavio','Sentimento pessoal. Que bonito, para um crime.');},x:async()=>{await j.fala('otavio','Aqui não teve dinheiro. Teve amizade. Procure a palavra “sentimento”.');}});
   await j.fala('otavio','E sumiu um notebook do armário. O crachá que abriu foi o dele, mas quem cuida do armário sou eu.');
   await j.q('p9q4',{ok:async()=>{await j.fala('otavio','Então o cargo entra na conta. Anotado.');},x:async()=>{await j.fala('otavio','Pense no crachá. Sem ele, a porta abria?');}});
   await j.fala('otavio','E se fui eu que deixei destrancado? Não estou dizendo que deixei. Estou dizendo que não dormi.');
   await j.q('p9q5',{ok:async()=>{await j.fala('otavio','Antes da sentença, acaba. Mesmo assim, vou conferir a chave três vezes.');},x:async()=>{await j.narra('Otávio puxa a folha dos prazos. No verso, com caneta azul, há uma linha só para isso: “antes: extingue. Depois: metade”.');}});}},
  {id:'cai',npc:'caique',rot:'Caíque',faz:async()=>{
   await j.fala('caique','Posso perguntar uma coisa? E se a pessoa não ganhou nada? Só… comentou. Com um amigo.');
   await j.q('p9q6',{ok:async()=>{await j.fala('caique','Foi o que eu li também.');},x:async()=>{await j.fala('caique','Não. Eu procurei. É crime, mesmo sem ganhar nada.');}});
   await j.narra('Ele empurra o pão para o lado. As mãos ficam sem ter o que fazer.');
   await j.fala('caique','Fui eu. Contei a um amigo que a gente ia ao galpão. Não disse a hora. Achei bonito ter uma coisa importante para contar.');
   await j.fala('eu','Você sabe a quem precisa dizer isso.');
   await j.fala('caique','Sei. Só queria treinar em voz alta primeiro.');
   await j.narra('Ele lava a xícara, enxuga as mãos na calça e atravessa o corredor até a sala de Iracema. A porta se fecha.');
   j.decide('Ouvi Caíque contar um erro e o deixei ir sozinho até a porta da delegada.');}},
  {id:'nel',npc:'nelio',rot:'Nélio',faz:async()=>{
   await j.fala('nelio','Sábado tem um ato contra aquela medida do governo. Eu queria ir. De folga, sem crachá. O Estatuto deixa?');
   await j.q('p9q10',{ok:async()=>{await j.fala('nelio','Puxa. E eu já tinha feito o cartaz.');await j.fala('eu','Você pode não gostar da regra. Eu só não posso dizer que ela não existe.');},x:async()=>{await j.narra('Nélio mostra o Estatuto aberto no celular. Vocês leem os incisos quatro e cinco. Os dois fazem a mesma careta.');}});}},
  ...j.livres()]);
},
async j=>{
 const ok=j.m('relato')==='ok';
 await j.lugar('delegacia','manha','08:40');
 j.poe('eu',11.6,8.8,-150);j.poe('wagner',9.6,6,90);j.poe('correg',11.2,5.6,-90);j.poe('iracema',12.6,5.4,-90);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('otavio',8,4.2,20);j.poe('caique',12.4,10.4,180);
 await j.titulo('08:40','O crachá','Corredor');
 await j.fala('correg','Wagner, sou a doutora Helena, da Corregedoria. O senhor está afastado enquanto a gente apura. Preciso do crachá e da arma.');
 await j.narra('Ele põe o crachá na mesa, com cuidado. Não grita. Olha em volta, para cada um, e para em você.');
 await j.fala('wagner','Eu gostava daqui. É sério. Era para ser uma vez só.');
 if(j.antes(1,'wagnerSabe')==='contou')await j.fala('wagner','Você me contou tudo no primeiro dia. Ninguém nunca tinha confiado em mim tão rápido.');
 await j.narra('Ele sai com a doutora Helena. O café que pagou ainda está na mesa. Ninguém bebe.');
 await j.fala('correg',ok?'O celular dele estava inteiro. O juiz autorizou a leitura hoje cedo. Quem escreveu esse relato fez direito.':'O celular dele estava vazio. Vamos tentar recuperar pelo caminho do banco. Vai demorar mais.');
 if(ok)j.pista('O celular de Wagner','Com ordem do juiz, mostrou os avisos ao galpão.');
 if(j.m('assumi')==='sim')await j.fala('correg','E a outra folha também eu li. A sua. Vai ter uma orientação por escrito. Continue escrevendo as coisas.');
 await j.fala('jurandir','Trinta e um anos. E eu tomei café com ele todo dia.');
 await j.fala('iracema','Ele ainda vai se defender, como qualquer pessoa. O que a gente faz agora é não virar o que ele virou.');
 j.fim(ok?'Wagner foi afastado, e a apuração começou com as provas inteiras. O caminho entre ele e o galpão ficou claro.':'Wagner foi afastado, mas teve tempo de apagar mensagens. A apuração vai pelo caminho mais longo.');
}]};
