/* Extra 13: O portão do clube (Penal e Processo Penal). Fora da história dos doze. Nada de violência em cena: os crimes graves aparecem só como lei. */
PLANTOES[25]={n:25,extra:1,nome:'O portão do clube',questoes:Array.from({length:15},(x,i)=>'p25q'+(i+1)),
resumo:'Tereza foi ao baile de domingo com a roupa branca da sua religião. No portão, disseram que daquele jeito não.',
mudou:m=>[{baile:'No domingo seguinte, Tereza voltou ao clube de branco. A orquestra abriu com a música que ela pediu.',casa:'Tereza não quis voltar ao clube. O baile foi até a travessa, com duas caixas de som e bolo de rolo.'}[m.tereza]||''].filter(Boolean),
fontes:[{caso:'O portão do clube',rot:'comum',txt:'Barrar alguém por causa da religião em lugar aberto ao público é crime. O clube, o baile e as pessoas são inventados.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','manha','08:50');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('tereza',2.5,8.1,90);j.poe('igor',3,9.6,70);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão extra 13','O portão do clube','Balcão da delegacia. Oito e cinquenta.');
 await j.fala('tereza','Fui ao baile de domingo. Paguei a entrada. No portão, olharam a minha roupa e disseram que assim não.');
 await j.narra('Ela traz a saia dobrada num saco de pano. Branca, passada, com renda na barra.');
 await j.fala('igor','Eu estava atrás dela na fila. Ouvi tudo. Era por causa da religião.');
 await j.q('p25q2',{ok:async()=>{await j.fala('tereza','Então tem nome. Eu passei a noite achando que era exagero meu.');},x:async()=>{await j.fala('otavio','A lista da lei tem religião, sim. E o clube era aberto ao público.');}});
 await j.fala('tereza','Uma amiga disse que já passou muito tempo, que ninguém vai atrás disso.');
 await j.q('p25q3',{ok:async()=>{await j.fala('otavio','Este é dos que o tempo não apaga.');}});
 j.decide('Registrei o fato como crime de discriminação religiosa.');
 j.pista('A fila do baile','Igor estava atrás de Tereza e ouviu o que foi dito.');
},
async j=>{
 await j.lugar('delegacia','manha','10:10');
 j.poe('eu',9,3.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('amaro',7.4,2.5,50);j.poe('igor',10.8,3,-140);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('10:10','Duas versões','Mesa de Otávio');
 await j.fala('amaro','Faço bico de porteiro no clube. Eu disse que a casa estava cheia. Foi só isso.');
 await j.fala('igor','Não foi. Depois dela entraram seis pessoas. Eu contei.');
 await j.q('p25q12',{ok:async()=>{await j.narra('Amaro olha para Igor. Depois olha para o chão.');}});
 await j.fala('amaro','Está bem. Eu falei da roupa. Mas foi ordem do presidente, seu Arnaldo.');
 await j.q('p25q14',{x:async()=>{await j.fala('otavio','Mudar a versão pode. Quem compara as versões com o resto é o juiz.');}});
 await j.fala('igor','E este papel? Estava colado no portão. Tirei uma foto e guardei. Ainda dá tempo de entregar?');
 await j.q('p25q13',{});
 j.pista('O papel do portão','“Traje a critério da diretoria.” Assinado por Arnaldo.');
 j.decide('Juntei a foto do aviso e a nova versão do porteiro.');
},
async j=>{
 await j.lugar('delegacia','tarde','14:00');
 j.poe('eu',9,6.4,180);j.poe('naira',8,8.4,150);j.poe('jurandir',10.4,7.6,-150);j.poe('caique',12.4,10.2,180);j.poe('arnaldo',1.3,10,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('14:00','Bancada de Naira','Arnaldo espera no banco');
 await j.fala('naira','A assinatura do aviso é dele. O laudo está pronto. Quem decide o que fazer com ele não sou eu.');
 await j.q('p25q11',{});
 await j.fala('arnaldo','Isso é uma coisa à toa! No máximo, uma contravenção. E ela nem entrou: foi só tentativa.');
 await j.q('p25q1',{ok:async()=>{await j.fala('jurandir','Só que aqui não é contravenção, seu Arnaldo. E o portão fechou de verdade.');}});
 await j.narra('Jurandir vira a página do caderno de estudos de Caíque.');
 await j.fala('jurandir','Enquanto a delegada não chama, responda. O que faz um crime ser hediondo? Ser horrível?');
 await j.q('p25q4',{x:async()=>{await j.fala('jurandir','Não é o tamanho do susto. É estar na lista.');}});
 await j.q('p25q5',{});
 await j.fala('caique','E quando o crime ainda está acontecendo, e a gente só precisa de um nome e um endereço?');
 await j.q('p25q10',{ok:async()=>{await j.fala('naira','Vinte e quatro horas. Tem gente que está esperando do outro lado.');}});
},
async j=>{
 await j.lugar('delegacia','tarde','16:00');
 j.poe('eu',15.2,3,180);j.poe('caique',13.8,3.2,140);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('16:00','A roda de amanhã','Sala da delegada');
 await j.fala('iracema','Amanhã vocês falam na escola, sobre proteção de crianças. Quero ouvir antes. Sem história triste, só o que ajuda.');
 await j.q('p25q7',{ok:async()=>{await j.fala('iracema','Disque 100. Escrevam grande, no quadro.');},x:async()=>{await j.fala('iracema','É dever, e é de todo mundo. Disque 100. Escrevam grande.');}});
 await j.q('p25q6',{});
 await j.fala('caique','E se alguém perguntar se precisa da autorização da vítima para o processo andar?');
 await j.q('p25q8',{ok:async()=>{await j.fala('iracema','Isso tira um peso das costas de quem já carrega demais.');}});
 await j.fala('iracema','Vai haver jovem de quinze e jovem de vinte e oito. Os dois estão na mesma lei.');
 await j.q('p25q9',{});
 await j.fala('iracema','E uma última. A mãe de um aluno está presa. Ele pode perguntar.');
 await j.q('p25q15',{x:async()=>{await j.fala('iracema','Sem violência, e o filho não foi vítima. A lei manda para casa. O menino vai querer saber disso.');}});
 j.pista('A roda da escola','Disque 100, Conselho Tutelar ou polícia. Quem sabe, avisa.');
},
async j=>{
 await j.lugar('travessa','tarde','17:30',{seco:1});
 j.poe('eu',1.8,3.6,-150);j.poe('tereza',-.4,2.4,60);j.poe('igor',-3.4,2.4,60);j.poe('caique',4.4,3.4,-100);
 await j.titulo('17:30','Travessa das Flores','A saia branca no varal');
 await j.fala('igor','O clube tirou o aviso do portão. Mandaram um convite. Sem pedido de desculpa, só o convite.');
 await j.humana('tereza','Tereza segura o convite pela ponta. O processo vai seguir de qualquer jeito.','O que você diz?',[
  {t:'O salão também é seu. Quer companhia para voltar?',ef:{conf:5},m:'baile',d:'Ofereci companhia a Tereza para voltar ao baile.',faz:async()=>{await j.fala('tereza','Quero. E vou de branco.');}},
  {t:'Você não precisa voltar para provar nada.',ef:{conf:5},m:'casa',d:'Disse a Tereza que ela não precisava voltar.',faz:async()=>{await j.fala('tereza','Então que o baile venha até aqui. A travessa é mais fresca.');}}],'tereza');
 j.decide(j.certa('p25q2','p25q3')?'Expliquei a Tereza, com a lei na mão, que não era exagero.':'Reli a Lei 7.716 com Tereza, artigo por artigo.');
 await j.narra('O vento levanta a barra da saia. Alguém, numa janela, começa a cantarolar.');
 j.fim('O caso do clube seguiu para a Justiça. O aviso do portão está no processo, numa folha plástica.');
}]};
