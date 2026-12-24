/* Plantão 6: A porta fechada. Marca 'casa' (ok/x) pesa no final do jogo. */
PLANTOES[6]={n:6,nome:'A porta fechada',questoes:['p6q1','p6q2','p6q3','p6q4','p6q5','p6q6','p6q7','p6q8','p6q9','p6q10'],mural:'p6m1',
resumo:'Uma porta, uma moradora com medo e uma pergunta: a polícia pode entrar? Também: revista na rua e celulares.',aviso:'uma ocorrência fala de abordagem por aparência. Nada é encenado com violência.',
mudou:m=>[m.casa==='ok'?'Celeste confia na delegacia e pode voltar a falar.':'Celeste não quer mais falar com ninguém da delegacia.',{contou:'Jurandir me contou por que travou diante da porta.',silencio:'Respeitei o silêncio de Jurandir. Ele sabe que eu vi.',juntos:'Jurandir sabe que não precisa ir na frente sozinho.'}[m.jurandir]||'',m.igor==='ok'?'Igor não foi revistado por causa da aparência.':'Igor voltou para casa achando que uma praça pode ser proibida para ele.'].filter(Boolean),
fontes:[
{caso:'A porta fechada',rot:'real',txt:'STF, RE 603.616, Tema 280, julgado em 5/11/2015. Entrar em casa sem mandado, de dia ou de noite, exige razões fortes de que há flagrante lá dentro, explicadas depois. Celeste e a travessa são inventadas.',link:'https://noticias.stf.jus.br/postsnoticias/supremo-define-limites-para-entrada-da-policia-em-domicilio-sem-autorizacao-judicial/'},
{caso:'“Podem ver”',rot:'real',txt:'STJ, HC 598.051, 6ª Turma, seguido pela 5ª Turma em 2021. O Estado é que prova que o morador deixou entrar. A obrigação de gravar em vídeo foi discutida no STF.',link:'https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/06042021-Turmas-penais-unificam-orientacao-sobre-prova-de-autorizacao-do-morador-para-a-entrada-da-policia.aspx'},
{caso:'“Atitude suspeita”',rot:'real',txt:'STF, HC 208.240, julgado em 11/4/2024. A revista exige indícios objetivos. Cor, sexo, orientação sexual ou aparência não servem de motivo. Igor é inventado.',link:'https://www.stf.jus.br/arquivo/informativo/documento/informativo1132.htm'},
{caso:'Dois celulares na mesa',rot:'real',txt:'STF, ARE 1.042.075, Tema 977, julgado em 25/6/2025. O celular perdido e o celular apreendido com o preso têm regras diferentes.',link:'https://www.stf.jus.br/arquivo/informativo/documento/informativo1184.htm'}],
cenas:[
async j=>{
 await j.lugar('praca','tarde','17:20');
 j.poe('eu',2.4,3.6,-150);j.poe('nelio',1.2,3.2,-130);j.poe('igor',-4,-1.45,0,{senta:1});j.poe('fig1',4.2,-1.45,0,{senta:1});j.poe('fig3',6,3.4,-60,{rotina:[[6,3.4],[7,1],[5,.4]]});
 await j.titulo('Plantão 6','A porta fechada','Praça da Maré Alta. Fim de tarde.');
 if(!await j.aviso('Esta ocorrência fala de abordagem policial por aparência. Nenhuma violência é mostrada.')){
 await j.narra('Vocês param na praça para comer milho. Nélio, de outra equipe, não come. Olha para um banco do outro lado da fonte.');
 await j.fala('nelio','Está vendo aquele ali? Parado faz meia hora. Atitude suspeita. Vou revistar.');
 await j.explora('Olhe antes de concordar',[
  {id:'igo',npc:'igor',rot:'Igor',faz:async()=>{await j.narra('Um rapaz com mochila de escola e um caderno aberto no joelho. Ele resolve contas e olha a rua a cada dois minutos.');await j.fala('igor','Boa tarde. Estou esperando minha mãe. O ônibus dela atrasa quando chove.');j.pista('Igor','Estudante. Espera a mãe na praça.');}},
  {id:'moc',em:[-3,-.9],alt:.7,rot:'Mochila',livre:1,faz:async()=>{await j.narra('Está aberta. Livro, guarda-chuva, um pacote de biscoito. Você não mexe em nada. Nem precisa.');j.ef({conf:1});}}]);}
 await j.fala('nelio','Vinte anos de rua. Eu sinto. Você nunca sentiu?');
 await j.q('p6q5',{ok:async()=>{await j.fala('eu','Sentir não basta, Nélio. O que você viu? Arma? Alguma coisa de crime?');},x:async()=>{await j.fala('nelio','Isso! Assim é que se fala.');await j.narra('Ele dá um passo na direção do banco. Igor fecha o caderno.');}});
 await j.fala('nelio','Ele está parado. Com esse jeito. Você sabe do que eu estou falando.');
 await j.q('p6q6',{ok:async()=>{await j.fala('eu','Não sei. Diga em voz alta, para eu escrever.');await j.narra('Nélio abre a boca. Não acha uma frase que caiba num papel. Vai comprar milho.');await j.narra('Uma mulher desce do ônibus correndo. Igor guarda o caderno. “Ela sempre corre”, ele diz.');},
  x:async()=>{await j.narra('Nélio revista a mochila de Igor na frente da praça. Livro, guarda-chuva, biscoito. A mãe desce do ônibus e vê tudo.');await j.fala('igor','Eu só estava esperando.');}},{ok:{leg:7,prova:1,conf:6},x:{leg:-10,prova:-3,conf:-12},marca:'igor'});
 j.decide(j.m('igor')==='ok'?'Impedi uma revista sem motivo na praça.':'Deixei Igor ser revistado por causa da aparência.');
},
async j=>{
 await j.lugar('delegacia','noite','19:15');
 j.poe('eu',16.9,13.6,180);j.poe('naira',16.9,11.1,0);j.poe('caique',18.4,12.4,-90);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});
 await j.titulo('19:15','Dois celulares na mesa','Segunda ocorrência');
 await j.fala('naira','Este caiu na calçada quando um homem fugiu da feira, ontem. Ninguém sabe quem é. E este estava no bolso de Leandro.');
 await j.fala('caique','Os dois estão sem senha. Dá para olhar agora, rapidinho?');
 await j.q('p6q9',{ok:async()=>{await j.narra('Naira abre só o que caiu e procura só o dono. Na tela, uma foto do portão novo da rua do Farol. O outro volta para o envelope, à espera do juiz.');j.pista('O celular que caiu','Tem uma foto do portão do galpão. Naira anotou por que olhou.');j.ef({prova:4});},x:async()=>{await j.fala('naira','Tira a mão daí. São dois aparelhos e duas regras. Se misturar, perde os dois.');j.pista('O celular que caiu','Tem uma foto do portão do galpão. Quase se perdeu por pressa.');}});
 await j.explora('Fale com Iracema sobre a porta verde',[{id:'ira',npc:'iracema',rot:'Iracema',faz:async()=>{
  await j.fala('iracema','Leandro falou de uma casa. É a palavra de uma pessoa presa. Vá com Jurandir e olhe de fora. Só isso.');
  await j.fala('iracema','E já me responda, para eu dormir melhor. Digamos que o juiz me dê o mandado agora de noite. Vocês entram?');
  await j.q('p6q1',{ok:async()=>{await j.fala('iracema','De dia. Pode ir. E leve o guarda-chuva do Otávio, que ele finge que não empresta.');},x:async()=>{await j.fala('iracema','Leia o inciso XI outra vez, no carro. Está lá, no fim: “durante o dia”.');}});}},
  {id:'jur',npc:'jurandir',rot:'Jurandir',livre:1,faz:async()=>{await j.fala('jurandir','Casa? De noite? Não dá para ir amanhã?');await j.narra('É a primeira vez que você vê Jurandir perguntar isso.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('travessa','noite','21:40');
 j.poe('eu',1.8,3.6,-150);j.poe('jurandir',-.9,2.7,180);
 await j.titulo('21:40','Travessa das Flores','Caso principal');
 await j.narra('A porta é verde. Há luz por baixo dela e um rádio baixinho. Jurandir para a dois passos e não bate.');
 await j.explora('Olhe e escute de fora',[
  {id:'som',em:[1.8,1],alt:1.7,rot:'Janela',faz:async()=>{await j.narra('Você escuta. Uma novela no rádio, uma colher no prato. Nenhum grito, nenhum motor, nenhuma caixa arrastada.');j.pista('A casa por fora','Rádio e louça. Nada de estranho para ver ou ouvir.');}},
  {id:'chao',em:[3,1.2],alt:.5,rot:'Calçada',faz:async()=>{await j.narra('Chão lavado. Um cheiro de sabão. Se passou caixa por aqui, a chuva já levou.');}},
  {id:'jur',npc:'jurandir',rot:'Jurandir',faz:async()=>{await j.narra('Ele olha para a porta como se ela fosse outra. A mão está levantada, pronta para bater. Não bate.');await j.fala('jurandir','Vai você. Eu fico aqui.');}}]);
 await j.anda('eu',.9,1.4);
 j.poe('celeste',-.55,.3,0);j.vira('eu','celeste');
 await j.narra('Você bate. A porta abre uma fresta, presa na corrente. Uma mulher vê o crachá. Depois vê a arma na cintura de Jurandir. E continua olhando para ela.');
 await j.fala('celeste','É sobre as caixas? Eu não… Podem ver. Podem ver, se quiserem.');
 await j.narra('Ela disse “podem”. A corrente continua presa.');
 const entrou=async()=>{
  await j.narra('Você solta a corrente. Celeste encosta na parede para vocês passarem. Num quarto, atrás de uma cortina, doze caixas com a etiqueta da carga.');
  await j.fala('jurandir','Está tudo aqui.');
  await j.narra('Ele não parece contente. Em cima de uma caixa, um caderno com endereços. Celeste está sentada na cama, com as mãos entre os joelhos.');
  j.pista('Doze caixas','Achadas na casa de Celeste, numa entrada sem mandado e sem consentimento livre.');};
 await j.q('p6q2',{ok:async()=>{
   await j.fala('eu','Não vamos entrar hoje, dona Celeste. A senhora pode fechar a porta. Se quiser falar comigo, aqui está meu nome.');
   await j.narra('Ela lê o cartão duas vezes. Antes de fechar, diz baixo: “Eles buscam às dez, amanhã”.');
   j.pista('O que Celeste disse','“Eles buscam às dez, amanhã.” Disse porque quis, com a porta dela na mão.');j.ef({prova:4});
   await j.narra('Vocês observam a travessa de longe até meia-noite. Um homem deixa mais duas caixas na porta verde. A etiqueta aparece na foto. Agora há o que contar ao juiz.');j.pista('A foto da travessa','Meia-noite: mais duas caixas da carga chegam à casa, vistas da rua.');},
  E:async()=>{j.poeM('cedo','sim');await j.narra('Vocês vão embora e voltam às cinco da manhã, ainda sem papel nenhum. A mesma corrente, a mesma mulher, o mesmo medo.');await entrou();},
  x:entrou},{ok:{leg:10,prova:8,conf:8},x:{leg:-18,prova:-15,conf:-14},marca:'casa',dOk:'Não entrei na casa de Celeste. Observei de fora e pedi o mandado.',dX:'Entrei na casa de Celeste sem mandado e sem um “sim” livre.'});
},
async j=>{
 const ok=j.m('casa')==='ok';
 const hr=j.m('cedo')==='sim'?'05:40':'00:20';
 await j.lugar('travessa','noite',hr);
 j.poe('eu',4.2,3.6,-100);j.poe('jurandir',3,3.9,100);
 await j.titulo(hr,'Na esquina','A chuva quase parou');
 await j.fala('jurandir','Se ela dissesse que deixou e depois dissesse que não? Quem ia ter que provar?');
 await j.q('p6q3',{ok:async()=>{await j.fala('jurandir','A gente. Faz sentido. Quem tem a arma é que tem de explicar a porta.');},x:async()=>{await j.fala('jurandir','Será? Ela, sozinha, contra a palavra de dois policiais?');await j.narra('Dito assim, em voz alta, soa torto.');}});
 await j.narra('Jurandir tira o boné, torce a água e põe de volta. Faz isso três vezes.');
 await j.humana('jurandir','Ele travou diante daquela porta. Vocês dois sabem que você viu.','O que você faz?',[
  {t:'“O que aconteceu lá, Jurandir?”',ef:{conf:4},m:'contou',d:'Perguntei a Jurandir por que ele travou na porta.',faz:async()=>{
   await j.fala('jurandir','Faz oito anos. Uma dica por telefone, de noite. Eu fui na frente. Era a casa errada.');
   await j.fala('jurandir','Tinha um menino dentro do guarda-roupa. Da idade do meu. Não encostei nele. Mas a mãe disse que ele parou de falar por uns meses.');
   await j.narra('A água pinga do boné. Você não diz que passou. Não passou.');
   j.pista('A porta de Jurandir','Há oito anos, ele entrou na casa errada, à noite, por causa de uma dica.');}},
  {t:'Não pergunto. Ofereço café da garrafa.',ef:{conf:3,ener:5},m:'silencio',d:'Respeitei o silêncio de Jurandir e dividi o café.',faz:async()=>{await j.narra('Ele bebe devagar. Quando devolve o copo, segura um segundo a mais.');await j.fala('jurandir','Um dia eu conto.');}},
  {t:'“Na próxima porta, eu vou do seu lado.”',ef:{conf:4},m:'juntos',d:'Disse a Jurandir que, na próxima porta, vou ao lado dele.',faz:async()=>{await j.fala('jurandir','Do lado. Não atrás, nem na frente?');await j.fala('eu','Do lado.');}}
 ],'jurandir');
 if(!ok){await j.fala('jurandir','O que a gente fez hoje, {nome}… Eu já fiz uma vez. Prometi que não fazia de novo.');}
 await j.fala('jurandir','Tem colega que diz que isso de entrar em casa é só bronca do chefe. É?');
 await j.q('p6q10',{ok:async()=>{await j.fala('jurandir','Um a quatro anos. Vou contar isso para uns e outros.');},x:async()=>{await j.fala('iracema','[b]Mensagem de Iracema:[/b] “Artigo 22. Leiam juntos.”');}});
},
async j=>{
 const ok=j.m('casa')==='ok';
 await j.lugar('travessa','manha','09:00');
 j.poe('eu',1.5,2.6,-160);j.poe('jurandir',.2,2.8,170);j.poe('iracema',2.9,2.9,-140);j.poe('otavio',-1.4,3.1,140);j.poe('naira',-2.6,3.4,120);j.poe('fig1',-4.4,2,90);
 await j.titulo('09:00',ok?'A mesma porta':'Outra porta',ok?'Agora com mandado':'Um mandado, com outra base');
 if(ok)await j.fala('iracema','A foto, as duas caixas, o caminhão da rua do Farol e a etiqueta. O juiz leu tudo e assinou às oito.');
 else await j.fala('iracema','Este mandado é para o quartinho dos fundos, que tem outro dono. O pedido saiu da etiqueta e das marcas de pneu. Nada do que vocês viram dentro da casa entrou nele.');
 await j.narra('Jurandir está na frente da porta. Respira. Desta vez, você está ao lado.');
 await j.fala('otavio','Como é que se começa?');
 await j.q('p6q4',{ok:async()=>{
   if(ok){j.poe('celeste',-.55,.3,0);await j.fala('eu','Dona Celeste, bom dia. Esta é a ordem do juiz. Vou ler para a senhora.');await j.narra('Ela escuta até o fim. Solta a corrente sozinha.');}
   else await j.narra('O dono do quartinho escuta a leitura até o fim e abre. Lá dentro, duas caixas e um rádio velho.');},
  x:async()=>{await j.fala('iracema','Pare. Do começo. Primeiro o papel, depois a porta.');await j.narra('Vocês voltam dois passos. Você lê a ordem inteira, com a voz mais firme do que a mão.');}});
 if(ok){await j.narra('Atrás da cortina, catorze caixas da carga. Otávio conta em voz alta. Naira fotografa cada uma antes que alguém encoste.');
  await j.fala('celeste','Eles disseram que era só por uma semana. Que, se eu falasse, sabiam o horário da escola da minha filha.');
  j.pista('Catorze caixas','Achadas com mandado, lidas e contadas na frente de Celeste.');j.pista('O medo de Celeste','Ela guardava as caixas sob ameaça.');j.ef({prova:8});
 }else{j.pista('Duas caixas','Achadas com mandado, no quartinho dos fundos.');j.ef({prova:3});}
 j.decide(ok?'Voltei com mandado, li a ordem para Celeste e só então entrei.':'Cumpri um mandado do jeito certo, depois de ter errado uma porta.');
},
async j=>{
 const ok=j.m('casa')==='ok';
 await j.lugar('delegacia','manha','11:30');
 j.poe('eu',15.8,3.1,170);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('samira',14,2.9,130);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',12.4,10.2,180);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('wagner',11,6.4,60);
 await j.titulo('11:30','Samira pergunta','Sala da delegada');
 if(ok){await j.fala('samira','Sou a advogada de Celeste. Li tudo procurando uma porta mal aberta. Não achei. É raro, e eu gosto de dizer.');await j.fala('samira','Mas quero que o estagiário aprenda. Se vocês tivessem entrado naquela noite, o que seria das caixas?');}
 else{await j.fala('samira','Sou a advogada de Celeste. Ela me contou da corrente. Quem soltou não foi ela.');await j.fala('samira','Vocês sabem o que acontece com as doze caixas, não sabem?');}
 await j.q('p6q7',{ok:async()=>{if(ok)await j.fala('samira','Exatamente. E eu teria ganhado, e ninguém saberia de quem era a carga.');else{await j.narra('Ninguém discute. Otávio separa a folha das doze caixas e escreve ao lado: “ilícita”.');}},x:async()=>{await j.fala('samira','Queria que fosse simples assim. Não é. Leiam o 157 comigo.');}});
 await j.fala('caique','E o caderno? '+(ok?'Digamos que tivesse um caderno lá, com endereços.':'Aquele em cima da caixa, com os endereços.')+' Esse vale?');
 await j.q('p6q8',{ok:async()=>{await j.fala('samira','Bom. Um fruto só se salva se provarem que veio de outra árvore.');},x:async()=>{await j.fala('samira','Pense numa árvore doente. O que você faria com a manga?');}});
 if(ok){await j.fala('iracema','Catorze caixas de pé. E uma testemunha que confia na gente. {nome}, isso foi você não abrindo uma porta.');}
 else{await j.fala('iracema','Perdemos doze caixas e um caderno. Celeste não quer mais falar com ninguém daqui.');await j.fala('iracema','Não vou gritar. Quero que você escreva, com a sua letra, o que faria diferente. Eu guardo junto com o meu. Também tenho um.');}
 await j.narra('Quando você sai, Wagner está perto demais da porta. Ele pergunta do mandado. Você ainda não tinha contado a ninguém que ele existia.');
 j.pista('Wagner sabia do mandado','Ele perguntou do mandado antes que alguém contasse.');
 j.fim(ok?'As caixas da carga foram achadas com mandado. O caso do galpão ganhou uma prova forte e uma testemunha.':'A prova da casa de Celeste caiu. O caso do galpão continua, mais fraco, com duas caixas achadas do jeito certo.');
}]};
