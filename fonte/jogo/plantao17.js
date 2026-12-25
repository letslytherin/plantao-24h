/* Extra 5: A viatura e a porta (Direito Administrativo). Fora da história dos doze. */
PLANTOES[17]={n:17,extra:1,nome:'A viatura e a porta',questoes:Array.from({length:16},(x,i)=>'p17q'+(i+1)),
resumo:'Jurandir bateu a viatura na porta da oficina de Iara. Ninguém se feriu. Agora é preciso descobrir quem paga e quem decide.',
mudou:m=>[{verdade:'Jurandir assinou o próprio relato, com a parte ruim incluída.',tempo:'Jurandir escreveu o relato no dia seguinte. Faltava uma linha, e ele mesmo voltou para completar.'}[m.jur]||''].filter(Boolean),
fontes:[{caso:'A viatura e a porta',rot:'real',txt:'STF, Tema 940: a vítima de dano causado por agente público deve processar o Estado, e não o agente. O Estado pode cobrar do agente depois, se houver dolo ou culpa. A oficina, a viatura e as pessoas são inventadas.',link:'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'},
{caso:'A remoção por vingança',rot:'comum',txt:'Um chefe usa um poder que tem para um fim que a lei não permite. O caso é inventado.'}],
cenas:[
async j=>{
 await j.lugar('farol','manha','07:50');
 j.poe('eu',5.6,3,-160);j.poe('iara',4.4,1.1,30);j.poe('jurandir',6.8,2.2,-110);j.poe('nestor',2.2,3,80);
 await j.titulo('Plantão extra 5','A viatura e a porta','Rua do Farol. Dez para as oito.');
 await j.narra('A porta da oficina está torta. A viatura, com o farol quebrado. Ninguém se feriu. Jurandir, que dirigia, não olha para a porta.');
 await j.fala('iara','Eu só quero trabalhar. Quem conserta a minha porta? Ele? O delegado? A prefeitura?');
 await j.q('p17q13',{ok:async()=>{await j.fala('iara','Do Estado. E sem eu ter de provar que ele errou. Já é alguma coisa.');},x:async()=>{await j.fala('iara','Então cada um vai me mandar para outra porta. E eu já estou sem uma.');}});
 await j.fala('nestor','Mas ela tinha deixado um cavalete na rua! Eu vi. Isso não conta?');
 await j.q('p17q14',{});
 j.pista('O cavalete','Seu Nestor viu um cavalete da oficina no meio da rua.');
 await j.narra('Jurandir mede a distância com passos. Mede de novo. Depois chega perto, falando baixo.');
 await j.fala('jurandir','Eu olhei o celular. Dois segundos. Precisa escrever isso?');
 await j.humana('jurandir','Ele está pálido. O relato do acidente é dele, e você vai ler antes de entregar.','O que você responde?',[
  {t:'Precisa. Escreva você mesmo, do jeito que aconteceu.',ef:{leg:4,conf:2},m:'verdade',d:'Disse a Jurandir para escrever a verdade com a própria mão.',faz:async()=>{await j.fala('jurandir','Dois segundos. Está bem. Ponho os dois.');}},
  {t:'Precisa. Respire, e escreva amanhã com calma.',ef:{conf:4,ener:2},m:'tempo',d:'Dei a Jurandir uma noite para escrever a verdade com calma.',faz:async()=>{await j.narra('Ele faz que sim. Fica olhando para o farol quebrado como se fosse um espelho.');}}],'jur');
},
async j=>{
 await j.lugar('delegacia','manha','09:20');
 j.poe('eu',15.2,3,180);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('caique',13.8,3.2,140);j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('09:20','A palavra “administração”','Sala da delegada');
 await j.fala('caique','Doutora, no ofício eu escrevi “a administração”. Isso é quem trabalha ou é o trabalho?');
 await j.q('p17q1',{x:async()=>{await j.fala('iracema','Subjetivo vem de sujeito. Quem é o sujeito da frase?');}});
 await j.fala('iracema','Outra coisa. Saiu uma portaria com erro, assinada por mim. Vou precisar de um juiz para desfazer?');
 await j.q('p17q2',{ok:async()=>{await j.fala('iracema','Ótimo. Eu errei, eu conserto. Hoje mesmo.');}});
 await j.fala('iracema','E esta outra não tem erro nenhum. Só deixou de fazer sentido depois da reforma.');
 await j.q('p17q12',{});
 await j.narra('No corredor, dois homens penduram uma placa: a foto do antigo diretor, sorrindo, maior que o nome da delegacia.');
 await j.q('p17q3',{ok:async()=>{await j.fala('iracema','Tirem a foto. Deixem a data e o nome da obra. Obrigada.');}});
 j.decide('Separei o que se anula do que se revoga.');
},
async j=>{
 await j.lugar('delegacia','tarde','13:40');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('arnaldo',2.5,8.1,90);j.poe('gilson',1.3,10,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('13:40','Papéis no balcão','Duas dúvidas e uma multa');
 await j.fala('arnaldo','Cumpri tudo o que a lei pede para a minha obra. E me disseram: “vamos ver se é conveniente”. Pode isso?');
 await j.q('p17q11',{ok:async()=>{await j.fala('arnaldo','Então não é favor. Vou voltar lá com a lista na mão.');}});
 await j.fala('gilson','Eu levei uma multa e não paguei. Vão entrar na minha barraca e levar os tomates?');
 await j.q('p17q10',{x:async()=>{await j.fala('caique','Acho que aplicar é uma coisa, e cobrar à força é outra.');}});
 await j.fala('caique','E como eu confiro se um ato está completo? Tem uma lista?');
 await j.q('p17q9',{});
 await j.ordem('As peças do ato','Responda às perguntas na ordem do macete COM-FI-FOR-MOB.',['Quem pode fazer? (competência)','Para quê? (finalidade)','De que jeito? (forma)','Por quê? (motivo)','O que muda? (objeto)'],'Caíque escreve o macete no canto do monitor. Já não há muito canto livre.');
},
async j=>{
 await j.lugar('delegacia','tarde','15:30');
 j.poe('eu',10.4,6.6,-40);j.poe('jurandir',12.2,6.4,-90);j.poe('nelio',9,8.4,30);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',12.4,10.2,180);j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('15:30','Quem manda em quê','Sala da equipe');
 await j.fala('nelio','Meu antigo chefe me mudou de cidade. Ele podia. Mas foi só porque eu discordei dele numa reunião.');
 await j.q('p17q7',{ok:async()=>{await j.fala('nelio','Então ele podia mudar, mas não por aquilo. Vou guardar o e-mail em que ele escreveu o motivo.');}});
 await j.fala('jurandir','E quando o chefe pega para si a tarefa que era minha?');
 await j.q('p17q8',{});
 await j.fala('nelio','A secretaria criou três diretorias novas. É outra entidade?');
 await j.q('p17q4',{x:async()=>{await j.fala('jurandir','Ganhou CNPJ novo ou só uma placa nova na porta?');}});
 await j.fala('jurandir','Já a companhia de água do meu irmão tem até sócio. É empresa pública?');
 await j.q('p17q5',{});
},
async j=>{
 await j.lugar('delegacia','tarde','17:10');
 j.poe('eu',10.7,2.5,-130);j.poe('otavio',9,.95,0,{senta:1});j.poe('naira',7.3,2.1,60);j.poe('iracema',11.7,1.6,-100);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('caique',12.4,10.2,180);
 await j.titulo('17:10','O conserto','Mesa de Otávio');
 await j.fala('otavio','A empresa que conserta as viaturas atrasou de novo. O contrato prevê multa. Que poder é esse?');
 await j.q('p17q6',{x:async()=>{await j.fala('otavio','Ela assinou um contrato com a gente. Não é uma pessoa qualquer passando na rua.');}});
 await j.fala('naira','Aproveitando: preciso de uma peça que só uma fábrica vende. Uma, no país inteiro.');
 await j.q('p17q16',{});
 await j.fala('otavio','E isto me tira o sono. Deixei vencer uma caixa de reagentes. Foi descuido. Vou responder por improbidade?');
 await j.q('p17q15',{ok:async()=>{await j.fala('otavio','Vou contar o que houve e repor a caixa. Mas durmo hoje.');},x:async()=>{await j.fala('iracema','Otávio, você quis causar o prejuízo? Então comece a resposta por aí.');}});
 await j.toca('eu',{nome:'Iara'});
 await j.voz('Receberam o meu pedido de conserto, com número e tudo! E o cavalete, posso deixar na calçada? Só desta vez.','iara');
 j.desliga();
 j.decide(j.certa('p17q13')?'Expliquei a Iara quem paga e o que ela precisa mostrar.':'Quase mandei Iara cobrar da pessoa errada.');
 j.fim('Iara cobrou de quem devia, e Jurandir contou a verdade. A porta nova foi pintada de amarelo.');
}]};
