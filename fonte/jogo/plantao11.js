/* Plantão 11: Cinco dias. Marcas: 'quinto' (ok/x), 'samira' (contou/anotou/pediu). */
PLANTOES[11]={n:11,nome:'Cinco dias',questoes:['p11q1','p11q2','p11q3','p11q4','p11q5','p11q6','p11q7','p11q8','p11q9','p11q10','p11q11'],mural:'p11m1',
resumo:'O juiz decretou a prisão temporária de Heitor. São cinco dias, e o primeiro já está correndo.',
mudou:m=>[m.quinto==='ok'?'Heitor saiu no fim do prazo, como a lei manda. A investigação continuou.':'Heitor quase ficou preso além do prazo. Samira mostrou o relógio.',{contou:'Samira soube por mim que a família de Heitor ligou.',anotou:'O recado da família de Heitor está anotado, com hora.',pediu:'A família de Heitor falou direto com a advogada dele.'}[m.samira]||''].filter(Boolean),
fontes:[
{caso:'Os cinco dias de Heitor',rot:'real',txt:'STF, ADIs 3.360 e 4.109, sessão encerrada em 11/2/2022. A prisão temporária só cabe com cinco requisitos juntos, e prender para averiguar é proibido. Heitor e o galpão são inventados.',link:FL.temp},
{caso:'A fiança de Selma',rot:'comum',txt:'Uma pessoa é presa por crime com pena máxima de quatro anos, e a delegada decide sobre a fiança.'},
{caso:'“Mas o crime é grave!”',rot:'comum',txt:'Um pedido de prisão traz só a gravidade do crime. A Lei 15.272, de 2025, escreveu no CPP que isso não basta.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','manha','Dia 1, 10:00');
 j.poe('eu',19.4,12.1,90);j.poe('heitor',21.6,14.15,180,{senta:1});j.poe('samira',20.2,11.2,60);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',12.4,10.2,180);j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão 11','Cinco dias','Dia 1. Segunda-feira, dez da manhã.');
 await j.narra('O juiz leu o depoimento de Amaro, as etiquetas e o contrato do galpão. Decretou a prisão temporária de Heitor por cinco dias.');
 await j.fala('heitor','Isto é um engano. Eu alugo um galpão. Quem aluga casa responde pelo que o inquilino cozinha?');
 await j.fala('samira','Bom dia. Agora eu defendo Heitor. Celeste está com a Defensoria desde antes, e o que ela me contou fica comigo. Podem continuar sem gostar de mim.');
 await j.fala('samira','{nome}, meu cliente quer saber quem mandou prendê-lo. Explique você. Quero ver se aqui se explica direito.');
 await j.q('p11q1',{ok:async()=>{await j.fala('samira','Correto. A delegada pediu, o Ministério Público opinou, o juiz decidiu. Viu, Heitor? Não foi ela.');},x:async()=>{await j.fala('samira','Se fosse assim, eu já estaria no telefone. Leia o mandado: quem assina embaixo?');}});
 await j.fala('otavio','Cheguei com a folha. Preso hoje, às dez. Que dia eu escrevo aqui?');
 await j.q('p11q2',{ok:async()=>{await j.narra('Otávio escreve “sexta-feira” e circula duas vezes. Prende uma cópia na porta da custódia, na altura dos olhos de Heitor.');},x:async()=>{await j.fala('otavio','Hoje conta. Se eu começar amanhã, alguém fica preso um dia a mais por minha causa. Já vi isso de perto.');}});
 j.pista('O prazo','Prisão na segunda. Termina na sexta-feira.');
 j.decide('Expliquei a Heitor quem decretou a prisão e quando ela acaba.');
},
async j=>{
 await j.lugar('delegacia','tarde','Dia 2, 15:00');
 j.poe('eu',4.9,8,-90);j.poe('selma',2.5,8.1,90);j.poe('pmrui',2.4,6.7,70);j.poe('nelio',5.4,6.4,-120);j.poe('caique',4.9,9.4,-90);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('samira',14,2.9,130);
 await j.titulo('Dia 2','A fiança','Primeira ocorrência');
 await j.fala('pmrui','Ela estava no ônibus com uma arma na bolsa, enrolada num pano de prato. Sem autorização nenhuma.');
 await j.fala('selma','Era do meu pai. Ele morreu em maio. Eu ia levar para a casa do meu irmão, porque meu filho achou a gaveta.');
 await j.fala('caique','Porte de arma de uso permitido. A pena vai de dois a quatro anos. Ela tem família, endereço, tudo. Precisa esperar o juiz?');
 await j.q('p11q9',{ok:async()=>{await j.narra('Iracema arbitra a fiança e explica cada linha do recibo. Selma pergunta se o pano de prato pode voltar com ela. Pode.');},x:async()=>{await j.fala('iracema','Quatro, exatos, ainda é comigo. Passou disso, é com o juiz. Traga o recibo.');}});
 await j.fala('nelio','Então fiança vale para tudo, é só ter dinheiro.');
 await j.q('p11q10',{ok:async()=>{await j.fala('nelio','Certo. Para tudo, menos para o pior.');},x:async()=>{await j.fala('caique','A Constituição tem uma lista, Nélio. Eu decorei com música. Não vou cantar.');}});
 await j.narra('Do gabinete vem a voz de Samira. Ela não grita. Lê, e isso é pior.');
 await j.anda('eu',12.4,4.9);
 await j.fala('samira','Vocês prenderam meu cliente para investigar ou para ver no que dava? O Supremo separa as duas coisas.');
 await j.q('p11q4',{ok:async()=>{await j.fala('samira','Então mostrem os cinco. Li o pedido. Quatro estão ótimos. O quinto está cansado: “outras medidas não bastam” em uma linha só.');await j.fala('iracema','Tem razão. Vou escrever melhor. Ainda hoje.');},x:async()=>{await j.fala('samira','Não é uma lista de onde se escolhe. É uma soma. Se faltar uma parcela, meu cliente vai para casa.');}});
},
async j=>{
 await j.lugar('delegacia','manha','Dia 3, 09:00');
 j.poe('eu',10.4,2.4,-120);j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',7.6,2.4,60);j.poe('nelio',11.6,3.2,-130);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Dia 3','“Mas o crime é grave!”','Segunda ocorrência');
 await j.narra('Nélio trouxe um pedido de prisão preventiva de outro caso, para Otávio revisar. Tem uma página. A frase principal tem uma linha.');
 await j.fala('otavio','“O crime é muito grave e assusta a sociedade.” E mais nada. Assusta mesmo. Mas isto serve para qualquer crime desta gaveta.');
 await j.q('p11q6',{ok:async()=>{await j.fala('nelio','O que esta pessoa fez, e que perigo ela é agora. Está bem. Vou refazer.');},x:async()=>{await j.fala('otavio','Troque o nome do preso pelo meu. A frase continua servindo? Então ela não diz nada.');}});
 await j.fala('nelio','E o crime dela: pena de seis meses a dois anos. Cabe?');
 await j.q('p11q7',{ok:async()=>{await j.narra('Nélio faz a conta, suspira e risca a folha inteira. “Então nem cabia.”');},x:async()=>{await j.narra('Otávio abre o Código no artigo 313 e aponta com a tampa da caneta: dolosos, máxima, superior.');}});
 await j.fala('nelio','E se eu não pedir nada? O juiz vê que é sério e decreta sozinho.');
 await j.q('p11q5',{ok:async()=>{await j.fala('otavio','Desde 2019. O juiz espera alguém pedir. E alguém tem que pedir direito.');},x:async()=>{await j.fala('otavio','Já foi assim. Mudou em 2019. Está na minha lista, na linha verde.');}});
 await j.fala('caique','E o Heitor? Três dias, e a quarta foto do quadro continua branca.');
 await j.narra('Você folheia o contrato do galpão pela décima vez. O aluguel é baixo demais. Ninguém ganha dinheiro com aquele valor. Então Heitor ganha de outro jeito.');
 j.pista('O aluguel barato','Heitor cobrava quase nada pelo galpão. O dinheiro vinha de outro lugar.');j.ef({prova:3});
},
async j=>{
 await j.lugar('delegacia','noite','Dia 4, 20:10');
 j.poe('eu',9,7.85,0,{senta:1});j.poe('samira',11.4,6.2,-120);j.poe('heitor',21.6,14.15,180,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('otavio',9,.95,0,{senta:1});j.poe('caique',6.85,12.7,90,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Dia 4','O telefone da família','Chove como no primeiro dia');
 await j.toca('eu',{txt:'É o telefone da equipe.'});
 await j.voz('Boa noite. Eu sou filha do Heitor. Não liguei por causa do caso. Ele está tomando o remédio da pressão?');
 await j.fala('eu','Está. Tomou às oito, está anotado aqui.');
 await j.narra('Do outro lado, alguém respira. Samira está no corredor, guardando papéis.');
 await j.humana('samira','A família de Heitor ligou preocupada. Samira ainda não sabe.','O que você faz?',[
  {t:'Conto a Samira agora.',ef:{conf:4},m:'contou',d:'Contei a Samira que a família de Heitor ligou.',faz:async()=>{j.desliga();j.poe('eu',10,6.4,60);await j.fala('samira','Obrigada. Você não precisava. Vou ligar para ela.');await j.narra('Ela dá dois passos e volta. “Nem todo mundo aqui me contaria.”');}},
  {t:'Anoto o recado, com hora, e ponho na pasta.',ef:{leg:1,conf:1},m:'anotou',d:'Anotei o recado da família de Heitor na pasta.',faz:async()=>{j.desliga();await j.narra('20h14. Filha. Remédio da pressão: tomou às oito. Você assina. Amanhã, Samira vai ler e saber que alguém conferiu.');}},
  {t:'Passo o número de Samira para a moça.',ef:{conf:3},m:'pediu',d:'Passei à filha de Heitor o contato da advogada dele.',faz:async()=>{await j.voz('Já anotei. Obrigada, viu? De verdade.');j.desliga();await j.narra('Meio minuto depois, o telefone de Samira toca no corredor. Ela olha para você enquanto atende.');}}
 ],'samira');
 await j.explora('Último dia inteiro. Quem ainda tem uma ideia?',[
  {id:'cai',npc:'caique',rot:'Caíque',faz:async()=>{await j.fala('caique','Eu queria que o crime fosse hediondo. Sabe por quê? Para ter mais tempo. É feio pensar isso, né?');
   await j.q('p11q3',{ok:async()=>{await j.fala('caique','Trinta. Mas o prazo vem do crime, não da nossa vontade.');},x:async()=>{await j.fala('caique','Acho que é mais. Mas tanto faz. Não é, e a gente não pode querer que seja.');}});}},
  {id:'ira',npc:'iracema',rot:'Iracema',faz:async()=>{await j.fala('iracema','Se ele sair amanhã, eu não quero que combine história com as testemunhas. Existe alguma coisa entre a cela e a rua?');
   await j.q('p11q8',{ok:async()=>{await j.fala('iracema','Isso. Vou pedir a proibição de contato com Amaro e Ivone. Escrita, com motivo, como Samira me ensinou anteontem.');},x:async()=>{await j.fala('iracema','Tem um artigo com nove alternativas antes da cela. Leia o 319 em voz alta. Faz bem para nós dois.');}});}},
  {id:'hei',npc:'heitor',rot:'Heitor',livre:1,faz:async()=>{await j.fala('heitor','Você já perdeu alguma coisa por prazo? Eu já. Em negócio, quem espera ganha.');await j.narra('Ele diz isso olhando a folha de Otávio na porta.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('delegacia','tarde','Dia 5, 17:30');
 j.poe('eu',15.2,3,180);j.poe('iracema',15.2,.95,0,{senta:1});j.poe('samira',13.8,3,130);j.poe('naira',16.8,3.2,-150);j.poe('otavio',11.8,4.8,60);j.poe('jurandir',13,7.85,0,{senta:1});j.poe('caique',12.4,10.2,180);j.poe('heitor',21.6,14.15,180,{senta:1});
 await j.titulo('Dia 5','Fim do prazo','Caso principal');
 await j.fala('naira','Terminei os documentos do galpão. Nada com a letra dele. Nada com a conta dele. Sinto muito.');
 await j.fala('jurandir','A gente sabe que foi ele.');
 await j.fala('samira','“Saber” não é um artigo.');
 await j.narra('São cinco e meia. O telefone de Fausto já tocou duas vezes: agora ele quer Heitor preso “até segunda ordem”. Por escrito, não manda nada.');
 await j.fala('iracema','{nome}, decida comigo. E depois me diga o porquê.');
 await j.q('p11q11',{ok:async()=>{await j.fala('iracema','Então abra a porta. E que ele leve o remédio.');await j.narra('Otávio risca a sexta-feira na folha. Às seis em ponto, Heitor sai pela frente, com os cadarços na mão.');await j.fala('heitor','Surpreendente.');},
  x:async()=>{await j.narra('Samira tira do bolso um relógio pequeno, de corda. Põe na mesa, sem barulho.');await j.fala('samira','Faltam vinte e dois minutos. Depois disso, quem fica devendo explicação são vocês.');await j.fala('iracema','Ela está certa. Abram a porta.');}},{ok:{leg:10,prova:2,conf:5},x:{leg:-12,prova:-4,conf:-6},marca:'quinto',dOk:'Soltei Heitor no fim do prazo, mesmo achando que foi ele.',dX:'Quis segurar Heitor além do que a lei permite.'});
 await j.fala('samira',j.m('quinto')==='ok'?'Eu defendo pessoas em quem nem sempre acredito. Ajuda quando, do outro lado, tem gente que cumpre a regra.':'Eu defendo pessoas em quem nem sempre acredito. É para dias como este que eu existo.');
 await j.narra('Quando o carro de Heitor vira a esquina, Iracema apaga a luz da sala e fica um tempo no escuro.');
 await j.fala('iracema','A audiência no fórum é na manhã depois do feriado. Vamos com o que temos. E o que temos é limpo.');
 j.fim('Heitor saiu no fim dos cinco dias, com a proibição de procurar as testemunhas. O caso vai ao fórum com o que a equipe conseguiu do jeito certo.');
}]};
