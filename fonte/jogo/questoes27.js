/* Questões das missões 17 a 22: Português, Contabilidade, Raciocínio Lógico, Estatística, Informática e Administrativo. Formato da Cebraspe, todas inéditas. L[0] é a certa; nq coloca na letra g. */
{const TXT='Texto, sentido e reescrita',VB='Verbos, concordância e escrita',LI='Livros, contas e lançamentos',NU='Números, equações e funções',GR='Gráficos e formato dos dados',SE='Serviços públicos e contratos',
ITG='https://www1.cfc.org.br/sisweb/SRE/docs/ITG2000(R1).pdf',LSA='https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm',LL='https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm',HI='\nNessa situação hipotética, ';
const nq=(id,mat,tema,ass,art,link,g,e,L,f,pg,dica)=>{const M=L.slice(1);M.splice(g,0,L[0]);QUESTOES[id]={mat,tema,ass,selo:'treino',art,link,e,o:M.map(x=>x[0]),p:M.map(x=>x[1]),g,f,pg,dica};};

/* ---------- 17: Português ---------- */
nq('m17q1','Português','Quem sumiu na frase',VB,'Norma-padrão: sujeito e concordância','',1,
'No aviso da padaria, lê-se: “Sumiram duas bandejas da padaria ontem à noite”. Nessa frase, a forma verbal “Sumiram” está no plural porque',
[['concorda com o sujeito “duas bandejas”, que aparece depois do verbo.','O que sumiu? Duas bandejas. O sujeito veio depois, mas manda no verbo do mesmo jeito.'],
['o sujeito é indeterminado, pois não se sabe quem levou as bandejas.','Não se sabe quem levou, é verdade. Mas o verbo é sumir, e quem sumiu está escrito.'],
['a oração não tem sujeito, por indicar tempo passado.','Oração sem sujeito aparece com chover ou com haver no sentido de existir. Aqui, alguma coisa sumiu.'],
['concorda com “duas bandejas”, que é o objeto direto da oração.','Sumir não pede objeto. Ninguém “some alguma coisa” na norma-padrão.'],
['o sujeito está escondido na terminação do verbo e equivale a “eles”.','Seria assim se a frase não dissesse quem sumiu. Ela diz.']],
'Pergunte ao verbo: o que sumiu? A resposta é o sujeito, onde quer que ela esteja.','A banca põe o sujeito depois do verbo e o chama de objeto. A ordem da frase não muda a função.','Pergunte “o que sumiu?” e procure a resposta na frase.');
nq('m17q2','Português','O pedaço que completa o verbo',TXT,'Norma-padrão: período composto por subordinação','',4,
'No período “A vizinha disse que viu a bandeja na calçada”, a oração “que viu a bandeja na calçada” classifica-se como subordinada',
[['substantiva objetiva direta, pois completa o sentido de “disse”.','Disse o quê? Disse isto. A oração inteira faz o papel do objeto direto.'],
['adjetiva restritiva, pois limita o sentido de “vizinha”.','A adjetiva qualifica um nome e aceita “a qual” no lugar do “que”. “Disse a qual viu” não funciona.'],
['adverbial temporal, pois indica quando a vizinha falou.','Nada na oração marca o momento da fala.'],
['substantiva subjetiva, pois é o sujeito de “disse”.','Quem disse? A vizinha. O sujeito já está ali.'],
['adjetiva explicativa, pois acrescenta um detalhe sobre a vizinha.','A explicativa viria entre vírgulas e falaria de um nome.']],
'Troque a oração por “isto”. Coube depois do verbo? É substantiva.','O “que” muda de função. Se dá para trocar por “isto”, a oração é substantiva. Se dá para trocar por “o qual”, é adjetiva.','Troque tudo o que vem depois de “disse” pela palavra “isto”.');
nq('m17q3','Português','De que pedaços a palavra é feita',TXT,'Norma-padrão: formação de palavras','',0,
'Com relação ao processo de formação das palavras, julgue os itens a seguir.\nI “Entardecer” é formada por parassíntese.\nII “Guarda-chuva” é formada por derivação sufixal.\nIII “Planalto” é formada por composição por aglutinação.\nIV “Padeiro” é formada por composição por justaposição.\nAssinale a opção correta.',
[['Apenas os itens I e III estão certos.','Em “entardecer”, começo e fim entram juntos. Em “planalto”, plano e alto se fundem, e um som se perde.'],
['Apenas os itens I e II estão certos.','O item II erra. “Guarda-chuva” junta duas palavras inteiras: é composição por justaposição.'],
['Apenas os itens II e IV estão certos.','Os dois nomes foram trocados: um é composição, o outro é derivação sufixal.'],
['Apenas os itens III e IV estão certos.','O item IV erra. “Padeiro” é pão mais a terminação -eiro: derivação sufixal.'],
['Todos os itens estão certos.','Os itens II e IV estão errados.']],
'Tire um pedaço e veja se a palavra ainda existe. “Entarde” não existe, nem “tardecer”: é parassíntese.','Composição junta palavras. Derivação põe um pedaço no começo ou no fim. A banca troca os nomes.','Tire o começo de “entardecer”. Depois, tire só o fim. Sobra palavra que existe?');

/* ---------- 18: Contabilidade ---------- */
nq('m18q1','Contabilidade','O sábado deu lucro?',LI,'Lei 6.404/1976, arts. 177 e 187, § 1º',LSA,3,
'No sábado, um comerciante vendeu e entregou mercadorias por R$ 500: R$ 300 recebidos na hora e R$ 200 a receber no mês seguinte. O custo dessas mercadorias foi de R$ 320, já pagos, e não houve outros gastos.'+HI+'segundo o regime de competência, o resultado do sábado foi',
[['lucro de R$ 180.','Receita de 500, porque tudo foi vendido e entregue. Menos 320 de custo: 180.'],
['prejuízo de R$ 20.','Essa é a conta do dinheiro que entrou e saiu: 300 menos 320. É o regime de caixa.'],
['lucro de R$ 300.','É só o valor recebido na hora, sem tirar o custo.'],
['lucro de R$ 500.','É a receita inteira. Faltou tirar o custo.'],
['prejuízo de R$ 120.','Isso seria contar só os 200 a receber e tirar o custo: 200 menos 320.']],
'Competência olha quando a venda aconteceu. Caixa olha quando o dinheiro entrou.','O enunciado diz quanto foi recebido só para tentar você. Na competência, a venda fiada conta no dia da venda.','A venda fiada já aconteceu ou ainda vai acontecer?');
nq('m18q2','Contabilidade','A lista fechou. Está tudo certo?',LI,'Técnica contábil; ITG 2000 (R1), itens 4 a 6',ITG,2,
'Em um balancete de verificação, o total dos saldos devedores é igual ao total dos saldos credores. Isso permite concluir que',
[['os débitos e os créditos lançados se equilibram, embora ainda possa haver erro.','A igualdade confere a conta. Não confere se cada valor foi para a conta certa.'],
['todos os lançamentos foram feitos nas contas corretas.','Se um gasto com gelo for lançado como transporte, a lista fecha do mesmo jeito.'],
['nenhuma operação deixou de ser registrada.','O que ficou fora ficou fora dos dois lados. A lista não percebe.'],
['a empresa teve lucro no período.','A igualdade existe com lucro e com prejuízo.'],
['o saldo do caixa é igual ao dinheiro que está na gaveta.','Para saber isso, é preciso contar a gaveta.']],
'Balancete fechado mostra equilíbrio, não perfeição.','A banca escreve “todos” e “nenhuma”. O balancete não promete tanto.','Pense em um valor certo, escrito na conta errada. A soma mudaria?');
nq('m18q3','Contabilidade','O livro e o extrato',LI,'Técnica contábil: conciliação bancária; ITG 2000 (R1)',ITG,1,
'O livro de um comerciante mostra saldo bancário de R$ 1.000. Na conferência com o extrato, há apenas duas diferenças: uma tarifa de R$ 20, cobrada pelo banco e ainda não registrada no livro, e um cheque de R$ 150, emitido e registrado no livro, mas ainda não descontado.'+HI+'o saldo do extrato é de',
[['R$ 1.130.','1.000 menos a tarifa de 20, que o banco já tirou, mais o cheque de 150, que ainda está no banco.'],
['R$ 1.170.','A tarifa foi somada. O banco já cobrou, então o extrato fica menor por causa dela.'],
['R$ 830.','O cheque foi subtraído de novo. No livro ele já saiu. No banco, ainda não.'],
['R$ 870.','Os dois sinais foram trocados: somou a tarifa e tirou o cheque.'],
['R$ 980.','Só a tarifa entrou na conta. Faltou o cheque.']],
'Saia do livro e pergunte, item por item: o banco já sabe disso?','Cheque não descontado aumenta o extrato em relação ao livro. A banca espera que você subtraia.','O dinheiro do cheque ainda está no banco ou já saiu?');

/* ---------- 19: Raciocínio Lógico ---------- */
nq('m19q1','Raciocínio Lógico','Mais gente, menos tempo',NU,'Regra de três inversa','',4,
'Seis voluntários, trabalhando no mesmo ritmo, pintam o muro de uma praça em 4 horas. No mesmo ritmo, oito voluntários pintariam um muro igual em',
[['3 horas.','6 vezes 4 dá 24 horas de trabalho. Divididas por 8 pessoas, dão 3 horas.'],
['5 horas e 20 minutos.','Essa é a regra de três direta. Com mais gente, o tempo não pode aumentar.'],
['2 horas.','Seria a metade do tempo, e para isso o grupo teria de dobrar, de 6 para 12.'],
['3 horas e 30 minutos.','Não basta tirar um pouco. 8 vezes 3,5 dá 28, e o muro pede 24.'],
['4 horas e 30 minutos.','Com mais gente, demora menos do que 4 horas, não mais.']],
'Mais gente, menos tempo: multiplique primeiro, divida depois.','A primeira pergunta é se as duas medidas andam juntas. Aqui, uma sobe e a outra desce.','Quantas horas de trabalho o muro pede ao todo?');
nq('m19q2','Raciocínio Lógico','Taxa fixa mais um tanto por hora',NU,'Função afim','',0,
'O aluguel de uma mesa de jogos custa R$ 30 de taxa fixa mais R$ 5 por hora de uso. Se a cobrança foi de R$ 75, a mesa foi usada durante',
[['9 horas.','75 menos 30 são 45. Divididos por 5, dão 9.'],
['15 horas.','Dividiu 75 por 5 e esqueceu a taxa fixa.'],
['21 horas.','Somou a taxa em vez de tirar: 105 dividido por 5.'],
['6 horas.','Dividiu a taxa fixa pelo preço da hora.'],
['45 horas.','45 é o dinheiro que sobra depois da taxa. Ainda falta dividir por 5.']],
'Primeiro tire o que é fixo. Depois divida pelo que se repete.','As opções erradas são contas que param no meio. Confira: 30 mais 9 vezes 5 dá 75?','Quanto sobra quando se tira a taxa fixa?');
nq('m19q3','Raciocínio Lógico','Quem joga os dois','Raciocínio Lógico','Conjuntos e diagrama de Venn','',2,
'Em um grupo de 40 crianças, 25 inscreveram-se no futebol, 18 inscreveram-se no dominó e 8 inscreveram-se nas duas atividades. O número de crianças que não se inscreveram em nenhuma delas é',
[['5.','25 mais 18, menos as 8 contadas duas vezes, são 35. De 40, sobram 5.'],
['3.','43 menos 40 dá 3, mas isso só mostra que houve repetição na conta.'],
['8.','8 é quem está nas duas atividades.'],
['13.','40 menos 27 daria 13. Só que 27 são as crianças que estão em uma atividade só. Faltaram as 8.'],
['0.','A soma passa de 40 por causa das repetidas. Não quer dizer que todas se inscreveram.']],
'Some os dois grupos e tire uma vez quem foi contado duas vezes.','Quem está nos dois grupos aparece nas duas contagens. Comece sempre por esse número.','Desenhe dois círculos e escreva primeiro o 8, no meio.');

/* ---------- 20: Estatística ---------- */
nq('m20q1','Estatística','Um sobe, o outro desce',GR,'Covariância e correlação linear','',1,
'Durante alguns meses, observou-se que, nos dias com mais chuva, havia menos pessoas na feira. Se X é a quantidade de chuva e Y é o número de pessoas na feira, a covariância entre X e Y tende a ser',
[['negativa, e o coeficiente de correlação linear terá o mesmo sinal.','Um sobe quando o outro desce: sinal de menos. A correlação carrega sempre o sinal da covariância.'],
['positiva, pois as duas variáveis mudam ao mesmo tempo.','Mudar junto não basta. Positiva é quando sobem juntas ou descem juntas.'],
['nula, pois chuva e pessoas têm unidades diferentes.','A unidade diferente não zera nada.'],
['negativa, e o coeficiente de correlação linear será menor que −1.','A correlação nunca passa de 1 nem fica abaixo de −1.'],
['positiva, e isso provaria que a chuva causa a ausência das pessoas.','O sinal está trocado. E correlação, sozinha, não prova causa.']],
'Sobem juntos: positivo. Um sobe e o outro desce: negativo.','A correlação fica entre −1 e 1, sem exceção. Número fora disso derruba a opção.','Quando a chuva aumenta, a feira enche ou esvazia?');
nq('m20q2','Estatística','A conta da correlação',GR,'Coeficiente de correlação linear de Pearson','',3,
'A covariância entre duas variáveis é igual a 12. O desvio padrão da primeira é 4 e o da segunda é 5. O coeficiente de correlação linear entre elas é igual a',
[['0,60.','12 dividido por 4 vezes 5: 12 sobre 20.'],
['1,33.','Dividiu 12 por 9, a soma dos desvios. É para multiplicar. E a correlação nunca passa de 1.'],
['0,03.','Dividiu pelas variâncias, 16 vezes 25. A fórmula usa os desvios padrão.'],
['2,40.','Dividiu só por 5. Faltou o outro desvio, e o resultado passou de 1.'],
['0,75.','Dividiu 12 por 16, o quadrado do primeiro desvio.']],
'Correlação é a covariância dividida pelos dois desvios multiplicados.','Se o enunciado der a variância, tire a raiz antes. E elimine logo qualquer resultado maior que 1.','Multiplique primeiro os dois desvios.');
nq('m20q3','Estatística','Poucos dias que puxam a média',GR,'Assimetria: média, mediana e moda','',4,
'O tempo de espera pela viatura foi curto em quase todos os chamados, mas em poucos deles foi muito longo. Em uma distribuição assim, com uma única moda, é típico que',
[['a média seja maior que a mediana, com assimetria positiva.','Os poucos tempos longos puxam a média para cima. A cauda fica à direita.'],
['a média seja menor que a mediana, com assimetria negativa.','Isso acontece quando os valores raros são muito pequenos.'],
['a média, a mediana e a moda sejam iguais.','Essa é a marca da distribuição simétrica, sem um lado mais comprido.'],
['a mediana seja mais puxada que a média pelos tempos longos.','É o contrário. A mediana olha só a posição do meio e quase não se mexe.'],
['a moda seja a maior das três medidas.','A moda fica onde há mais casos. Aqui, nos tempos curtos.']],
'A média corre atrás dos valores estranhos. A cauda dá o nome: à direita, positiva.','O lado da assimetria é o da cauda comprida, não o lado onde está a maioria.','Dois chamados demoraram quatro horas. Quem sente mais: a média ou a mediana?');

/* ---------- 21: Informática ---------- */
nq('m21q1','Informática','Quais cópias são necessárias','Informática','CERT.br, fascículo Backup; conceitos de backup','https://cartilha.cert.br/fasciculos/backup/fasciculo-backup.pdf',2,
'Uma loja faz backup completo no domingo e incremental às segundas, terças e quartas-feiras. Na quinta-feira de manhã, os arquivos se perderam. Para restaurar tudo até a quarta-feira, será necessário usar',
[['o backup completo de domingo e os três incrementais, na ordem em que foram feitos.','Cada incremental guarda só o que mudou desde a cópia anterior. Faltando um, falta um dia.'],
['o backup completo de domingo e apenas o incremental de quarta-feira.','Seria assim com o diferencial, que junta tudo o que mudou desde o completo.'],
['apenas o incremental de quarta-feira, que é o mais recente.','Ele só tem o que mudou de terça para quarta.'],
['apenas o backup completo de domingo, que contém todos os arquivos.','Ele não tem nada do que mudou depois de domingo.'],
['os três incrementais, sem necessidade do completo.','Eles guardam mudanças. Sem o completo, falta a base.']],
'Incremental: o completo e todos os outros. Diferencial: o completo e só o último.','A banca troca os dois nomes. Um grava rápido e volta devagar. O outro faz o contrário.','O incremental de quarta sabe o que mudou na segunda?');
nq('m21q2','Informática','O cadeado ao lado do endereço','Informática','CERT.br, Cartilha de Segurança para Internet: conexões seguras','https://cartilha.cert.br/livro/',0,
'Ao acessar uma página por HTTPS, o navegador indica que a conexão é segura. Essa indicação significa que',
[['os dados trocados entre o navegador e o site trafegam criptografados.','O HTTPS protege o caminho. Quem espia a rede não lê o que passa.'],
['o dono do site foi investigado e é honesto.','O golpista também consegue um certificado. O cadeado não julga quem está do outro lado.'],
['a página não contém vírus nem arquivos perigosos.','O caminho está protegido. O que vem por ele pode ser ruim.'],
['o computador do usuário está livre de programas maliciosos.','O navegador não examinou o computador.'],
['nenhuma informação da visita ficará guardada no histórico.','O histórico continua igual. Quem não o guarda é a navegação anônima.']],
'O cadeado protege a estrada. Não garante quem mora no fim dela.','A banca estica o cadeado até virar garantia de honestidade. Ele fala só da conexão.','O cadeado fala do caminho ou de quem está na outra ponta?');
nq('m21q3','Informática','Pelo número abre, pelo nome não','Informática','Conceitos de redes; RFC 1034','https://www.rfc-editor.org/rfc/rfc1034',3,
'Em um computador conectado à Internet, um site abre quando se digita o endereço IP dele, mas não abre quando se digita o nome. É mais provável que haja falha no serviço de',
[['DNS, que traduz nomes de domínio em endereços IP.','O número funcionou, então a conexão existe. Faltou quem traduz o nome em número.'],
['DHCP, que entrega endereços IP aos aparelhos da rede.','Sem ele, o computador costuma ficar sem endereço e não abre nem pelo número.'],
['SMTP, que envia mensagens de correio eletrônico.','SMTP cuida do envio de e-mail, não da abertura de sites.'],
['FTP, que transfere arquivos entre computadores.','FTP copia arquivos. Não traduz nomes.'],
['firewall, que transforma endereços IP em nomes de domínio.','O firewall filtra o que entra e o que sai. Traduzir nomes não é trabalho dele.']],
'DNS é a agenda da Internet: você sabe o nome, ele acha o número.','DNS e DHCP confundem. DNS traduz nome. DHCP distribui endereço.','Qual serviço funciona como uma agenda de telefones?');

/* ---------- 22: Direito Administrativo ---------- */
nq('m22q1','Direito Administrativo','Que nome tem essa compra',SE,'Lei 14.133/2021, arts. 6º, XIII e XLI, e 29',LL,4,
'Um órgão público pretende comprar cadeiras de escritório, com padrões de qualidade que podem ser definidos no edital de forma objetiva, por especificações usuais de mercado. Não há hipótese de contratação direta.'+HI+'de acordo com a Lei n.º 14.133/2021, a modalidade de licitação obrigatória é',
[['o pregão, com julgamento por menor preço ou maior desconto.','Bem comum pede pregão. É o art. 6º, XLI.'],
['a tomada de preços, com participação de licitantes cadastrados.','Essa modalidade era da lei antiga. A Lei 14.133 não a manteve.'],
['o leilão, com julgamento por maior lance.','Leilão serve para vender, não para comprar.'],
['o concurso, com escolha do melhor trabalho técnico.','Concurso escolhe trabalho técnico, científico ou artístico.'],
['o convite, com chamada de pelo menos três fornecedores.','O convite também ficou na lei antiga.']],
'Comprar o que é comum: pregão. Vender: leilão.','Convite e tomada de preços aparecem para pegar quem estudou pela lei antiga. Saíram com a Lei 14.133.','Cadeira de escritório é um bem comum ou especial?');
nq('m22q2','Direito Administrativo','O que vem antes na licitação',SE,'Lei 14.133/2021, art. 17',LL,1,
'De acordo com a Lei n.º 14.133/2021, no processo de licitação, a fase de habilitação, em regra,',
[['ocorre depois do julgamento e antes da fase recursal.','A ordem do art. 17 é: preparar, divulgar, propostas e lances, julgar, habilitar, recurso e homologar.'],
['ocorre antes da divulgação do edital.','Sem edital, ninguém sabe ainda o que terá de comprovar.'],
['ocorre depois da homologação do resultado.','Homologar é a última fase. A documentação já tem de estar conferida.'],
['antecede a apresentação das propostas, sem exceção.','Era a regra antiga. Hoje, a habilitação só vem antes das propostas por ato motivado e com previsão no edital.'],
['é substituída pela fase de julgamento.','São fases diferentes: uma olha a proposta, a outra olha quem propôs.']],
'Primeiro escolhe a proposta. Depois confere os papéis de quem ganhou.','Inverter a ordem é possível, mas é exceção. A opção com “sem exceção” cai por isso.','É mais rápido conferir os papéis de todos ou só os do vencedor?');
nq('m22q3','Direito Administrativo','A chuva levou o telhado',SE,'Lei 14.133/2021, arts. 74 e 75, VIII',LL,3,
'Uma tempestade destruiu parte do telhado de uma repartição, e a água ameaça o arquivo e quem trabalha ali. O conserto não pode esperar uma licitação.'+HI+'conforme a Lei n.º 14.133/2021, a contratação do reparo',
[['pode ser feita por dispensa de licitação, só para o necessário à emergência.','É o art. 75, VIII. Vale para o que é preciso resolver agora, com prazo máximo de um ano.'],
['configura inexigibilidade, pois a competição é inviável.','Há muitas empresas que consertam telhado. Competir é possível. O que falta é tempo.'],
['exige concorrência, por se tratar de obra.','A lei prevê a emergência justamente para não esperar.'],
['pode ser feita por dispensa, com prazo prorrogável sem limite.','O prazo é de até um ano, contado da emergência, e a lei proíbe prorrogar esses contratos.'],
['depende de autorização prévia do Poder Judiciário.','A Administração decide e justifica no processo. Não precisa pedir ao juiz.']],
'Não dá para competir: inexigível. Dá, mas a lei deixa contratar direto: dispensa.','A banca troca dispensa por inexigibilidade. Pergunte se existe mais de uma empresa capaz de fazer.','Existe só uma empresa que conserta telhado?');
}
