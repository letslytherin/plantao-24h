/* Extra 12: De volta ao balcão (Legislação Estadual). Fora da história dos doze. */
PLANTOES[24]={n:24,extra:1,nome:'De volta ao balcão',questoes:Array.from({length:14},(x,i)=>'p24q'+(i+1)),
resumo:'Nilza foi demitida de uma escola estadual há quatro anos, por um erro que não era dela. A Justiça mandou que voltasse.',
mudou:m=>[{chave:'Nilza entrou na escola sozinha, pela porta da frente. O molho de chaves ainda era o mesmo.',junto:'Lúcia esperou Nilza no portão. As duas entraram conversando, como se fosse segunda-feira.'}[m.nilza]||''].filter(Boolean),
fontes:[{caso:'De volta ao balcão',rot:'comum',txt:'A lei prevê a volta de quem foi demitido ilegalmente. A escola, o processo e as pessoas são inventados.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','manha','08:20');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('nilza',2.5,8.1,90);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão extra 12','De volta ao balcão','Balcão da delegacia. Oito e vinte.');
 await j.fala('nilza','Preciso da cópia de um boletim antigo. É a folha que faltava para eu voltar a trabalhar.');
 await j.narra('Ela põe no balcão uma pasta azul, com elástico. Na etiqueta, a letra é caprichada: “Meu cargo”.');
 await j.fala('nilza','Sumiu dinheiro da merenda. Eu tinha a chave. Me demitiram em três semanas. Era erro de anotação de outra pessoa.');
 await j.q('p24q7',{ok:async()=>{await j.fala('nilza','Reintegração. Eu treinei falar essa palavra no espelho.');},x:async()=>{await j.fala('otavio','Demissão ilegal, a volta se chama reintegração. E ela recebe o que deixou de ganhar.');}});
 await j.fala('caique','E quem demite? O diretor da escola pode?');
 await j.q('p24q11',{});
 j.pista('A decisão','A Justiça declarou ilegal a demissão de Nilza.');
 j.decide('Mandei procurar o boletim antigo de Nilza.');
},
async j=>{
 await j.lugar('delegacia','manha','09:30');
 j.poe('eu',9,3.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('nilza',7.4,2.5,50);j.poe('caique',10.8,3,-140);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('09:30','O estatuto','Mesa de Otávio');
 await j.fala('nilza','Tem um rapaz no meu lugar. Ele é bom. Os meninos gostam dele. O que vai acontecer com ele?');
 await j.q('p24q8',{ok:async()=>{await j.fala('nilza','Então ele volta para onde estava. Ainda bem que não é castigo.');}});
 await j.fala('caique','Se eu passar no concurso do Estado, quanto tempo tenho para assumir?');
 await j.q('p24q9',{x:async()=>{await j.fala('otavio','São dois prazos, um depois do outro. E não use o relógio da lei federal.');}});
 await j.fala('caique','E depois disso eu já sou estável?');
 await j.q('p24q10',{ok:async()=>{await j.fala('otavio','Três anos chegando na hora. No seu caso, eu começaria a treinar hoje.');}});
 await j.fala('nilza','O colega que errou a anotação trabalhava em dois lugares. Nem sabia que era proibido. Vivia com sono.');
 await j.q('p24q12',{});
 j.pista('O colega','Acumulava dois cargos e errou a anotação da merenda.');
},
async j=>{
 await j.lugar('delegacia','manha','11:00');
 j.poe('eu',15.2,3,180);j.poe('caique',13.8,3.2,140);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('nilza',1.3,10,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('11:00','Sala da delegada','Iracema interrompe a papelada');
 await j.fala('iracema','Enquanto acham o boletim, vamos ver se vocês sabem em que casa trabalham.');
 await j.q('p24q1',{x:async()=>{await j.fala('iracema','A lista cresceu neste ano. Livro velho não conta isso.');}});
 await j.fala('caique','E quem manda em todas as delegacias?');
 await j.q('p24q2',{ok:async()=>{await j.fala('iracema','Último nível. Eu ainda estou no meio da escada.');}});
 await j.fala('caique','Um dia eu quero ser delegado. Ou agente. Ou os dois.');
 await j.q('p24q5',{});
 await j.fala('iracema','Já quiseram me mudar de cidade por telefone, uma vez. Pedi por escrito.');
 await j.q('p24q6',{ok:async()=>{await j.fala('iracema','Nunca escreveram. E eu continuo aqui.');}});
 j.decide(j.certa('p24q1','p24q2')?'Expliquei a Caíque quem é quem na segurança do Estado.':'Reli a lista dos órgãos de segurança, com as mudanças de 2026.');
},
async j=>{
 await j.lugar('delegacia','tarde','14:00');
 j.poe('eu',9,6.4,180);j.poe('naira',8,8.4,150);j.poe('jurandir',10.4,7.6,-150);j.poe('caique',12.4,10.2,180);j.poe('nilza',1.3,10,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});
 await j.titulo('14:00','O arquivo morto','Caixas até o teto');
 await j.explora('Procure o boletim de quatro anos atrás',[
  {id:'nai',npc:'naira',rot:'Naira',faz:async()=>{await j.fala('naira','Aqui está o laudo da época. A letra do caderno da merenda não é a de Nilza. Alguém leu isto?');j.pista('O laudo','A letra do caderno não é a de Nilza.');j.ef({prova:4});}},
  {id:'jur',npc:'jurandir',rot:'Jurandir',faz:async()=>{await j.fala('jurandir','Achei! Estava na caixa de “Feira”, porque o ano era o mesmo. Boletim, número e data.');j.pista('O boletim','Estava guardado na caixa errada.');j.ef({prova:4});}}]);
 await j.fala('naira','Naquele tempo pediram que eu “amaciasse” o laudo. Eu respondi com a Constituição do Estado.');
 await j.q('p24q3',{ok:async()=>{await j.fala('naira','Independência técnica e científica. Emoldurei e pus na parede.');}});
 await j.fala('jurandir','A escola vive pedindo guarda no portão. O prefeito diz que não é obrigado.');
 await j.q('p24q4',{x:async()=>{await j.fala('jurandir','O verbo é “poderão”. Prefeito adora esse verbo.');}});
 await j.fala('caique','O senhor nunca quis abrir uma lojinha nas horas vagas?');
 await j.q('p24q13',{ok:async()=>{await j.fala('jurandir','Hora vaga? Nunca me apresentaram.');}});
 await j.fala('caique','E como se sobe na carreira?');
 await j.q('p24q14',{ok:async()=>{await j.fala('jurandir','Porta por porta, depois a escada. Estou no corredor há um bom tempo.');}});
},
async j=>{
 await j.lugar('travessa','tarde','16:30',{seco:1});
 j.poe('eu',1.8,3.6,-150);j.poe('nilza',-.4,2.4,60);j.poe('lucia',-3.4,2.4,60);j.poe('caique',4.4,3.4,-100);
 await j.titulo('16:30','A caminho da escola','A pasta azul está completa');
 await j.narra('Você entrega a cópia. Nilza confere o número, a data e o nome dela. Confere de novo.');
 await j.fala('lucia','A sala dos professores guardou a sua caneca. Ninguém teve coragem de usar.');
 await j.humana('nilza','Nilza está pronta para ir. Mas não sai do lugar.','O que você diz?',[
  {t:'O cargo sempre foi seu. Pode entrar pela porta da frente.',ef:{conf:5},m:'chave',d:'Lembrei a Nilza que o cargo sempre foi dela.',faz:async()=>{await j.fala('nilza','Eu ainda tenho a chave. Nunca pediram de volta.');}},
  {t:'Quer que Lúcia vá com você?',ef:{conf:5},m:'junto',d:'Perguntei se Nilza queria companhia até a escola.',faz:async()=>{await j.fala('nilza','Quero. Só até o portão. Está bem, até a caneca.');}}],'nilza');
 await j.narra('No fim da travessa toca um sinal. É a hora da merenda.');
 j.fim('Nilza voltou ao cargo por reintegração. Na pasta azul, a última folha é a cópia do boletim.');
}]};
