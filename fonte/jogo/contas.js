/* Contas do plantão: 30 aulas curtas de Raciocínio Lógico, Estatística e Contabilidade, duas por plantão nos doze, e seis no extra 8.
 c(id, cena depois da qual aparece, quem pede, matéria, assunto, fala, situação, desenho, passos, regra, questão)
 passo: [pergunta, resposta, dica, por quê]; resposta = número ou lista de opções com a posição da certa. No desenho, #1 vira a resposta do passo 1.
 As questões são criadas para treino. Conferência: node ../confere_contas.js */
window.CONTAS={};
(()=>{const RL='Raciocínio Lógico',ES='Estatística',CT='Contabilidade',GR='Gráficos e formato dos dados',AM='Amostragem',PB='Probabilidade';
const c=(id,cena,de,mat,tema,fala,sit,des,passos,mem,q)=>{const pl=+id.slice(1).split('q')[0];CONTAS[id]={pl,cena,de,mat,tema,fala,sit,des,passos,mem};QUESTOES[id]={mat,tema,conta:1,selo:'treino',art:'',link:'',f:mem,...q};};

/* ---------- Plantão 1 ---------- */
c('p1q91',1,'otavio',RL,'Dividir em partes','{nome}, me ajuda a dividir umas fichas? Eu poderia fazer sozinho. Mas aí você não aprende, e eu perco a companhia.',
'São 60 fichas para você e Caíque. Ele escreve rápido. Para cada ficha sua, ele faz duas. É como encher saquinhos iguais: 1 saquinho para você, 2 para ele.',
{sacos:[['Você',1],['Caíque',2]],v:2},[
['Quantos saquinhos existem ao todo?',3,'Some os seus com os dele: 1 + 2.','1 + 2 = 3 saquinhos iguais.'],
['As 60 fichas vão para 3 saquinhos iguais. Quantas ficam em cada um?',20,'Divida 60 por 3. Pense em 6 ÷ 3 e ponha o zero de volta.','60 ÷ 3 = 20 fichas em cada saquinho.'],
['Caíque tem 2 saquinhos. Quantas fichas ele faz?',40,'São 2 saquinhos de 20.','2 × 20 = 40 fichas. As suas são 20. Juntas, dão 60. Confere.']],
'Some as partes, ache quanto vale uma e depois multiplique.',
{e:'Três equipes dividiram 360 inquéritos em partes proporcionais a 2, 3 e 4. A equipe que recebeu mais inquéritos ficou com',o:['80.','120.','144.','160.','180.'],g:3,
p:['Essa é a equipe que recebeu menos: 2 × 40 = 80.','É a equipe do meio, 3 × 40 = 120. Também é o que daria se as partes fossem iguais.','Aqui o 4 virou 40%. Mas 4 é o número de partes, não a porcentagem.','As partes somam 2 + 3 + 4 = 9. Cada uma vale 360 ÷ 9 = 40. A maior equipe tem 4 partes: 4 × 40 = 160.','É a metade de 360. A maior equipe tem 4 partes de 9, e isso é menos que a metade.'],
pg:'As partes 2, 3 e 4 aparecem como se fossem a resposta. Primeiro descubra quanto vale uma parte.',dica:'Quantas partes existem ao todo? Some 2, 3 e 4.'});

c('p1q92',4,'caique',RL,'Porcentagem','{nome}, eu travo com porcentagem. Você me acompanha? Prometo não contar para a minha tia bióloga.',
'Vamos inventar um caixa com R$ 800. Sumiram 30% do dinheiro. Porcentagem é o dinheiro cortado em 100 pedaços. Para facilitar, corte em 10 pedaços: cada um é 10%.',
{dez:3,v:1},[
['Quanto é 10% de R$ 800?',80,'Para achar 10%, divida por 10. É só tirar um zero.','800 ÷ 10 = 80. Cada quadradinho vale R$ 80.'],
['Então quanto é 30% de R$ 800?',240,'30% são três pedaços de 10%. Faça 3 × 80.','3 × 80 = 240. Foi o que sumiu.'],
['Quanto ficou no caixa?',560,'Tire do total o que sumiu: 800 menos 240.','800 − 240 = 560. Repare: ficou 70%, que é 100% menos 30%.']],
'Ache 10%, monte a porcentagem e veja se a pergunta quer o que saiu ou o que ficou.',
{e:'Havia R$ 1.500 no caixa de uma loja. Foram retirados 20% desse valor e, depois, 10% do que restou. No caixa ficaram',o:['R$ 420.','R$ 1.050.','R$ 1.080.','R$ 1.200.','R$ 1.350.'],g:2,
p:['Isso é o que saiu: 300 + 120 = 420. A pergunta quer o que ficou.','Aqui os descontos foram somados: 30% de uma vez. Mas o segundo é só sobre o que restou.','20% de 1.500 são 300, e 1.500 − 300 = 1.200. Depois, 10% de 1.200 são 120, e 1.200 − 120 = 1.080.','É o valor depois da primeira retirada. Faltou a segunda.','Aqui só saíram 10%. Faltou a retirada de 20%.'],
pg:'Dois descontos seguidos não se somam. O segundo é calculado sobre um valor que já diminuiu.',dica:'Faça uma retirada de cada vez. A segunda usa o que sobrou.'});

/* ---------- Plantão 2 ---------- */
c('p2q91',1,'otavio',RL,'Regra de três','Antes de guardar a pasta, uma conta rápida. Só para treinar a mão. Os números são de mentira.',
'Imagine que em 3 noites chegam 24 caixas a um galpão, sempre no mesmo ritmo. Quantas chegam em 7 noites? O segredo é descobrir quanto chega em UMA noite.',
{t:[['Noites','Caixas'],['3','24'],['1','#1'],['7','#2']]},[
['Quantas caixas chegam em 1 noite?',8,'Reparta as 24 caixas pelas 3 noites.','24 ÷ 3 = 8 caixas por noite.'],
['E em 7 noites?',56,'Cada noite traz 8. São 7 noites.','7 × 8 = 56 caixas.']],
'Descubra quanto vale UM. Depois multiplique.',
{e:'Em uma hora, 5 agentes conferem 120 volumes. No mesmo ritmo, 8 agentes conferem, em uma hora,',o:['75 volumes.','123 volumes.','144 volumes.','192 volumes.','240 volumes.'],g:3,
p:['A conta foi virada ao contrário. Com mais agentes, o número de volumes tem de subir.','Aqui se somou 3, porque há 3 agentes a mais. Mas cada agente confere 24 volumes, e não 1.','Só entrou um agente a mais: 120 + 24 = 144. Entraram três.','Cada agente confere 120 ÷ 5 = 24. Oito agentes conferem 8 × 24 = 192.','É o dobro. Mas 8 não é o dobro de 5.'],
pg:'Antes de calcular, pergunte: a resposta tem de subir ou descer? Isso já elimina opções.',dica:'Quantos volumes um agente sozinho confere?'});

c('p2q92',3,'caique',RL,'Aumento e redução em porcentagem','Li numa planilha que “as ocorrências subiram”. Subiram quanto? Eu olho o número e ele olha para mim.',
'Imagine: eram 40 ocorrências num mês. No outro, foram 50. Quanto isso representa em porcentagem? Compare o aumento com o que havia ANTES.',
{t:[['Antes','Depois','Diferença'],['40','50','#1']]},[
['Quantas ocorrências a mais?',10,'Depois menos antes: 50 menos 40.','50 − 40 = 10 a mais.'],
['Quanto é 10% de 40, o número de antes?',4,'Tire um zero de 40.','40 ÷ 10 = 4. Cada 10% vale 4 ocorrências.'],
['10 é quantos por cento de 40? Pense: 4 é 10%, 8 é 20%, e 2 é 5%.',25,'10 = 8 + 2. Some as porcentagens deles.','8 é 20% e 2 é 5%. Então, 20 + 5 = 25. Subiu 25%.']],
'Diferença dividida pelo valor de ANTES.',
{e:'Em uma cidade, os roubos caíram de 80 para 60 em um ano. A redução foi de',o:['20%.','25%.','33,3%.','60%.','75%.'],g:1,
p:['20 é a diferença em número de roubos, não em porcentagem.','A diferença é 80 − 60 = 20. Antes eram 80. E 20 de 80 é a quarta parte: 25%.','Aqui se dividiu por 60, o valor de depois. O certo é comparar com o de antes, 80.','60 é quantos roubos ficaram, não uma porcentagem.','É a parte que ficou: 60 de 80. A pergunta quer a parte que caiu.'],
pg:'A opção com a diferença pura (20) e a que divide pelo valor final (33,3%) costumam estar lá esperando.',dica:'20 é que parte de 80?'});

/* ---------- Plantão 3 ---------- */
c('p3q91',2,'caique',ES,'Média','Enquanto a gente espera a perícia: em média, quanto será que eles demoram? “Em média” quer dizer o quê, mesmo?',
'Imagine quatro esperas: 20, 30, 40 e 50 minutos. Média é juntar tudo e repartir igual, como se todas as esperas tivessem durado o mesmo tempo.',
{fila:['20','30','40','50']},[
['Somando tudo, quantos minutos dá?',140,'Junte aos pares: 20 + 50 e 30 + 40.','20 + 30 + 40 + 50 = 140 minutos.'],
['Quantas esperas foram?',4,'Conte quantos números há na fila.','São 4 esperas.'],
['Qual é a média, em minutos?',35,'Reparta 140 por 4. A metade é 70. A metade de 70 é a resposta.','140 ÷ 4 = 35 minutos.']],
'Some tudo e divida por quantos são.',
{e:'Em cinco dias, a média foi de 12 ocorrências por dia. Nos quatro primeiros dias, houve 10, 14, 9 e 13. No quinto dia, houve',o:['11,5 ocorrências.','12 ocorrências.','14 ocorrências.','46 ocorrências.','60 ocorrências.'],g:2,
p:['É a média dos quatro primeiros dias. A pergunta quer o quinto.','É a média dos cinco dias. O quinto dia não precisa ser igual a ela.','Se a média é 12 em 5 dias, o total é 12 × 5 = 60. Os quatro dias somam 10 + 14 + 9 + 13 = 46. Falta 60 − 46 = 14.','É a soma dos quatro primeiros dias.','É o total dos cinco dias.'],
pg:'A questão dá a média e esconde um número. Faça o caminho de volta: média vezes quantidade dá o total.',dica:'Se a média é 12 e são 5 dias, qual é o total?'});

c('p3q92',4,'naira',ES,'Mediana e moda','Medi cinco fragmentos. Me diga o do meio e o que mais se repete. Sem pressa. Só não vale chutar perto de mim.',
'As medidas, em milímetros: 7, 3, 9, 3, 8. Mediana é a do meio, com a fila em ordem. Moda é a que mais aparece.',
{fila:['3','3','7','8','9'],meio:[2],antes:['7','3','9','3','8']},[
['Primeiro, a ordem. Qual é a menor medida?',3,'Procure o menor número da fila.','A fila em ordem fica 3, 3, 7, 8, 9.'],
['Agora, em ordem: 3, 3, 7, 8, 9. Qual fica bem no meio?',7,'Devem sobrar dois números de cada lado.','7. Há dois antes e dois depois. Essa é a mediana.'],
['Qual medida aparece mais vezes?',3,'Só um número se repete.','3 aparece duas vezes. Essa é a moda.'],
['Se fossem seis medidas (3, 3, 7, 8, 9, 9), haveria dois números no meio: 7 e 8. A mediana é o ponto entre eles. Qual?',7.5,'Some 7 com 8 e divida por 2. Use a vírgula.','7 + 8 = 15. E 15 ÷ 2 = 7,5.']],
'Mediana: ponha em ordem e pegue o meio. Moda: o que mais aparece.',
{e:'Em seis dias, uma delegacia registrou 4, 9, 2, 7, 4 e 10 ocorrências. A mediana e a moda desses números são, respectivamente,',o:['5,5 e 4.','4,5 e 4.','6 e 4.','4 e 5,5.','5,5 e 10.'],g:0,
p:['Em ordem: 2, 4, 4, 7, 9, 10. No meio estão 4 e 7, que somam 11. E 11 ÷ 2 = 5,5. O que mais aparece é o 4.','Aqui se pegou o meio da fila fora de ordem: 2 e 7. Antes, ordene.','6 é a média: 36 ÷ 6 = 6. A pergunta quer a mediana.','Os valores estão trocados. “Respectivamente” pede primeiro a mediana e depois a moda.','A mediana está certa. Mas 10 é o maior número, não o que mais se repete.'],
pg:'A lista vem fora de ordem de propósito. E “respectivamente” cobra a ordem das respostas.',dica:'Reescreva a lista do menor para o maior.'});

/* ---------- Plantão 4 ---------- */
c('p4q91',4,'otavio',CT,'Ativo, passivo e patrimônio líquido','Contabilidade assusta pelo nome. No fundo, é uma pergunta só: se você pagar tudo o que deve, quanto sobra?',
'Uma banca de feira tem R$ 300 em dinheiro e R$ 900 em mercadorias. Um freguês deve R$ 200 a ela. E ela deve R$ 500 ao fornecedor.',
{cont:[['Tem ou vai receber','Ativo'],['Dinheiro','300'],['Mercadorias','900'],['Freguês deve','200'],['Total','#1']],dir:[['Deve','Passivo'],['Fornecedor','500'],['Sobra (PL)','#3']]},[
['Junte tudo o que ela tem ou vai receber. Esse é o ativo. Quanto dá?',1400,'O que o freguês deve também conta: 300 + 900 + 200.','300 + 900 + 200 = 1.400. Dinheiro e mercadoria são bens. O que vai receber é direito.'],
['Quanto ela deve? Esse é o passivo.',500,'Olhe a dívida com o fornecedor.','500. Dívida também se chama obrigação.'],
['Pagando tudo, quanto sobra? Esse é o patrimônio líquido, o PL.',900,'Tire do ativo o passivo: 1.400 menos 500.','1.400 − 500 = 900.']],
'Ativo (o que tem) menos passivo (o que deve) é o patrimônio líquido.',
{e:'Uma empresa tem bens de R$ 50 mil, direitos de R$ 30 mil e obrigações com terceiros de R$ 45 mil. Seu patrimônio líquido é de',o:['R$ 5 mil.','R$ 35 mil.','R$ 45 mil.','R$ 80 mil.','R$ 125 mil.'],g:1,
p:['Aqui faltaram os direitos. O que a empresa vai receber também é dela.','O ativo é bens mais direitos: 50 + 30 = 80. Menos as obrigações: 80 − 45 = 35.','É só a dívida, o passivo.','É o ativo inteiro. Faltou tirar o que ela deve.','Aqui a dívida foi somada. Dívida diminui o que sobra.'],
pg:'“Direitos” parece assunto de lei, mas em Contabilidade é dinheiro a receber. Entra no ativo.',dica:'Bens e direitos ficam do mesmo lado. Obrigações, do outro.'});

c('p4q92',5,'otavio',CT,'Receita, despesa e competência','Fechei o cartório, mas não fechei a cabeça. Uma última: vender fiado já é ganhar?',
'Em março, a banca vendeu R$ 2.000. No mesmo mês, gastou R$ 1.200 com o custo do que vendeu e R$ 300 de aluguel. Parte da venda foi fiado e só será paga em abril.',
{t:[['Março','R$'],['Receita (vendas)','2.000'],['Gastos do mês','#1'],['Resultado','#2']]},[
['Quanto foram os gastos de março?',1500,'Some 1.200 com 300.','1.200 + 300 = 1.500.'],
['Qual foi o resultado do mês?',500,'O que entrou de venda menos os gastos: 2.000 menos 1.500.','2.000 − 1.500 = 500. Sobrou, então é lucro. Se faltasse, seria prejuízo.'],
['A parte fiado só será paga em abril. Em que mês essa venda conta?',[['Em março, quando vendeu','Em abril, quando recebeu'],0],'A Contabilidade olha o mês em que o fato aconteceu, não o mês do dinheiro.','Em março. Isso se chama [b]regime de competência[/b]: vale a data do fato, não a do pagamento.']],
'Competência: conta quando acontece, não quando o dinheiro anda.',
{e:'Em março, uma loja vendeu R$ 8 mil a prazo, para receber em abril. No mesmo mês, teve despesas de R$ 5 mil, que só pagou em abril. Pelo regime de competência, o resultado de março foi',o:['zero, pois nenhum dinheiro entrou nem saiu.','prejuízo de R$ 5 mil, pois a venda é de abril.','lucro de R$ 8 mil, pois a despesa é de abril.','lucro de R$ 13 mil, somando venda e despesa.','lucro de R$ 3 mil, pois venda e despesa são de março.'],g:4,
p:['Isso é olhar só o dinheiro, o chamado regime de caixa. A questão pede competência.','A venda aconteceu em março. É em março que ela conta.','A despesa também aconteceu em março, mesmo paga depois.','Despesa diminui o resultado. Nunca se soma à venda.','Venda e despesa aconteceram em março: 8 − 5 = 3. A data do pagamento não importa.'],
pg:'As datas de pagamento estão ali para distrair. Em competência, ignore quando o dinheiro andou.',dica:'Em que mês cada coisa aconteceu?'});

/* ---------- Plantão 5 ---------- */
c('p5q91',2,'jurandir',RL,'Negação de “todo” e de “e”','Ele me disse que todo celular da banca tem nota. Quantos sem nota eu preciso achar para a frase cair?',
'A frase é: “Todo celular da banca tem nota fiscal”. São 8 celulares na toalha. Negar uma frase não é dizer o oposto exagerado. É dizer só o bastante para ela ser mentira.',
{fila:['nota','nota','nota','nota','nota','nota','nota','?']},[
['Quantos celulares sem nota bastam para a frase ser mentira?',1,'Ele disse TODO. Se um escapar, já não é todo.','Basta 1. Os outros 7 podem ter nota, e a frase já caiu.'],
['Então, qual é a negação de “Todo celular tem nota”?',[['Nenhum celular tem nota','Algum celular não tem nota','Todo celular é sem nota'],1],'Você só precisou de um.','“Algum celular não tem nota.” Dizer “nenhum” é exagero: não precisa de tanto.'],
['Agora uma frase com E: “Choveu e faltou luz”. Se choveu, mas NÃO faltou luz, a frase é…',[['verdadeira','mentira'],1],'O E promete as duas coisas.','Mentira. Com E, basta uma parte falhar.'],
['Qual é a negação de “Choveu e faltou luz”?',[['Não choveu e não faltou luz','Não choveu ou não faltou luz','Choveu ou faltou luz'],1],'Basta uma falhar. Qual palavrinha diz “uma ou outra”?','“Não choveu [b]ou[/b] não faltou luz.” Negue as duas partes e troque o E por OU.']],
'Todo vira “algum não”. E vira OU, com as duas partes negadas.',
{e:'A negação da frase “Todos os agentes fizeram o curso e a prova foi adiada” é',o:['Nenhum agente fez o curso e a prova não foi adiada.','Todos os agentes fizeram o curso ou a prova foi adiada.','Algum agente não fez o curso e a prova não foi adiada.','Algum agente não fez o curso ou a prova não foi adiada.','Nenhum agente fez o curso ou a prova não foi adiada.'],g:3,
p:['Dois erros: “todos” não vira “nenhum”, e o E tinha de virar OU.','Só o E mudou. Faltou negar as duas partes.','As partes foram negadas do jeito certo, mas o E ficou. Tinha de virar OU.','“Todos fizeram” vira “algum não fez”. O E vira OU. “Foi adiada” vira “não foi adiada”.','O OU está certo, mas “todos” não vira “nenhum”. Vira “algum não”.'],
pg:'“Nenhum” é a isca de quase toda negação de “todo”. E uma das opções sempre esquece de trocar o E.',dica:'Primeiro troque o E por OU e risque as opções que ficaram com E.'});

c('p5q92',4,'caique',RL,'Se… então','“Se a banca abre, ele está na feira.” Se ele está na feira, então a banca abriu? Não, né? Ou sim? Me ajuda.',
'A regra é: “Se a banca abre, o vendedor está na feira”. Ela é uma promessa. Só promete uma coisa: o que acontece quando a banca abre.',
{t:[['A banca abriu?','Ele está na feira?','A promessa'],['sim','sim','cumprida'],['sim','não','#1'],['não','sim ou não','não foi testada']]},[
['Quando essa promessa é quebrada?',[['Abriu e ele não estava','Não abriu e ele estava','Não abriu e ele não estava'],0],'Só dá para quebrar a promessa quando a banca abre.','Abriu e ele não estava. É o único jeito de um “se… então” ser falso.'],
['Hoje ele NÃO está na feira. A promessa é verdadeira. A banca abriu?',[['Abriu','Não abriu','Não dá para saber'],1],'Se tivesse aberto, ele estaria lá.','Não abriu. Se tivesse aberto, ele estaria na feira.'],
['Hoje ele ESTÁ na feira. A banca abriu?',[['Abriu','Não abriu','Não dá para saber'],2],'Ele pode ter ido só comer pastel.','Não dá para saber. A promessa não diz por que ele vai à feira.']],
'Para virar um “se… então”: troque a ordem e negue as duas partes.',
{e:'A frase “Se o alarme toca, a equipe sai” é equivalente a',o:['Se a equipe sai, o alarme toca.','Se o alarme não toca, a equipe não sai.','Se a equipe não sai, o alarme não toca.','O alarme toca e a equipe sai.','O alarme toca ou a equipe não sai.'],g:2,
p:['Só trocou a ordem. A equipe pode sair por outro motivo.','Negou, mas não trocou a ordem. A equipe pode sair mesmo sem alarme.','Trocou a ordem e negou as duas partes. Se a equipe não saiu, o alarme não pode ter tocado.','O “se” não garante que o alarme tocou. Aqui se afirma que tocou.','Com OU, o certo seria o contrário: “o alarme não toca ou a equipe sai”.'],
pg:'A troca de ordem sem negar é o erro mais fácil de cometer, porque soa natural.',dica:'A equipe ficou parada. O alarme pode ter tocado?'});

/* ---------- Plantão 6 ---------- */
c('p6q91',1,'naira',RL,'Conjuntos','Dois aparelhos, duas listas de contatos, e gente repetida nas duas. Quem soma direto conta a mesma pessoa duas vezes.',
'Imagine que um celular tem 18 contatos e o outro tem 15. Sete pessoas estão nas duas listas. Quantas pessoas diferentes existem?',
{venn:['Celular 1','Celular 2','#1','7','#2']},[
['Das 18 do celular 1, quantas estão SÓ nele?',11,'Tire as 7 que também estão no outro.','18 − 7 = 11.'],
['Das 15 do celular 2, quantas estão SÓ nele?',8,'Tire as mesmas 7.','15 − 7 = 8.'],
['Quantas pessoas diferentes ao todo?',26,'Some os três pedaços do desenho: 11, 7 e 8.','11 + 7 + 8 = 26. Se somasse 18 + 15 = 33, contaria 7 pessoas duas vezes.']],
'Comece por quem está nos dois. Depois tire esse grupo de cada lado.',
{e:'De 50 policiais, 30 fizeram o curso de informática, 25 fizeram o de direção e 10 fizeram os dois. O número de policiais que não fizeram nenhum dos cursos é',o:['5.','10.','15.','20.','45.'],g:0,
p:['Só informática: 30 − 10 = 20. Só direção: 25 − 10 = 15. Com os dois: 20 + 15 + 10 = 45. Faltam 50 − 45 = 5.','São os que fizeram os dois cursos.','São os que fizeram só direção.','São os que fizeram só informática.','São os que fizeram pelo menos um curso. A pergunta quer os que ficaram de fora.'],
pg:'Todos os números do meio do caminho aparecem como opção. Releia a pergunta antes de marcar.',dica:'Desenhe dois círculos e comece pelo 10, no meio.'});

c('p6q92',5,'samira',RL,'Tabela-verdade','Para eu aceitar a entrada, preciso de mandado E de dia. Uma das duas só, não serve. Quantas combinações me deixam satisfeita?',
'Cada frase pode ser verdadeira (V) ou falsa (F). Vamos juntar duas: “tinha mandado” e “era de dia”. A tabela mostra todas as combinações, uma por linha.',
{t:[['Tinha mandado','Era de dia','Com E','Com OU'],['V','V','V','V'],['V','F','F','V'],['F','V','F','V'],['F','F','F','F']]},[
['Quantas linhas de combinação a tabela tem?',4,'Conte as linhas, sem o título.','4 linhas. São 2 jeitos para a primeira frase vezes 2 para a segunda: 2 × 2 = 4.'],
['Na coluna “Com E”, quantas linhas são V?',1,'O E exige as duas verdadeiras.','Só 1: quando as duas são verdadeiras.'],
['Na coluna “Com OU”, quantas linhas são V?',3,'O OU se contenta com uma.','3. O OU só é falso quando as duas são falsas.']],
'Cada frase nova dobra as linhas: 2, 4, 8, 16.',
{e:'A tabela-verdade de uma proposição composta por três proposições simples distintas tem',o:['3 linhas.','6 linhas.','8 linhas.','9 linhas.','16 linhas.'],g:2,
p:['3 é o número de frases, não de linhas.','Aqui se somou: 2 + 2 + 2 = 6. As combinações se multiplicam.','Cada frase tem 2 valores. São três: 2 × 2 × 2 = 8 linhas.','Aqui se fez 3 × 3 = 9. Mas cada frase só tem 2 valores, V ou F.','Seria com quatro frases: 2 × 2 × 2 × 2 = 16.'],
pg:'Os números 6 e 9 parecem naturais para quem vê o 3. Lembre: a cada frase, dobra.',dica:'Com uma frase, 2 linhas. Com duas, 4. E com três?'});

/* ---------- Plantão 7 ---------- */
c('p7q91',2,'otavio',ES,'Probabilidade simples','Às quatro e meia da manhã eu organizo canetas. Se eu pegar uma sem olhar, qual é a chance de vir a vermelha?',
'Há 8 canetas na gaveta. Duas são vermelhas. Probabilidade é a parte que eu quero, dividida pelo total.',
{fila:['●','●','○','○','○','○','○','○'],meio:[0,1]},[
['Quantas canetas há ao todo?',8,'Conte todas as bolinhas.','8 canetas. Esse número vai embaixo.'],
['Quantas são as que eu quero, as vermelhas?',2,'São as bolinhas cheias.','2 vermelhas. Esse número vai em cima.'],
['A chance é 2 em 8. É como 1 em 4. Quanto dá em porcentagem?',25,'Corte 100 em 4 pedaços iguais.','100 ÷ 4 = 25. A chance é de 25%.']],
'O que eu quero, dividido pelo total.',
{e:'Uma caixa tem 5 lacres azuis, 4 verdes e 3 brancos. Retirando um lacre ao acaso, a probabilidade de ele não ser azul é',o:['1/4.','1/3.','5/12.','7/12.','5/7.'],g:3,
p:['É a chance de ser branco: 3 em 12.','É a chance de ser verde: 4 em 12.','É a chance de ser azul. A pergunta diz “não ser azul”.','O total é 5 + 4 + 3 = 12. Os que não são azuis: 4 + 3 = 7. Então, 7 em 12.','Aqui os azuis foram divididos pelos outros 7. Embaixo vai sempre o total, 12.'],
pg:'A palavra “não” muda tudo, e a chance de ser azul está lá para quem leu depressa.',dica:'Quantos lacres há ao todo? E quantos não são azuis?'});

c('p7q92',5,'caique',ES,'Pelo menos um','Sobrou uma fatia. Jurandir quer jogar duas moedas: se sair pelo menos uma cara, a fatia é dele. Isso é justo?',
'São duas moedas. Escreva todos os jeitos de elas caírem. “Pelo menos uma cara” quer dizer uma ou duas. É mais fácil achar o contrário: nenhuma.',
{t:[['1ª moeda','2ª moeda'],['cara','cara'],['cara','coroa'],['coroa','cara'],['coroa','coroa']]},[
['De quantos jeitos as duas moedas podem cair?',4,'Conte as linhas da tabela.','2 × 2 = 4 jeitos.'],
['Em quantos deles não sai NENHUMA cara?',1,'As duas têm de ser coroa.','Só 1: coroa e coroa.'],
['Então, em quantos sai pelo menos uma cara?',3,'Tire do total o jeito sem nenhuma cara.','4 − 1 = 3.'],
['3 em 4. Quanto dá em porcentagem?',75,'1 em 4 é 25%. São três desses.','3 × 25 = 75. A chance é de 75%. Não é justo, e Jurandir sabia.']],
'Pelo menos um = tudo menos nenhum.',
{e:'Uma moeda honesta é lançada três vezes. A probabilidade de sair pelo menos uma cara é',o:['1/8.','3/8.','1/2.','3/4.','7/8.'],g:4,
p:['É a chance de não sair nenhuma cara. Faltou tirar do total.','É a chance de sair exatamente uma cara. “Pelo menos uma” aceita também duas e três.','É a chance de um lançamento só.','É a resposta para dois lançamentos. Aqui são três.','São 2 × 2 × 2 = 8 jeitos. Só 1 não tem cara. Sobram 8 − 1 = 7. Então, 7 em 8.'],
pg:'“Pelo menos uma” e “exatamente uma” são perguntas diferentes, e as duas respostas aparecem.',dica:'Em quantos jeitos sai coroa, coroa e coroa?'});

/* ---------- Plantão 8 ---------- */
c('p8q91',2,'otavio',CT,'Estoque e custo da mercadoria vendida','A loja vai ter de refazer as contas do estoque. Não muda nada na investigação. Mas serve para a sua prova.',
'Vamos inventar os números. A loja tinha R$ 500 em mercadorias e comprou mais R$ 300. No fim do mês, sobraram R$ 200 na prateleira. O que não está mais lá foi vendido.',
{t:[['Estoque','R$'],['Tinha','500'],['Comprou','+ 300'],['Sobrou','− 200'],['Saiu (custo do que vendeu)','#2']]},[
['Tinha mais comprou. Quanto a loja teve para vender?',800,'Some 500 com 300.','500 + 300 = 800.'],
['Sobraram 200. Quanto saiu da prateleira?',600,'Tire o que sobrou: 800 menos 200.','800 − 200 = 600. É o custo da mercadoria vendida, o [b]CMV[/b].'],
['Essas mercadorias foram vendidas por R$ 1.000. Qual foi o lucro bruto?',400,'Venda menos o custo do que foi vendido.','1.000 − 600 = 400. É “bruto” porque ainda faltam aluguel, luz e outras despesas.']],
'CMV: tinha, mais comprou, menos o que sobrou.',
{e:'Uma loja começou o mês com estoque de R$ 20 mil, comprou R$ 50 mil em mercadorias e terminou com estoque de R$ 15 mil. As vendas do mês foram de R$ 90 mil. O lucro bruto foi de',o:['R$ 5 mil.','R$ 35 mil.','R$ 40 mil.','R$ 55 mil.','R$ 75 mil.'],g:1,
p:['Aqui o estoque final foi somado: 20 + 50 + 15 = 85. O que sobrou não foi vendido, então se tira.','O custo do que saiu é 20 + 50 − 15 = 55. O lucro bruto é 90 − 55 = 35.','Aqui se fez vendas menos compras: 90 − 50 = 40. Faltou olhar os estoques.','É o custo da mercadoria vendida. Falta tirar das vendas.','Aqui se tirou só o estoque final das vendas: 90 − 15 = 75.'],
pg:'O CMV aparece como opção. Quem para no meio da conta marca o custo no lugar do lucro.',dica:'São duas contas. Primeiro, quanto custou o que saiu?'});

c('p8q92',4,'caique',CT,'Depreciação','Quebraram a mesa do dominó. Ela já estava velhinha. Quanto vale uma mesa velhinha?',
'Imagine que a mesa custou R$ 600 e dura 5 anos. No fim, ainda daria para vendê-la por R$ 100. A cada ano ela perde o mesmo valor. Essa perda se chama depreciação.',
{t:[['Mesa','R$'],['Custou','600'],['No fim vale','100'],['Perde ao todo','#1'],['Perde por ano','#2']]},[
['Quanto a mesa perde de valor nos 5 anos?',500,'De 600 ela cai até 100.','600 − 100 = 500. Só isso se perde. Os 100 finais ficam.'],
['Quanto ela perde por ano?',100,'Reparta 500 por 5 anos.','500 ÷ 5 = 100 por ano.'],
['Depois de 2 anos, quanto ela já perdeu?',200,'São 2 anos de 100.','2 × 100 = 200.'],
['Então, quanto a mesa vale depois de 2 anos?',400,'Tire a perda do preço: 600 menos 200.','600 − 200 = 400. É o [b]valor contábil[/b].']],
'Custo menos valor final, dividido pelos anos: é a perda de cada ano.',
{e:'Um veículo custou R$ 80 mil. Sua vida útil é de 5 anos, e o valor residual é de R$ 20 mil. Pela depreciação linear, seu valor contábil depois de 3 anos é de',o:['R$ 24 mil.','R$ 32 mil.','R$ 36 mil.','R$ 44 mil.','R$ 68 mil.'],g:3,
p:['Aqui a perda foi tirada de 60 mil: 60 − 36 = 24. Tem de ser tirada do custo, 80 mil.','Aqui se esqueceu o valor residual: 80 ÷ 5 = 16 por ano, e 80 − 48 = 32.','É quanto o veículo já perdeu. A pergunta quer quanto ele ainda vale.','Perde ao todo 80 − 20 = 60. Por ano, 60 ÷ 5 = 12. Em 3 anos, 3 × 12 = 36. Vale 80 − 36 = 44.','É o valor depois de um ano só: 80 − 12 = 68.'],
pg:'O valor residual entra só no começo, para saber quanto se perde. Depois, a perda sai do custo inteiro.',dica:'Quanto o veículo perde ao todo? Ele não chega a zero.'});

/* ---------- Plantão 9 ---------- */
c('p9q91',2,'otavio',CT,'Débito e crédito','Quando a noite pesa, eu faço lançamento contábil. Todo valor que entra num lugar saiu de outro. Isso me acalma.',
'A delegacia de faz de conta comprou uma mesa por R$ 300, à vista. Em Contabilidade, todo fato tem dois lados do mesmo tamanho: o débito e o crédito. Aqui, eles não querem dizer “dívida” nem “dinheiro na conta”. São só os nomes dos lados.',
{cont:[['Débito','lado esquerdo'],['Mesa','300']],dir:[['Crédito','lado direito'],['Dinheiro (caixa)','#3']]},[
['O que ENTROU na delegacia?',[['A mesa','O dinheiro'],0],'O que ela tem agora e não tinha antes?','A mesa. Bem que entra vai no [b]débito[/b].'],
['O que SAIU?',[['A mesa','O dinheiro'],1],'Com o que ela pagou?','O dinheiro. Bem que sai vai no [b]crédito[/b].'],
['No débito está 300. Quanto tem de estar no crédito?',300,'Os dois lados são sempre iguais.','300. Débito e crédito têm sempre o mesmo valor.'],
['Se a compra fosse fiado, o dinheiro não sairia. Nasceria uma dívida com a loja. De que lado ela fica?',[['Débito','Crédito'],1],'A mesa já está no débito. Falta o outro lado.','Crédito. Dívida que nasce é anotada no crédito.']],
'Bem que entra: débito. Bem que sai ou dívida que nasce: crédito.',
{e:'Uma empresa comprou mercadorias para revenda, a prazo, por R$ 2 mil. O registro correto é',o:['débito em Mercadorias e crédito em Fornecedores.','débito em Fornecedores e crédito em Mercadorias.','débito em Mercadorias e crédito em Caixa.','débito em Caixa e crédito em Fornecedores.','débito em Mercadorias e crédito em Receita de vendas.'],g:0,
p:['A mercadoria entrou: débito. A dívida com o fornecedor nasceu: crédito.','Os lados estão trocados. Assim, a mercadoria estaria saindo.','Seria a compra à vista. A prazo, o caixa não se mexe.','Nenhum dinheiro entrou no caixa.','Houve compra, não venda. Não existe receita aqui.'],
pg:'“A prazo” é a palavra que decide. Ela tira o Caixa da conta e põe Fornecedores.',dica:'O que entrou? E, se o dinheiro não saiu, o que nasceu?'});

c('p9q92',4,'caique',RL,'Contagem','Vou trocar o segredo da minha gaveta. São três rodinhas. Quantos segredos dá para fazer?',
'Cada rodinha vai de 1 a 5. Caíque não quer repetir número. Para contar, preencha uma casa de cada vez e multiplique.',
{fila:['#1','#2','#3']},[
['Quantos números podem ir na 1ª rodinha?',5,'De 1 a 5, tudo está livre.','5 opções.'],
['Um número já foi usado. Quantos sobram para a 2ª?',4,'Eram 5. Tire um.','4 opções.'],
['E para a 3ª?',3,'Dois já foram usados.','3 opções.'],
['Quantos segredos dá para fazer ao todo?',60,'Multiplique as casas: 5 vezes 4 dá 20. E 20 vezes 3?','5 × 4 × 3 = 60 segredos.']],
'Uma casa para cada escolha. Preencha e multiplique.',
{e:'Entre 6 servidores, serão escolhidos um presidente, um secretário e um relator. Ninguém pode ocupar duas funções. O número de escolhas possíveis é',o:['18.','20.','120.','216.','720.'],g:2,
p:['Aqui se fez 6 × 3 = 18. O número de servidores vezes o de funções não conta as escolhas.','É o número de trios sem função definida. Aqui a função importa: ser presidente é diferente de ser relator.','São 6 opções para presidente, 5 para secretário e 4 para relator: 6 × 5 × 4 = 120.','Aqui se repetiu gente: 6 × 6 × 6 = 216. Ninguém pode acumular função.','Seria pôr os 6 em 6 lugares. São só 3 funções.'],
pg:'“Ninguém pode ocupar duas funções” quer dizer que o número diminui a cada casa.',dica:'Faça três casas. Quantas pessoas cabem na primeira?'});

/* ---------- Plantão 10 ---------- */
c('p10q91',0,'naira',RL,'Grupos em que a ordem não importa','Cinco nomes no quadro. Se eu ligar cada um com todos os outros, de quantos fios eu preciso?',
'São 5 nomes. Cada fio liga dois. O fio de Ana para Beto é o mesmo fio de Beto para Ana. Quando a ordem não muda nada, é preciso tirar os repetidos.',
{t:[['Pergunta','Resposta'],['Pontas ao todo','#2'],['Fios de verdade','#3'],['Ordens de um trio','#4']]},[
['Cada nome se liga a quantos outros?',4,'São 5 nomes. Ele não se liga a si mesmo.','5 − 1 = 4.'],
['5 nomes, com 4 ligações cada. Quanto dá?',20,'Multiplique 5 por 4.','5 × 4 = 20. Mas aqui cada fio foi contado duas vezes, uma em cada ponta.'],
['Cada fio foi contado 2 vezes. Quantos fios são de verdade?',10,'Divida por 2.','20 ÷ 2 = 10 fios.'],
['E se fossem trios? Três pessoas podem trocar de lugar de quantos jeitos?',6,'Três casas: 3 opções, depois 2, depois 1.','3 × 2 × 1 = 6. Então, em trios, cada grupo aparece 6 vezes. Divida por 6.']],
'Conte com ordem. Depois divida pelas repetições: 2 na dupla, 6 no trio.',
{e:'De uma equipe com 8 agentes, será formada uma comissão de 3, sem funções definidas. O número de comissões possíveis é',o:['56.','168.','336.','512.','1.680.'],g:0,
p:['Com ordem: 8 × 7 × 6 = 336. Cada trio foi contado 6 vezes: 336 ÷ 6 = 56.','Aqui se dividiu por 2: 336 ÷ 2 = 168. Num trio, as repetições são 6.','É a conta com ordem. Faltou dividir por 6, porque não há funções definidas.','Aqui se repetiu gente: 8 × 8 × 8 = 512.','São quatro casas: 8 × 7 × 6 × 5 = 1.680. A comissão tem 3 pessoas.'],
pg:'“Sem funções definidas” avisa que a ordem não importa. Com funções, a resposta seria 336.',dica:'Faça três casas e multiplique. Depois, cada trio apareceu quantas vezes?'});

c('p10q92',3,'otavio',CT,'O que muda o patrimônio líquido','Trocar seis por meia dúzia não deixa ninguém mais pobre. Pagar a conta de luz, deixa. A Contabilidade também acha.',
'Uma lojinha tem R$ 1.000 em dinheiro e não deve nada. Então o patrimônio líquido (PL) é R$ 1.000. Veja o que mexe nele.',
{t:[['','Tem ao todo','PL'],['Começo','1.000','1.000'],['Comprou mesa de 400 à vista','#2','#2'],['Usou 100 de luz','#4','#4']]},[
['Ela compra uma mesa de R$ 400, à vista. Quanto sobra em dinheiro?',600,'1.000 menos 400.','1.000 − 400 = 600.'],
['Dinheiro mais mesa: quanto ela tem ao todo?',1000,'Some 600 com 400.','600 + 400 = 1.000. Trocou dinheiro por mesa.'],
['O PL mudou com a compra?',[['Não, foi só uma troca','Sim, diminuiu 400'],0],'Compare com o começo: 1.000.','Não mudou. É um fato [b]permutativo[/b]: permuta quer dizer troca.'],
['Depois, ela gasta R$ 100 de luz. Quanto fica o PL?',900,'A luz já foi usada. Nada entrou no lugar.','1.000 − 100 = 900. Despesa diminui o PL. É um fato [b]modificativo[/b].']],
'Troca não muda o PL. Despesa diminui. Receita aumenta.',
{e:'Assinale a opção que apresenta um fato que reduz o patrimônio líquido de uma empresa.',o:['Compra de um veículo à vista.','Registro da conta de luz do mês, ainda não paga.','Compra de mercadorias a prazo.','Pagamento de uma dívida que já estava registrada.','Recebimento do que um cliente devia.'],g:1,
p:['Saiu dinheiro, entrou veículo. É troca.','A luz foi usada: é despesa do mês, mesmo sem pagar. Nasce uma dívida e nada entra. O PL diminui.','Entrou mercadoria e nasceu uma dívida do mesmo valor. O que sobra continua igual.','Saiu dinheiro e sumiu uma dívida do mesmo valor. A despesa já tinha sido contada antes.','Entrou dinheiro e sumiu o valor a receber. É troca.'],
pg:'Pagar dívida parece “ficar mais pobre”, mas não reduz o PL. E a despesa conta mesmo sem pagamento.',dica:'Procure o fato em que nada entra no lugar do que se perdeu.'});

/* ---------- Plantão 11 ---------- */
c('p11q91',2,'otavio',ES,'Variância e desvio padrão','Dois plantonistas podem ter a mesma média e vidas bem diferentes. Um é um relógio. O outro é um susto por dia.',
'Horas extras em 4 dias: 3, 3, 7, 7. O desvio padrão conta o quanto os números costumam ficar longe da média. São sempre os mesmos passos.',
{t:[['Hora','Longe da média','Ao quadrado'],['3','#2','#3'],['3','#2','#3'],['7','#2','#3'],['7','#2','#3'],['Soma','','#4']]},[
['Qual é a média de 3, 3, 7 e 7?',5,'A soma é 20. São 4 números.','20 ÷ 4 = 5.'],
['A que distância o 3 está da média 5?',2,'De 3 até 5, quantos passos?','5 − 3 = 2. O 7 também está a 2 passos da média.'],
['Agora multiplique a distância por ela mesma. Quanto dá?',4,'É 2 vezes 2.','2 × 2 = 4. Isso é elevar ao quadrado.'],
['São 4 números, cada um com 4. Qual é a soma?',16,'4 vezes 4.','4 × 4 = 16.'],
['Divida essa soma pelos 4 números. Quanto dá? É a variância.',4,'16 dividido por 4.','16 ÷ 4 = 4. A [b]variância[/b] é a média das distâncias ao quadrado.'],
['O desvio padrão é o número que, vezes ele mesmo, dá 4. Qual é?',2,'Que número vezes ele mesmo dá 4?','2 × 2 = 4. O [b]desvio padrão[/b] é 2 horas.']],
'Média, distância, quadrado, média de novo: variância. A raiz dela é o desvio.',
{e:'Em quatro dias, uma equipe recebeu 1, 5, 5 e 9 chamados. Considerando os quatro dias como a população toda, a variância é',o:['0.','2.','4.','5.','8.'],g:4,
p:['Aqui as distâncias se anularam: uma para baixo e outra para cima. Por isso se eleva ao quadrado.','É a média das distâncias, sem elevar ao quadrado.','É a maior distância até a média.','É a média dos chamados: 20 ÷ 4 = 5.','A média é 5. As distâncias são 4, 0, 0 e 4. Ao quadrado: 16, 0, 0 e 16. A soma é 32, e 32 ÷ 4 = 8.'],
pg:'“População toda” manda dividir por 4. Se a questão falar em amostra, divide-se por um a menos.',dica:'Comece pela média. Depois veja a distância de cada dia até ela.'});

c('p11q92',3,'caique',ES,'Probabilidade “sabendo que”','O telefone não para. Fiz uma tabelinha das ligações. Acho que fiz certo. Olha comigo?',
'Imagine 20 ligações numa noite. Dessas, 8 foram de parentes de presos. E, entre essas 8, 2 perguntavam o horário de visita.',
{t:[['Ligações','Quantas'],['Ao todo','20'],['De parentes','8'],['De parentes, sobre visita','2']]},[
['Sorteio uma ligação qualquer. O total é quanto?',20,'Todas as ligações da noite.','20. Ainda não sei nada sobre ela.'],
['Agora eu conto um segredo: ela foi de um parente. Quantas ligações ainda podem ser?',8,'Risque todas as que não são de parentes.','8. “Sabendo que” encolhe o total.'],
['Dessas 8, quantas eram sobre visita?',2,'Olhe a última linha.','2.'],
['2 em 8. Quanto dá em porcentagem?',25,'2 em 8 é igual a 1 em 4.','100 ÷ 4 = 25. A chance é de 25%.']],
'“Sabendo que” troca o total: divida só pelo grupo citado.',
{e:'De 100 ocorrências, 60 foram à noite e 40, de dia. Houve 15 furtos à noite e 5 de dia. Sorteia-se uma ocorrência. Sabendo que ela é um furto, a probabilidade de ter sido à noite é',o:['15%.','20%.','25%.','60%.','75%.'],g:4,
p:['Aqui se dividiu por todas as 100. O “sabendo que” manda dividir só pelos furtos.','É a chance de ser furto, entre todas: 20 em 100.','É o contrário: sabendo que foi à noite, a chance de ser furto. São 15 em 60.','É a chance de ser à noite, sem saber que é furto.','Os furtos são 15 + 5 = 20. Desses, 15 foram à noite. 15 em 20 é 75%.'],
pg:'A inversão é a armadilha: “furto, sabendo que é noite” não é “noite, sabendo que é furto”.',dica:'Depois do “sabendo que” vem o seu novo total. Quantos furtos houve?'});

/* ---------- Plantão 12 ---------- */
c('p12q91',0,'zuleide',RL,'Mais gente, menos tempo','Se três pessoas servem essa sopa em 40 minutos, seis servem em quanto? E não me diga 80, que a sopa esfria!',
'Aqui um número sobe e o outro desce. Mais gente servindo, menos tempo. Nesse caso, primeiro descubra o trabalho todo.',
{t:[['Pessoas','Minutos'],['3','40'],['1','#2'],['6','#3']]},[
['Com mais gente, o tempo…',[['aumenta','diminui'],1],'Imagine a fila andando com o dobro de mãos.','Diminui. Quem não pensa nisso antes cai na conta errada.'],
['Se uma pessoa servisse sozinha, levaria quantos minutos?',120,'Ela faria o trabalho das 3: 3 vezes 40.','3 × 40 = 120 minutos.'],
['Reparta esse trabalho por 6 pessoas. Quantos minutos?',20,'120 dividido por 6.','120 ÷ 6 = 20 minutos. O dobro de gente, a metade do tempo.']],
'Um sobe e o outro desce: multiplique primeiro, divida depois.',
{e:'Trabalhando no mesmo ritmo, 6 agentes conferem um depósito em 10 dias. Para o mesmo serviço, 15 agentes levariam',o:['4 dias.','5 dias.','15 dias.','25 dias.','60 dias.'],g:0,
p:['Um agente sozinho levaria 6 × 10 = 60 dias. Com 15 agentes: 60 ÷ 15 = 4 dias.','É a metade do tempo. Mas 15 não é o dobro de 6.','15 é o número de agentes. E o tempo tem de cair, não subir.','Aqui se usou a regra de três comum. Mais agentes não podem levar mais dias.','É o tempo de um agente sozinho. Faltou repartir por 15.'],
pg:'A resposta 25 sai de uma conta bem feita, mas do tipo errado. Pergunte antes: sobe ou desce?',dica:'O tempo tem de cair. Isso já elimina três opções.'});

c('p12q92',2,'caique',ES,'Amostra por grupos','Quero ler só uma parte das ocorrências do feriado, sem deixar nenhum lugar de fora. Como escolho?',
'Imagine 200 ocorrências: 120 na praia e 80 no centro. Você só consegue ler 20. A amostra tem de ser uma miniatura do todo: cada lugar aparece no mesmo tamanho relativo.',
{t:[['','Todas','Amostra'],['Praia','120','#2'],['Centro','80','#3'],['Total','200','20']]},[
['Vou ler 20 de 200. É uma em cada quantas?',10,'Divida 200 por 20.','200 ÷ 20 = 10. Leio uma em cada 10.'],
['Quantas da praia eu leio?',12,'Uma em cada 10 das 120.','120 ÷ 10 = 12.'],
['E do centro?',8,'Uma em cada 10 das 80.','80 ÷ 10 = 8. E 12 + 8 = 20. Confere.']],
'A amostra é uma miniatura: cada grupo encolhe na mesma medida.',
{e:'Um órgão tem 500 servidores: 300 agentes, 150 escrivães e 50 peritos. Será feita uma amostra de 40 servidores, dividida por cargo, na mesma proporção. O número de escrivães na amostra será',o:['4.','12.','13.','15.','24.'],g:1,
p:['É o número de peritos: 10% de 40.','Os escrivães são 150 de 500, ou seja, 30%. E 30% de 40 é 12.','Aqui os 40 foram repartidos quase por igual entre os três cargos. Os cargos não têm o mesmo tamanho.','Aqui se tirou 10% dos 150 escrivães. Mas a amostra é de 40 em 500, que é 8%.','É o número de agentes: 60% de 40.'],
pg:'Dividir a amostra igualmente entre os grupos parece justo, mas não respeita a proporção.',dica:'Que parte dos 500 são escrivães? Tire essa parte de 40.'});

/* ---------- Plantão extra 8 ---------- */
c('p20q91',1,'joana',ES,'Amplitude','Um freguês gastou oito reais, outro gastou cinquenta e três. Isso é muito diferente ou pouco? Tem nome para isso?',
'Cinco idades na feira: 31, 18, 60, 25 e 44. A amplitude é a distância entre a ponta de cima e a ponta de baixo. O que está no meio não entra.',
{fila:['31','18','60','25','44']},[
['Qual é a maior idade?',60,'Procure o maior número da fila.','O maior é 60.'],
['Qual é a menor idade?',18,'Procure o menor número da fila.','O menor é 18.'],
['Qual é a amplitude?',42,'Maior menos menor.','60 − 18 = 42 anos.']],
'Amplitude: o maior menos o menor.',
{ass:GR,e:'Os tempos de espera de cinco pessoas foram 12, 45, 8, 30 e 21 minutos. A amplitude desses tempos, em minutos, é igual a',o:['53.','45.','37.','23,2.','21.'],g:2,
p:['Aqui se somou o maior com o menor. É diferença, não soma.','É o maior tempo. Falta tirar o menor.','O maior é 45 e o menor é 8. E 45 − 8 = 37.','É a média: 116 ÷ 5 = 23,2.','É a mediana, o tempo do meio com a fila em ordem.'],
pg:'As outras medidas aparecem entre as opções: média, mediana, maior valor. Leia qual delas foi pedida.',dica:'Só dois números importam: as pontas.'});

c('p20q92',2,'lucia',ES,'De tantos em tantos','Temos uma lista enorme. Dá para sortear só um nome e, a partir dele, ir pulando sempre igual. Quer ver?',
'Uma lista tem 120 barracas, e queremos ouvir 10. Dividimos a lista em 10 pedaços iguais, sorteamos o começo dentro do primeiro pedaço e pulamos sempre o mesmo tanto. O sorteio deu a barraca 5.',
{t:[['1ª','2ª','3ª'],['5','#2','#3']]},[
['De quantas em quantas barracas vamos pular?',12,'Reparta as 120 barracas em 10 pedaços.','120 ÷ 10 = 12. O pulo é de 12.'],
['A primeira é a 5. Qual é a segunda?',17,'Some o pulo.','5 + 12 = 17.'],
['E a terceira?',29,'Some o pulo mais uma vez.','17 + 12 = 29. Isso é [b]amostragem sistemática[/b].']],
'Pulo: população dividida pela amostra. Depois, é só somar o pulo.',
{ass:AM,e:'De uma lista numerada de 1 a 800, será extraída uma amostra sistemática de 40 pessoas. Se o primeiro número sorteado foi 6, o quarto número selecionado será',o:['24.','46.','66.','80.','86.'],g:2,
p:['Aqui se fez 6 × 4 = 24. O pulo não é 6.','Esse é o terceiro: 6 + 20 + 20 = 46.','O pulo é 800 ÷ 40 = 20. Do primeiro ao quarto são 3 pulos: 6 + 20 + 20 + 20 = 66.','São 4 pulos de 20, sem o começo em 6.','Esse é o quinto. Do primeiro ao quarto há 3 pulos, e não 4.'],
pg:'Para chegar ao quarto, são três pulos. É como dedos e espaços: quatro dedos, três espaços.',dica:'Ache o pulo. Depois conte quantos pulos há do 1º ao 4º.'});

c('p20q93',3,'naira',ES,'Erro padrão da média','Ouvimos mais gente, e o resultado ficou mais firme. Quanto mais firme? Venha ver a conta. Ela é mansa.',
'O desvio padrão dos gastos é 20 reais. O erro padrão diz quanto a média da amostra costuma balançar. A conta é o desvio dividido pela raiz quadrada do número de pessoas ouvidas, em sorteio com reposição ou em população muito grande.',
{t:[['Pessoas','Raiz','Erro padrão'],['100','#1','#2'],['400','#3','#4']]},[
['Com 100 pessoas: que número, vezes ele mesmo, dá 100?',10,'Tente 10 vezes 10.','10 × 10 = 100. A raiz de 100 é 10.'],
['Agora divida o desvio, 20, por essa raiz.',2,'20 dividido por 10.','20 ÷ 10 = 2 reais.'],
['Com 400 pessoas: que número, vezes ele mesmo, dá 400?',20,'Se 2 × 2 dá 4, então 20 × 20 dá…','20 × 20 = 400. A raiz de 400 é 20.'],
['E o erro padrão agora?',1,'20 dividido por 20.','20 ÷ 20 = 1 real. Ouvimos 4 vezes mais gente, e o erro caiu pela metade.']],
'Erro padrão: desvio dividido pela raiz do tamanho. Para cortar pela metade, quatro vezes mais gente.',
{ass:AM,e:'Em uma amostra aleatória simples, com reposição, o erro padrão da média é igual a 5% do desvio padrão da população. O tamanho dessa amostra é',o:['20.','40.','100.','400.','2.000.'],g:3,
p:['20 é a raiz do tamanho. Falta multiplicar 20 por 20.','É o dobro da raiz. O certo é a raiz vezes ela mesma.','Com 100, a raiz é 10, e o erro seria 10% do desvio.','5% é uma parte em 20. Então a raiz do tamanho é 20, e 20 × 20 = 400.','Aqui se fez 100 × 20 = 2.000. O tamanho sai da raiz, 20, vezes ela mesma.'],
pg:'A opção com a raiz (20) fica esperando quem para uma conta antes do fim.',dica:'5% é o mesmo que dividir por quanto? Esse número é a raiz.'});

c('p20q94',3,'igor',ES,'Onde perguntar mais','Tenho 26 fichas para três grupos. Reparto igual? Ou pergunto mais onde as pessoas discordam mais?',
'Num grupo em que todos pensam igual, poucas perguntas bastam. Num grupo grande e dividido, é preciso perguntar mais. A regra de Neyman multiplica o tamanho do grupo pelo desvio padrão dele. Depois, reparte as fichas nessa proporção.',
{t:[['Grupo','Pessoas','Desvio','Peso'],['Manhã','300','1','#1'],['Tarde','100','4','#2'],['Noite','200','3','#3'],['Soma','','','#4']]},[
['Manhã: 300 pessoas, desvio 1. Qual é o peso?',300,'Tamanho vezes desvio.','300 × 1 = 300.'],
['Tarde: 100 pessoas, desvio 4. Qual é o peso?',400,'Tamanho vezes desvio.','100 × 4 = 400.'],
['Noite: 200 pessoas, desvio 3. Qual é o peso?',600,'Tamanho vezes desvio.','200 × 3 = 600. É o grupo que mais precisa ser ouvido.'],
['Quanto somam os três pesos?',1300,'300 mais 400 mais 600.','300 + 400 + 600 = 1.300.'],
['São 26 fichas para 1.300 de peso. Quanto de peso vale 1 ficha?',50,'Divida 1.300 por 26. Tente 26 vezes 50.','1.300 ÷ 26 = 50. Cada 50 de peso ganha 1 ficha.'],
['Quantas fichas vão para a noite?',12,'O peso da noite é 600. Quantos 50 cabem nele?','600 ÷ 50 = 12 fichas. A manhã, que tem mais gente, fica com 6.']],
'Neyman: tamanho vezes desvio. Mais perguntas onde há muita gente e muita diferença.',
{ass:AM,e:'Uma população foi dividida em três estratos. O estrato I tem 100 pessoas e desvio padrão 6. O II tem 400 pessoas e desvio padrão 1. O III tem 200 pessoas e desvio padrão 5. Em uma amostra de 40 pessoas, pela alocação ótima de Neyman, com custos iguais, caberão ao estrato III',o:['8 pessoas.','11 pessoas.','12 pessoas.','13 pessoas.','20 pessoas.'],g:4,
p:['É a parte do estrato II, o maior em gente. Ele varia pouco.','Aqui só se olhou o tamanho: 200 de 700. Neyman também usa o desvio.','É a parte do estrato I.','É repartir igual entre os três. Não é essa a regra.','Os pesos são 600, 400 e 1.000, e a soma é 2.000. O III tem metade do peso: 40 ÷ 2 = 20.'],
pg:'O grupo com mais gente e o grupo com maior desvio são as iscas. Vale a multiplicação dos dois.',dica:'Multiplique tamanho por desvio em cada estrato antes de repartir.'});

c('p20q95',4,'lucia',ES,'Um ou outro','Uns reclamam do escuro, outros reclamam das motos, e tem quem reclame dos dois. Quantos reclamam de alguma coisa? Cuidado para não contar gente duas vezes.',
'De 100 pessoas, 60 reclamam do escuro e 50 reclamam das motos. Dessas, 30 reclamam das duas coisas.',
{venn:['Escuro','Motos','30','30','20']},[
['Some os dois grupos: 60 mais 50.',110,'60 + 50.','60 + 50 = 110. Passou de 100 pessoas! Alguém foi contado duas vezes.'],
['Quem reclama das duas coisas entrou duas vezes. Tire esses uma vez.',80,'São 30 pessoas repetidas: 110 menos 30.','110 − 30 = 80 pessoas reclamam de alguma coisa.'],
['São 80 de 100. Quanto é isso em porcentagem?',80,'De 100 em 100, o número já é a porcentagem.','80 de 100 é 80%. Isso é a [b]probabilidade da união[/b].']],
'Um ou outro: soma os dois e tira uma vez o que está nos dois.',
{ass:PB,e:'Os eventos A e B têm probabilidades 0,5 e 0,4, respectivamente. A probabilidade de ocorrerem os dois ao mesmo tempo é 0,2. A probabilidade de ocorrer pelo menos um deles é',o:['0,9.','0,7.','0,5.','0,3.','0,2.'],g:1,
p:['Só somou. Quem está nos dois foi contado duas vezes.','0,5 + 0,4 = 0,9. Tirando uma vez a parte repetida: 0,9 − 0,2 = 0,7.','É só a probabilidade de A.','É a chance de ocorrer A sem B: 0,5 − 0,2 = 0,3.','É a chance de ocorrerem os dois juntos.'],
pg:'“Ou” e “pelo menos um” pedem a união. A soma pura está sempre entre as opções.',dica:'Some as duas e tire o pedaço que foi contado em dobro.'});

c('p20q96',4,'naira',ES,'Juntando “sabendo que” com “ou”','Agora as duas ideias na mesma conta. É assim que a banca gosta. Vá por partes e não corra.',
'De 100 pessoas, 40 vão à feira à noite. Entre as que vão à noite, metade tem medo. Ao todo, 30 pessoas têm medo. Quantas vão à noite ou têm medo?',
{t:[['Noite','Medo','Os dois','Um ou outro'],['40','30','#1','#3']]},[
['Metade das 40 da noite tem medo. Quantas pessoas são?',20,'Metade de 40.','40 ÷ 2 = 20. Essas são as que estão nos dois grupos.'],
['Some quem vai à noite com quem tem medo.',70,'40 mais 30.','40 + 30 = 70. As 20 pessoas repetidas entraram duas vezes.'],
['Tire a repetição uma vez. Quantas ficam?',50,'70 menos 20.','70 − 20 = 50 pessoas vão à noite ou têm medo.']],
'Primeiro ache o pedaço dos dois. Depois some os grupos e tire esse pedaço uma vez.',
{ass:PB,e:'Considere P(A) = 0,6, P(B) = 0,5 e a probabilidade de B ocorrer, sabendo que A ocorreu, igual a 0,3. A probabilidade de ocorrer A ou B é',o:['0,18.','0,3.','0,8.','0,92.','1,1.'],g:3,
p:['É a chance de ocorrerem os dois: 0,6 × 0,3 = 0,18. Faltou somar e tirar.','É só o número dado, a chance de B sabendo que A ocorreu.','Aqui se tirou 0,3. Mas 0,3 é a chance dentro de A, e não a dos dois juntos.','Os dois juntos: 0,6 × 0,3 = 0,18. A soma: 0,6 + 0,5 = 1,1. E 1,1 − 0,18 = 0,92.','Probabilidade nunca passa de 1. Falta tirar o que foi contado em dobro.'],
pg:'“Sabendo que” não é o mesmo que “os dois ao mesmo tempo”. Antes de tirar, multiplique.',dica:'30% de quem? De A. Ache esse pedaço primeiro.'});
})();
