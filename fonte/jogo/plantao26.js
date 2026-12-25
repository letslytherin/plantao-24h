/* Extra 14: Sexta sem água (Constitucional e Administrativo). Fora da história dos doze. */
PLANTOES[26]={n:26,extra:1,nome:'Sexta sem água',questoes:Array.from({length:16},(x,i)=>'p26q'+(i+1)),
resumo:'Cortaram a água da travessa numa sexta-feira à tarde. Dizem que foi roubo de hidrômetro. O papel diz outra coisa.',
mudou:m=>[{carta:'Dona Alzira escreveu a própria reclamação. A letra tremeu, mas o número da lei estava certo.',ajuda:'Lívia escreveu a reclamação, e Dona Alzira ditou. Nenhuma das duas aceitou tirar uma vírgula.'}[m.alzira]||''].filter(Boolean),
fontes:[{caso:'Sexta sem água',rot:'comum',txt:'A lei permite o corte por falta de pagamento, com aviso, mas não deixa começar na sexta-feira. A empresa, a travessa e as pessoas são inventadas.'}],
cenas:[
async j=>{
 await j.lugar('delegacia','tarde','15:10');
 j.poe('eu',4.9,8,-90);j.poe('caique',4.9,9.4,-90);j.poe('alzira',2.5,8.1,90);j.poe('moacir',3,9.6,70);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('Plantão extra 14','Sexta sem água','Balcão da delegacia. Três e dez, sexta-feira.');
 await j.fala('alzira','Roubaram a minha água! Abri a torneira e saiu um suspiro.');
 await j.fala('moacir','A minha também. E tem massa crescendo lá dentro. Pão não espera segunda-feira.');
 await j.narra('Alzira tira da bolsa um papel dobrado em oito. “Interrupção por falta de pagamento.” Data: hoje.');
 await j.q('p26q9',{ok:async()=>{await j.fala('alzira','Então nem foi roubo, nem podia. Hoje é sexta!');},x:async()=>{await j.fala('otavio','Com aviso, pode. Na sexta, não. E hoje é sexta.');}});
 await j.fala('caique','Mas quem manda na água? O prefeito, o governador, o Presidente?');
 await j.q('p26q1',{});
 j.pista('O papel do corte','Falta de pagamento, com corte iniciado em uma sexta-feira.');
 j.decide('Não registrei furto: li primeiro o papel da empresa.');
},
async j=>{
 await j.lugar('travessa','tarde','15:50');
 j.poe('eu',1.8,3.6,-150);j.poe('caique',4.4,3.4,-100);j.poe('alzira',-3.4,2.4,60);j.poe('otto',-.4,2.4,60);
 await j.titulo('15:50','Travessa das Flores','O carro-pipa de Otto');
 await j.fala('otto','Eu tenho permissão da prefeitura para trazer água. Sozinho, eu e o caminhão. A empresa grande é outra coisa.');
 await j.q('p26q10',{x:async()=>{await j.fala('otto','Eu passei por licitação também. Só que podem me tirar mais fácil.');}});
 await j.explora('Descubra por que cortaram a rua toda',[
  {id:'reg',em:[1.8,1],alt:1.7,rot:'Registro',faz:async()=>{await j.narra('Um lacre só, na entrada da travessa. Fecharam a rua inteira por causa de duas contas atrasadas.');j.pista('Um lacre para todos','A empresa fechou o registro da rua, e não o das casas.');j.ef({prova:4});}},
  {id:'alz',npc:'alzira',rot:'Dona Alzira',faz:async()=>{await j.fala('alzira','A minha conta está paga. Tenho todas numa lata de biscoito, desde 1994.');j.pista('A lata de biscoito','As contas de Dona Alzira estão pagas.');j.ef({prova:4});}}]);
 await j.fala('otto','Já é a quinta vez neste ano. A prefeitura não pode tomar o serviço dessa empresa?');
 await j.q('p26q11',{ok:async()=>{await j.fala('otto','Caducidade. Até o nome parece coisa velha caindo.');}});
 await j.fala('alzira','A prefeitura comprou canos novos no ano passado. Compraram até demais.');
 await j.q('p26q12',{});
},
async j=>{
 await j.lugar('delegacia','tarde','16:30');
 j.poe('eu',9,6.4,180);j.poe('livia',8,8.4,150);j.poe('alzira',10.4,7.6,-150);j.poe('caique',12.4,10.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('16:30','A defensora','Lívia chegou com a pasta aberta');
 await j.fala('livia','A senhora não precisa pagar advogado. Eu trabalho para quem precisa. Do outro lado, também haverá alguém.');
 await j.q('p26q8',{ok:async()=>{await j.fala('alzira','Então cada um tem o seu. Gostei.');}});
 await j.fala('caique','O juiz pode mandar a prefeitura trocar de empresa porque outra é melhor?');
 await j.q('p26q13',{x:async()=>{await j.fala('livia','O juiz olha se é legal. Se é a melhor ideia, quem escolhe é quem administra.');}});
 await j.fala('livia','E o juiz precisa decidir sem medo de ser mandado embora.');
 await j.q('p26q7',{});
 await j.fala('alzira','Eu pedi explicação à agência do Estado. Negaram. Isso foi há quatro dias.');
 await j.q('p26q16',{ok:async()=>{await j.fala('livia','Ainda dá tempo. Seis dias, para ser exata.');}});
 j.pista('O recurso','Alzira ainda está no prazo de dez dias.');
},
async j=>{
 await j.lugar('delegacia','tarde','17:20');
 j.poe('eu',9,3.2,180);j.poe('otavio',9,.95,0,{senta:1});j.poe('lucia',7.4,2.5,50);j.poe('caique',10.8,3,-140);j.poe('moacir',1.3,10,0,{senta:1});j.poe('iracema',15.2,.95,0,{senta:1});j.poe('jurandir',13,7.85,0,{senta:1});
 await j.titulo('17:20','Enquanto a água não volta','Mesa de Otávio');
 await j.narra('Lívia está ao telefone com a empresa. Na sala, cada um tem uma solução.');
 await j.fala('moacir','O governador devia tomar conta da cidade logo de uma vez!');
 await j.q('p26q2',{});
 await j.fala('caique','Ou o Presidente assina uma medida e cria o crime de cortar água na sexta.');
 await j.q('p26q6',{ok:async()=>{await j.fala('otavio','Ainda bem. Imagine acordar e descobrir que virou criminoso durante a noite.');}});
 await j.fala('moacir','Vou fundar um partido. O Partido do Pão. Só daqui do bairro.');
 await j.q('p26q3',{ok:async()=>{await j.fala('moacir','Nacional? Então vai precisar de muito forno.');}});
 await j.fala('lucia','O meu primo deputado promete investigar tudo. E diz que ninguém pode com ele.');
 await j.q('p26q4',{});
 await j.q('p26q5',{x:async()=>{await j.fala('otavio','Quase ninguém pode. Mas há uma exceção, e ela é bem estreita.');}});
 await j.fala('lucia','Eu só queria dar aula de manhã e trabalhar na biblioteca do Estado à tarde. Diziam que não podia.');
 await j.q('p26q15',{ok:async()=>{await j.fala('lucia','Pode! E os horários não se encostam. Vou me inscrever.');}});
 await j.fala('caique','O concurso da biblioteca é antigo. Será que ainda vale?');
 await j.q('p26q14',{});
},
async j=>{
 await j.lugar('travessa','noite','18:40',{seco:1});
 j.poe('eu',1.8,3.6,-150);j.poe('alzira',-.4,2.4,60);j.poe('livia',-3.4,2.4,60);j.poe('moacir',4.4,3.4,-100);
 await j.titulo('18:40','A torneira','Travessa das Flores');
 await j.narra('Um técnico corta o lacre. Primeiro vem o ar, depois um ronco, depois a água.');
 await j.fala('moacir','Salvou a massa! Amanhã tem pão. Hoje também, se ninguém tiver pressa.');
 await j.humana('alzira','Dona Alzira quer reclamar por escrito, para não acontecer de novo. Ela olha o papel em branco.','O que você sugere?',[
  {t:'Escreva a senhora mesma. Eu digo o número da lei.',ef:{conf:5,leg:2},m:'carta',d:'Dei a Dona Alzira o número da lei, e ela escreveu a reclamação.',faz:async()=>{await j.fala('alzira','Oito mil, novecentos e oitenta e sete. Parece telefone.');}},
  {t:'Dite para Lívia, do seu jeito.',ef:{conf:5},m:'ajuda',d:'Sugeri que Dona Alzira ditasse a reclamação para Lívia.',faz:async()=>{await j.fala('alzira','Comece assim: “Prezados senhores, hoje é sexta-feira”.');}}],'alzira');
 j.decide(j.certa('p26q9','p26q16')?'Achei no papel da empresa a data que resolvia o caso.':'Aprendi a olhar o dia da semana antes de olhar a dívida.');
 j.fim('A água voltou na mesma noite. A reclamação está protocolada, dentro do prazo, com cópia na lata de biscoito.');
}]};
