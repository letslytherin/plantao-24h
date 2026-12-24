"""Etapa 1: gera ../etapa-1-roteiro.html. python -X utf8 roteiro.py"""
import html,os,re
from fontes import F
e=html.escape
# n, nome, reais disponíveis, aviso, gancho, caso, momento, (A titulo,texto,fonte), (B), colega, escolha humana, eco, fontes do caso, 10 temas
P=[
(1,'Primeiro dia',4,'',
'Sete da manhã, chuva fina. Você ganha um crachá, um caderno e uma mesa ao lado de um gravador antigo.',
'O dono de uma loja acusa Josué, um ex-funcionário, de levar o dinheiro do caixa. Um colega de outra unidade, Wagner, sugere: “Vai lá e traz ele. É só uma conversa”. Josué não foi intimado e ninguém viu nada.',
'Na porta da casa de Josué: levar à força, convidar ou intimar? Se você força, tudo o que ele disser perde valor, e a loja fica sem resposta.',
('O processo no meio do caminho','Uma mulher responde a processo desde 2018 e quer saber se uma lei nova pode ajudá-la.','anpp'),
('Ofensa no balcão','Uma atendente chega chorando: um cliente a ofendeu pela cor. O balcão está cheio. O atendimento começa por um lugar reservado.','injuria'),
'Caíque','Contar ou não a Wagner o que você anotou no caderno.','Wagner lembra do que você contou. Isso volta no plantão 9.',['cond'],
['Prisão só em flagrante ou por ordem do juiz (CF, art. 5º, LXI)','Condução à força para interrogatório (ADPFs 395 e 444)','Direito de ficar calado e de ter advogado (CF, art. 5º, LXIII)','Avisar o juiz e a família (CF, art. 5º, LXII)','Saber quem prendeu (CF, art. 5º, LXIV)','Lei processual nova vale na hora (CPP, art. 2º)','Lei que mistura processo e pena (CF, art. 5º, XL)','Onde o CPP vale (CPP, art. 1º)','Analogia no processo penal (CPP, art. 3º)','Injúria racial (Lei 7.716/1989, art. 2º-A)']),
(2,'A carta sem nome',17,'',
'Debaixo da porta há um envelope sem remetente: “Olhem o galpão da rua do Farol. De madrugada entra carga roubada”.',
'É a primeira pista do caso que atravessa o jogo. Todo mundo tem pressa. Uns querem abrir o inquérito já, outros querem grampear o telefone do dono do galpão.',
'O que fazer com uma carta anônima? Checar primeiro. Você escolhe como: olhar o movimento da rua, consultar registros, conversar com vizinhos.',
('Dona Zuleide não quer processar','Um comerciante foi ameaçado por outro, mas ainda não decidiu se quer levar adiante. Sem a vontade dele, este inquérito não começa.',''),
('O telefonema de cima','Alguém pede que a investigação mude de mãos, sem explicar por quê. A delegada Iracema mostra o que a lei exige.',''),
'Iracema','Dizer aos vizinhos que a carta existe, ou proteger quem escreveu.','Quem escreveu a carta aparece no plantão 10, se confiar em você.',['anon'],
['O que fazer com denúncia anônima (CPP, art. 5º, § 3º)','Escuta só com carta anônima (Lei 9.296/1996, art. 2º)','Formas de começar o inquérito (CPP, art. 5º, I e II)','Crime que depende da vítima (CPP, art. 5º, § 4º)','Prazo para representar (CPP, art. 38)','Delegado nega abrir: a quem recorrer (CPP, art. 5º, § 2º)','Características do inquérito (CPP, arts. 9º, 14 e 20)','Prazos: preso e solto (CPP, art. 10)','Delegado não arquiva (CPP, art. 17)','Tirar o inquérito do delegado e indiciar (Lei 12.830/2013, art. 2º, §§ 4º e 6º)']),
(3,'A cápsula no chão',12,'Cita uma pessoa ferida. Nada é mostrado.',
'Dispararam contra a porta de uma oficina vizinha ao galpão. Um vigia foi levado ao hospital e vai ficar bem. No chão molhado, uma cápsula.',
'Curiosos pisam em tudo e a chuva aumenta. Jurandir, com pressa de ajudar, estende a mão para pegar a cápsula. A perita Naira ainda está a caminho.',
'Você isola o lugar, deixa pegar ou cobre o vestígio? Depois, cada etapa da cápsula vira um pequeno desafio de ordem.',
('A janela consertada','Uma casa foi arrombada, mas o dono já trocou o vidro antes da perícia. Ainda dá para provar?',''),
('O telefonema da madrugada','Uma família pergunta por que o exame no corpo do avô ainda não começou. É preciso explicar com calma.',''),
'Naira','Contar a Naira que Jurandir quase tocou na cápsula, ou deixar que ele conte.','Se a cápsula foi bem guardada, ela liga a arma ao galpão no plantão 10.',['cadeia'],
['Primeiro dever no local (CPP, art. 6º, I)','Deixou vestígio, tem exame (CPP, art. 158)','Vestígio sumiu: testemunha (CPP, art. 167)','Quando começa a cadeia de custódia (CPP, art. 158-A, § 1º)','Quem viu o vestígio cuida dele (CPP, art. 158-A, § 2º)','A ordem das etapas (CPP, art. 158-B)','Lacre: número e abertura (CPP, art. 158-D)','Quem faz a perícia (CPP, art. 159)','Autópsia: seis horas (CPP, art. 162)','Falha na custódia anula? (HC 653.515)']),
(4,'Quem levou?',12,'',
'Sexta de chuva, balcão lotado. Cinco pessoas perderam coisas, cada uma de um jeito.',
'Um entregador teve o celular tomado com ameaça. Alguém mostra a ele uma única foto e pergunta: “Foi esse, né?”. Ele, nervoso, diz que sim.',
'Aceitar o reconhecimento por uma foto só, repetir do jeito certo ou buscar outra prova? A memória do entregador é um vestígio: também se estraga.',
('O falso filho no telefone','Uma avó mandou dinheiro a quem fingiu ser o filho. Já um padeiro nunca mandou nada: invadiram a conta dele. Os crimes são diferentes.','fraude'),
('Barato demais','Um rapaz comprou um celular novo por um décimo do preço, na calçada. Ele sabia? Devia desconfiar?',''),
'Otávio','Contar ao entregador que o reconhecimento falhou, ou esperar outra prova.','O celular reaparece no galpão.',['reconh'],
['Furto: pena e aumento à noite (CP, art. 155, § 1º)','Quando o roubo termina (Súmula 582 do STJ)','Violência depois de pegar a coisa (CP, art. 157, § 1º)','Extorsão: a vítima precisa colaborar (CP, art. 158)','Furto por fraude ou estelionato (CC 181.538)','Golpe por rede social ou telefone (CP, art. 171, § 2º-A)','Estelionato já não depende da vítima (Lei 15.397/2026)','Receptação com e sem intenção (CP, art. 180)','Passos do reconhecimento (CPP, art. 226)','Reconhecimento malfeito (Tema 1.258)']),
(5,'Preso na hora',7,'',
'Wagner chega animado: “Achei quem vende os celulares. Eu encomendo dez, ele traz, a gente prende”.',
'A ideia parece ótima e é uma armadilha para o próprio caso. O caminho certo é mais lento: vigiar a venda que já ia acontecer, sem provocar. A tela também avisa: se ele já guardava coisa roubada antes, esse outro crime não foi provocado por ninguém.',
'Encomendar ou esperar? Depois da prisão, começa a corrida de Otávio contra o relógio: condutor, testemunhas, preso, papéis, 24 horas.',
('O feirante segurou','Um feirante viu um furto e segurou o homem até você chegar. Ele podia?',''),
('A mãe no banco da recepção','A mãe do preso espera desde cedo. O que ela tem direito de saber, e como dizer?',''),
'Otávio','Ficar até tarde ajudando Otávio com os papéis, ou ir descansar.','Otávio só conta o que aconteceu com ele há anos se você ficou.',['prep','custodia'],
['Quem pode e quem deve prender (CPP, art. 301)','As situações de flagrante (CPP, art. 302)','Crime que continua acontecendo (CPP, art. 303)','Flagrante preparado (Súmula 145 do STF)','Flagrante esperado','Ordem das oitivas no auto (CPP, art. 304)','Auto ao juiz em 24 horas (CPP, art. 306, § 1º)','Nota de culpa (CPP, art. 306, § 2º)','Audiência de custódia (CPP, art. 310; Rcl 29.303)','Quando algemar (Súmula Vinculante 11)']),
(6,'A porta fechada',6,'',
'O vendedor preso deu um endereço. É noite. Jurandir para na frente da porta e fica em silêncio tempo demais.',
'Ninguém ouve nada de estranho lá dentro. A moradora, Celeste, abre uma fresta e diz “podem ver”, olhando para as armas.',
'Entrar, pedir para gravar e assinar, ou voltar com mandado? Se você entra sem motivo, acha a mercadoria e perde a prova.',
('“Atitude suspeita”','Na praça, um colega quer revistar um rapaz só pela aparência. Você precisa dizer o que falta.','busca'),
('Dois celulares na mesa','Um caiu na fuga. O outro estava com o preso. A regra não é a mesma.','celular'),
'Jurandir','Perguntar a Jurandir por que ele travou na porta, ou respeitar o silêncio.','Aqui a prova principal pode cair. É a escolha que mais pesa no final.',['casa','consent'],
['Entrar em casa: regra e exceções (CF, art. 5º, XI)','Sem mandado, com flagrante (Tema 280)','Quem prova o consentimento (HC 598.051)','Mandado: de dia, mostrar e ler (CPP, art. 245)','Revista pessoal (CPP, art. 244)','O que não serve de motivo (HC 208.240)','Prova ilícita sai do processo (CPP, art. 157)','Prova que nasce da ilícita (CPP, art. 157, § 1º)','Celular perdido e celular apreendido (Tema 977)','Invadir casa é crime (Lei 13.869/2019, art. 22)']),
(7,'A ligação das três da manhã',4,'Violência doméstica. Nada é encenado. Há botão para ir direto às questões.',
'O telefone toca. Do outro lado, silêncio, e depois uma voz baixa pedindo uma pizza que a delegacia não vende.',
'Você entende o pedido de ajuda e manda a viatura. O caso começa quando Marina já está segura, na sala de acolhimento, com um copo de água.',
'Como ouvir sem fazer Marina repetir tudo, e quem pode afastar o agressor de casa? Recife é sede de comarca: aqui, quem decide é o juiz.',
('O vizinho','Uma mulher é perseguida pelo vizinho e nunca teve nada com ele. Ela também tem direito à medida protetiva.','fora'),
('A queixa de um ano atrás','Um colega diz a uma mulher que ela perdeu o prazo de seis meses. A lei mudou em 2026.',''),
'Caíque','O que dizer a Marina quando ela pergunta: “A culpa foi minha?”.','Marina pode voltar no plantão 12, de outro jeito.',['mp138','prazo'],
['Formas de violência, com a vicária (Lei 11.340/2006, art. 7º)','Precisa morar junto? (Lei 11.340/2006, art. 5º)','Atendimento sem repetir a dor (Lei 11.340/2006, art. 10-A)','Quem afasta o agressor (Lei 11.340/2006, art. 12-C)','Pedido ao juiz em 48 horas (Lei 11.340/2006, art. 12, III)','Quanto dura a medida (Tema 1.249)','Fora de casa também vale (Tema 1.412)','Descumprir a medida (Lei 11.340/2006, art. 24-A)','Prazo de 12 meses (Lei 15.438/2026)','Feminicídio e vicaricídio (CP, arts. 121-A e 121-B)']),
(8,'Foi legítima defesa?',43,'Cita uma morte. A cena mostra só o depois, sem corpo.',
'Um comerciante liga: “Entraram na minha loja. Eu atirei”. A loja está arrumada demais.',
'Há três versões e uma linha do tempo no chão. O invasor estava avançando ou já corria para a rua quando veio o disparo? Você monta a sequência com as pistas.',
'Em que segundo a defesa deixa de ser defesa? Você arrasta o instante na linha do tempo e vê a resposta jurídica mudar.',
('“Defendi minha honra”','Num depoimento, um homem usa essa frase para explicar a agressão à esposa. O que você escreve, e o que essa frase vale?','honra'),
('O soco no jogo de dominó','Dois amigos brigaram. Um ficou 40 dias sem poder trabalhar. Que lesão é essa?',''),
'Naira','Como dar a notícia à irmã do homem que morreu, mesmo ele tendo invadido a loja.','A irmã agradece ou fecha a porta. Conta para a Confiança.',[],
['Legítima defesa: requisitos (CP, art. 25)','A agressão já tinha acabado','Excesso (CP, art. 23, parágrafo único)','Estado de necessidade (CP, art. 24)','Dolo eventual e culpa consciente (CP, art. 18)','Tentativa (CP, art. 14, II)','Desistir e arrepender-se (CP, art. 15)','Homicídio privilegiado e qualificado (CP, art. 121)','Lesão leve, grave e gravíssima (CP, art. 129)','“Legítima defesa da honra” (ADPF 779)']),
(9,'Dentro de casa também',24,'Fala de maus-tratos a preso. Nada é encenado.',
'Alguém avisou o galpão antes da operação. As luzes do corredor ficam acesas a noite toda.',
'As pistas apontam para Wagner: cafés pagos, perguntas demais, um depósito sem explicação. Ele vendia avisos. Não era tarefa dele, mas o cargo abria as portas.',
'Falar com ele em particular, contar a todos ou levar à delegada por escrito? E que crime é: pediu, exigiu ou só deixou de fazer?',
('A confissão no carro','Um preso “confessou” dentro da viatura e chegou machucado. Samira pede o registro. O que fazer agora?','confis'),
('O protesto','Um colega quer ir a um ato contra o governo e pergunta o que o Estatuto diz.','estat'),
'Iracema','Contar ou não que você mesmo(a) deu informação a Wagner no plantão 1.','Assumir o erro custa um pouco de Legalidade agora e abre o melhor final depois.',['corr'],
['Concussão ou corrupção: exigir x pedir (CP, arts. 316 e 317)','Favor fora da função (REsp 1.745.410)','Prevaricação (CP, art. 319)','Peculato (CP, art. 312)','Peculato por descuido (CP, art. 312, § 2º)','Contar segredo do cargo (CP, art. 325)','Abuso de autoridade exige intenção especial (Lei 13.869/2019, art. 1º)','Tortura e quem se omite (Lei 9.455/1997, art. 1º, § 2º)','Confissão fora da delegacia (AREsp 2.123.334)','Estatuto do Policial Civil (Lei 6.425/1972, art. 31)']),
(10,'A rede do galpão',9,'',
'O quadro da sala está cheio de fios. A carta, a cápsula e o celular do entregador apontam para o mesmo lugar.',
'O grupo tem chefe, motorista, vendedor e quem cuida do dinheiro. É hora de escolher as ferramentas da investigação, cada uma com sua chave: a ordem do juiz.',
'Você frequenta o bar do galpão para “ficar amigo” deles, ou pede autorização? A primeira escolha parece esperta e destrói o caso.',
('Trinta gramas','Uma pessoa é levada com maconha. É uso ou tráfico? O peso ajuda, mas não decide sozinho.','maconha'),
('Quem escreveu a carta','A pessoa da carta quer falar. Se for investigada também, pode haver acordo, e o juiz fica fora da conversa.',''),
'Jurandir','Prometer segurança a quem escreveu a carta, ou dizer só o que você pode garantir.','Uma promessa que não se cumpre volta no plantão 12.',['infil','escuta'],
['Organização criminosa: quatro pessoas (Lei 12.850/2013, art. 1º)','Facção: três pessoas (Lei 15.358/2026, art. 2º, § 2º)','Associação criminosa (CP, art. 288)','Associação para o tráfico: duas pessoas (Lei 11.343/2006, art. 35)','Uso ou tráfico (Tema 506)','Infiltração exige juiz (Lei 12.850/2013, art. 10)','Esperar a hora certa (Lei 12.850/2013, art. 8º)','Acordo de colaboração (Lei 12.850/2013, art. 4º, § 6º)','Quando cabe escuta (Lei 9.296/1996, art. 2º)','Prazo e renovação da escuta (Tema 661)']),
(11,'Cinco dias',19,'',
'O juiz decretou a prisão temporária do suspeito principal. Um relógio aparece no canto da tela: cinco dias.',
'Cada dia é uma cena curta. Falta uma prova que ligue Heitor, o dono do galpão, às cargas. Samira defende Heitor e faz bem o trabalho dela.',
'No quinto dia, sem prova nova: soltar, pedir prorrogação ou pedir preventiva? Pedir por hábito é o erro que a banca adora.',
('A fiança','Uma pessoa foi presa por crime com pena de até quatro anos. O delegado pode resolver sozinho?',''),
('“Mas o crime é grave!”','Um comunicado pede prisão preventiva só pela gravidade do crime. A lei de 2025 diz o que falta.',''),
'Samira','Contar a Samira que a família de Heitor ligou preocupada, ou só anotar o recado.','O respeito entre você e Samira muda o último plantão.',['temp'],
['Quem decreta a temporária (Lei 7.960/1989, art. 2º)','Prazo: 5 + 5 dias (Lei 7.960/1989, art. 2º)','Prazo no crime hediondo (Lei 8.072/1990, art. 2º, § 4º)','Os cinco requisitos (ADIs 3.360 e 4.109)','Preventiva: juiz não decreta sozinho (CPP, art. 311)','Gravidade abstrata não basta (CPP, art. 312, § 4º)','Em que crimes cabe preventiva (CPP, art. 313)','Outras medidas antes da prisão (CPP, art. 319)','Fiança pelo delegado (CPP, art. 322)','Crimes sem fiança (CPP, art. 323)']),
(12,'A última noite',9,'Cita adolescente em situação de rua. Só acolhimento e proteção.',
'Véspera de feriado, a cidade inteira na rua. A chuva para pela primeira vez.',
'O caso do galpão vai ao fórum de manhã. Durante a noite, as pessoas que você atendeu voltam, uma a uma, e o que você fez por elas aparece.',
'De madrugada, Heitor oferece a prova que falta por um caminho torto. É a última pergunta do jogo.',
('Dois adolescentes na calçada','Moradores pedem que “recolham” dois adolescentes que dormem na praça. Não houve ato infracional.','eca'),
('O carro que não parou','Um motorista bateu e foi embora. No porta-malas havia uma arma. Na casa, passarinhos em gaiolas.','fuga'),
'Todos','Escrever a última página do diário.','Quatro finais possíveis.',[],
['Criança e adolescente: idades (ECA, art. 2º)','Quando se pode apreender (ECA, arts. 106 e 230)','Quando cabe internação (ECA, art. 122)','Posse ou porte de arma (Lei 10.826/2003, arts. 12 e 14)','Beber e dirigir (CTB, art. 306)','Fugir do local (CTB, art. 305)','Quem socorre não é preso em flagrante (CTB, art. 301)','Animal silvestre em gaiola (Lei 9.605/1998, art. 29)','O que é menor potencial ofensivo (Lei 9.099/1995, art. 61)','Termo circunstanciado (Lei 9.099/1995, art. 69)']),
]
assert len(P)==12 and all(len(p[13])==10 for p in P)
usa=[i for p in P for i in p[12]+[x for x in (p[7][2],p[8][2]) if x]]
assert set(usa)==set(F) and len(usa)==len(set(usa)),set(F)^set(usa)
G=[
('Iracema Valença','Delegada, 47 anos, ela','#8c2f4b','Inquérito, Lei 12.830/2013 e prisões','Fala pouco e ouve até o fim. Rega as plantas da sala quando precisa pensar.','Recebe pressão para largar o caso do galpão.','Exige que a ordem venha por escrito e com motivo, como manda a lei. Você pode ser quem guarda a cópia.'),
('Otávio Brandão','Escrivão, 39 anos, ele','#2d6a6a','Flagrante, prazos e papéis','Humor seco, três canetas iguais no bolso. Confere tudo três vezes.','Anos atrás perdeu um prazo, um preso foi solto e ele nunca contou o que sentiu.','Aprende a pedir ajuda e cria a lista de prazos que a equipe toda passa a usar.'),
('Naira Campelo','Perita criminal, 34 anos, ela','#a8691c','Local de crime e cadeia de custódia','Curiosa e exata. Usa implante coclear e desliga o som quando quer se concentrar.','Foi chamada para outro laboratório e tem medo de deixar um laudo mal explicado.','Explica o próprio laudo no fórum, com os limites dele, e decide se vai ou fica.'),
('Jurandir Lessa','Agente veterano, 58 anos, ele','#3d4f8a','Abordagem, busca, casa e drogas','Conhece cada rua e cada cachorro do bairro. Canta baixinho ao dirigir.','Há muitos anos entrou numa casa sem motivo. A prova caiu e uma família ficou sem resposta.','Conta a história aos novos antes de se aposentar. Pode, ou não, procurar aquela família.'),
('Caíque Moura','Estagiário de Direito, 21 anos, ele','#4b7a35','Direitos fundamentais, Maria da Penha, ECA','Pergunta o que você também quer perguntar. Traz pão da padaria da mãe.','Comenta um caso com um amigo sem pensar no sigilo.','Assume o erro, repara o que pode e escolhe entre a Defensoria e a polícia.'),
('Samira Duarte','Advogada de defesa, 41 anos, ela','#6b4a86','Direitos do preso','Educada, firme e preparada. Nunca pede favor, pede o que está na lei.','Precisa defender alguém em quem não acredita por inteiro.','Mostra que defesa boa também melhora a investigação. Às vezes ela ganha, e com razão.'),
]
FIN=[
('Manhã limpa','Legalidade e Prova altas','O caso se sustenta no fórum. A equipe toma café na calçada, ao sol.'),
('A prova ficou, alguém foi embora','Legalidade e Prova altas, Confiança baixa','O caso anda, mas uma pessoa que precisava de você não voltou. O diário pergunta por quê.'),
('Recomeçar do jeito certo','A prova principal caiu','Parte do caso se perde. Você conta a verdade às vítimas e reabre a pasta com o que é lícito.'),
('A porta aberta','Assumiu o próprio erro e cuidou dos laços','Além do resultado do caso, cada colega fecha a própria história. Você ganha a mesa de Jurandir.'),
]
SALAS=[ # x,y,w,h,nome,desc,cor
(20,20,200,150,'Pátio','viatura: saída para as cenas de rua','#cfd6dc'),
(20,180,200,170,'Recepção','balcão, bancos, janela com chuva','#f2d9a7'),
(20,360,200,120,'Acolhimento','sala reservada, luz baixa','#f3c3c9'),
(230,20,190,150,'Cartório','papéis, relógio de 24 horas, gravador','#bfe0dc'),
(430,20,170,150,'Gabinete','Iracema e as plantas','#e6c0cd'),
(610,20,170,150,'Sala de oitivas','mesa redonda e câmera','#d8cdea'),
(230,250,370,130,'Sala da equipe','sua mesa, diário, Quadro de Casos em Aberto','#f7e7c4'),
(610,250,170,130,'Entrevista reservada','advogado e preso, a sós','#d8cdea'),
(230,390,120,90,'Copa','recupera Energia','#cfe5c0'),
(360,390,120,90,'Descanso','dormir, ouvir a chuva','#cfe5c0'),
(490,390,110,90,'Vestígios','armário lacrado','#f0c89a'),
(610,390,170,90,'Custódia','cela provisória, sempre registrada','#cfd6dc'),
]
svg=''.join(f'<g><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{c}" stroke="#4a4038" stroke-width="3"/><text x="{x+w/2}" y="{y+h/2-6}" class="sn">{e(n)}</text>'+''.join(f'<text x="{x+w/2}" y="{y+h/2+14+i*15}" class="sd">{e(l)}</text>' for i,l in enumerate(__import__("textwrap").wrap(d,max(14,int(w/8)))))+'</g>' for x,y,w,h,n,d,c in SALAS)
def src(k): a,b,u=F[k];return f'<p class="src"><b class="tag real">Decisão real</b> <a href="{e(u)}">{e(a)}</a>. {e(b)}</p>'
COM='<p class="src"><b class="tag comum">Situação comum, caso inventado</b></p>'
def plantao(p):
    n,nome,reais,aviso,gancho,caso,mom,A,B,col,hum,eco,fs,tem=p
    oc=lambda t,o:f'<div class="oc"><h4>Ocorrência {t}: {e(o[0])}</h4><p>{e(o[1])}</p>{src(o[2]) if o[2] else COM}</div>'
    return f'''<details class="pl"{' open' if n==1 else ''}><summary><i>{n}</i><span>{e(nome)}<small>{e(gancho)}</small></span></summary><div class="in">{f'<p class="av"><b>Aviso de tema:</b> {e(aviso)}</p>' if aviso else ''}
<h4>Caso principal</h4><p>{e(caso)}</p>{''.join(map(src,fs)) or COM}
<h4>O momento que decide</h4><p>{e(mom)}</p><div class="duo">{oc('A',A)}{oc('B',B)}</div>
<p><b>Quem ensina:</b> {e(col)}. <b>Escolha humana, sem certo ou errado:</b> {e(hum)}</p><p><b>O que volta depois:</b> {e(eco)}</p>
<h4>As 10 questões</h4><ol class="q">{''.join(f'<li>{e(t)}</li>' for t in tem)}</ol><p class="m">Questões reais da Cebraspe que você já tem sobre estes assuntos: {reais}.</p></div></details>'''
LEIS=[
('15.272, de 26/11/2025','Preventiva e custódia: critérios de periculosidade; gravidade em abstrato não basta (CPP, arts. 310 e 312).','5 e 11'),
('15.280, de 5/12/2025','Penas maiores nos crimes sexuais contra vulnerável, medidas protetivas no CPP (art. 350-A) e novo art. 338-A do CP.','7 e Modo Treino'),
('15.353, de 8/3/2026','Vulnerabilidade absoluta no art. 217-A do CP.','Modo Treino'),
('15.358, de 24/3/2026','Marco do crime organizado: facção com três ou mais pessoas; inquérito de 90 dias (preso) e 270 (solto) nos crimes dessa lei; custódia por vídeo.','5 e 10'),
('15.383, de 9/4/2026','Tornozeleira para o agressor como medida própria (Lei Maria da Penha, art. 12-D).','7'),
('15.384, de 9/4/2026','Violência vicária e crime de vicaricídio (CP, art. 121-B).','7'),
('15.397, de 30/4/2026','Furto simples 1 a 6 anos; furto de celular 4 a 10; roubo 6 a 10; receptação 2 a 6; estelionato deixou de depender da vítima.','4'),
('15.410 e 15.411, de 20/5/2026','Nova forma de tortura contra a mulher; afastamento do agressor também por risco sexual, moral ou patrimonial.','7 e 9'),
('15.438, de 18/6/2026','Doze meses para queixa ou representação na violência doméstica contra a mulher.','7'),
('15.487, de 6/8/2026','Violência sexual digital contra criança e adolescente, ronda virtual e infiltração na internet.','Modo Treino'),
('15.517, de 22/9/2026','Furto e roubo de combustível.','4'),
]
DUV=[
('Avisar o direito ao silêncio já na abordagem','O STF ainda não terminou o Tema 1.185. No jogo: o aviso é obrigatório no interrogatório, e a tela mostra que a abordagem está em discussão. Avisar sempre é o caminho seguro.','https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num=1185'),
('Audiência de custódia por vídeo','A Lei 15.358/2026 pôs o vídeo como regra, e quatro ações no STF (ADIs 7.952, 7.956, 7.957 e 7.958) questionam essa lei. Não achei decisão final. Nenhuma questão vai depender só disso.',F and 'https://noticias.stf.jus.br/postsnoticias/audiencia-publica-em-dois-dias-stf-debateu-pontos-da-lei-antifaccao-e-limites-constitucionais/'),
('Descumprir medida protetiva: qual artigo?','Desde 2025 há dois textos quase iguais: art. 24-A da Lei Maria da Penha e art. 338-A do CP. A pena é a mesma, 2 a 5 anos e multa. As questões dirão de qual lei falam.','https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15280.htm'),
]
linhas=lambda xs:''.join('<tr>'+''.join(f'<td>{c}</td>' for c in x)+'</tr>' for x in xs)
H=f'''<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Plantão 24h, Etapa 1: roteiro</title><style>
:root{{--bg:#eef0ea;--c:#fffdf8;--t:#2a2722;--m:#645d52;--a:#8a3f1d;--l:#d8d2c4;--s:#fbeecb;--r:#dcebdc;--rt:#1f5130;--k:#e6e2f1;--kt:#46386b}}
@media(prefers-color-scheme:dark){{:root{{--bg:#1a1c1b;--c:#252725;--t:#f0ece3;--m:#b5ada0;--a:#f0a57d;--l:#40413c;--s:#43391f;--r:#264430;--rt:#c3ecce;--k:#3a3450;--kt:#ddd4f5}}}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--t);font:18px/1.55 system-ui,"Segoe UI",sans-serif}}main{{max-width:940px;margin:auto;padding:28px 16px 70px}}
h1{{font:700 40px/1.1 Georgia,serif;margin:0 0 10px}}h2{{font:700 27px/1.2 Georgia,serif;margin:44px 0 12px}}h3{{font-size:19px;margin:0 0 2px}}h4{{font-size:17px;margin:16px 0 4px}}p{{margin:6px 0}}a{{color:var(--a)}}.m,small{{color:var(--m)}}
.cx{{background:var(--s);border-radius:12px;padding:14px 18px;margin:14px 0}}.g{{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:14px}}.g>div,.pl,.map{{background:var(--c);border:1px solid var(--l);border-radius:12px}}.g>div{{padding:16px;border-top:6px solid var(--p,var(--a))}}
.pl{{margin:10px 0}}summary{{display:flex;gap:14px;padding:14px 16px;cursor:pointer;align-items:flex-start;font-weight:700;font-size:20px}}summary i{{font:700 26px/1 Georgia,serif;color:var(--a);min-width:34px;padding-top:3px}}summary small{{display:block;font-weight:400;font-size:16px;margin-top:2px}}.in{{padding:0 16px 16px;border-top:1px solid var(--l)}}
.duo{{display:grid;grid-template-columns:1fr 1fr;gap:18px}}.q{{columns:2;column-gap:30px;font-size:16px;margin:6px 0;padding-left:26px}}.q li{{break-inside:avoid;padding:2px 0}}.src{{font-size:16px}}.tag{{display:inline-block;padding:1px 9px;border-radius:20px;font-size:14px}}.real{{background:var(--r);color:var(--rt)}}.comum{{background:var(--k);color:var(--kt)}}.av{{background:var(--s);padding:8px 12px;border-radius:8px;margin-top:12px}}
.map{{padding:10px;overflow-x:auto}}svg{{display:block;min-width:640px;width:100%}}.sn{{font:700 16px system-ui;text-anchor:middle;fill:#2a2722}}.sd{{font:12.5px system-ui;text-anchor:middle;fill:#4a4038}}table{{width:100%;border-collapse:collapse;background:var(--c)}}td,th{{text-align:left;vertical-align:top;padding:9px 10px;border-top:1px solid var(--l);font-size:16px}}.w{{overflow-x:auto}}
@media(max-width:640px){{h1{{font-size:32px}}.duo{{grid-template-columns:1fr}}.q{{columns:1}}}}</style><main>
<h1>Plantão 24h</h1><p>Etapa 1: roteiro, mapa e fontes. Nada foi programado ainda. Leia, mude o que quiser e aprove.</p>
<div class="cx"><b>A história em quatro linhas.</b> Você começa a trabalhar na Delegacia da Maré Alta, um bairro inventado do Recife. Uma carta sem nome fala de um galpão. Durante doze plantões, essa pista cresce, alguém de dentro atrapalha e a prova pode ficar de pé ou cair. Quem decide é o jeito como você trabalha.</div>
<h2>Como uma decisão funciona</h2><p>Há dois tipos de escolha, e a tela sempre diz qual é. <b>Escolha da lei</b> tem moldura cor de tijolo, cinco opções e uma certa. <b>Escolha humana</b> tem moldura azul e nenhuma resposta errada.</p>
<p>Exemplo, no plantão 6: você entra na casa sem motivo. Acha os celulares. Jurandir abaixa a cabeça. Samira pergunta o que vocês viram <i>antes</i> de entrar, e não há resposta. A prova sai do caso. Nessa hora aparece o botão <b>Rever a Fita</b>: o velho gravador do cartório gira ao contrário, a porta se fecha e você tenta de novo. A nota guarda a primeira resposta. A história guarda a última.</p>
<p>Se as três fitas acabarem, o jogo continua com a consequência. Ninguém fica preso numa tela. Pergunta em branco não existe: o jogo pede sempre um palpite, porque na sua prova errar não desconta ponto.</p>
<div class="w"><table><tr><th>Medidor</th><th>O que mexe nele</th><th>Para que serve</th></tr><tr><td>Legalidade</td><td>Escolhas da lei</td><td>Decide se o caso resiste no fórum</td></tr><tr><td>Prova</td><td>Vestígios, depoimentos e buscas</td><td>Cai se a prova for ilícita, mesmo que verdadeira</td></tr><tr><td>Confiança</td><td>Escolhas humanas e jeito de atender</td><td>Abre conversas, ajuda e cenas extras</td></tr><tr><td>Energia</td><td>Tempo, copa, descanso, conversa</td><td>Com pouca Energia, some a dica do colega. A explicação nunca some</td></tr></table></div>
<p>Trava que vou testar em todas as cenas: nenhuma opção ilegal pode somar mais pontos do que a legal.</p>
<h2>Personagens</h2><div class="g">{''.join(f'<div style="--p:{c}"><h3>{e(n)}</h3><p class="m">{e(q)}</p><p>{e(j)}</p><p><b>Ensina:</b> {e(t)}.</p><p><b>O nó:</b> {e(a)}</p><p><b>Como se resolve:</b> {e(r)}</p></div>' for n,q,c,t,j,a,r in G)}</div>
<p><b>Você:</b> nome livre, pronome (ela, ele ou elu), tom de pele, cabelo, roupa e óculos. <b>Wagner Tenório</b>, agente emprestado de outra unidade, é simpático e ajuda bastante. É ele quem vaza informação. O jogo dá pistas desde o plantão 1.</p>
<h2>Mapa da delegacia</h2><div class="map"><svg viewBox="0 0 800 500" role="img" aria-label="Planta da delegacia com doze ambientes"><rect width="800" height="500" rx="12" fill="#e9e2d3"/><text x="505" y="216" class="sd">corredor</text>{svg}</svg></div>
<p>Uma casa aberta, sem teto, vista em ângulo. As salas novas vão se iluminando conforme você avança. Fora dela há sete cenas pequenas: rua da feira, oficina, praça, casa de Celeste, loja do comerciante, galpão e fórum.</p>
<h2>Os 12 plantões</h2><p>Toque em cada um para abrir. Cada plantão tem um caso, duas ocorrências e dez questões.</p>{''.join(map(plantao,P))}
<h3 style="margin-top:22px">Mural da Polícia Civil: 12 questões a mais</h3><p>A legislação estadual entra em um cartaz por plantão, na sala da equipe: Constituição de Pernambuco (arts. 101 a 105-B), Lei 6.425/1972, Lei 6.123/1968, LC 137/2008 e LC 317/2015. O jogo fica com 132 questões no mínimo.</p>
<h2>Os quatro finais</h2><div class="g">{''.join(f'<div><h3>{e(a)}</h3><p class="m">{e(b)}</p><p>{e(c)}</p></div>' for a,b,c in FIN)}</div><p>Todos os finais mostram o painel de estudo completo. Nenhum esconde conteúdo.</p>
<h2>Questões reais e criadas</h2><p>Você já tem {sum(p[2] for p in P)} questões reais da Cebraspe sobre estes assuntos, das provas de PC-PE, Polícia Científica de PE, PC-PB, PC-RO, PC-MA e PC-GO. Minha proposta: dentro da história, a maioria é <b>Criada para treino</b>, feita para a cena. As reais entram no Modo Treino e no Modo Prova, com banca, ano, cargo e número.</p><p>O jogo com questões reais fica em arquivo seu. Se um dia ele for para o seu app, que é público, os enunciados reais ficam de fora, como já fazemos nos 3Ds.</p>
<h2>Leis novas e onde aparecem</h2><p>Li o texto de cada uma no Planalto em 24/12/2026. Além das que você listou, encontrei outras que já valiam em 2/10/2026.</p><div class="w"><table><tr><th>Lei</th><th>O que muda para a sua prova</th><th>Plantão</th></tr>{linhas([tuple(map(e,x)) for x in LEIS])}</table></div>
<p>Ficam fora, por serem posteriores ao edital: Emendas 140 a 143, Lei 15.555 (ECA) e Lei 15.587 (crimes ambientais). Decisões de tribunal podem cair se publicadas até 5/2/2027 (item 21.33), então vou reconferir perto da data.</p>
<h2>O que ainda está em discussão</h2><p>Nestes três pontos o jogo vai mostrar um aviso na tela.</p>{''.join(f'<h4>{e(a)}</h4><p>{e(b)} <a href="{e(u)}">Página oficial</a></p>' for a,b,u in DUV)}
<h2>Fontes</h2><p>{len(F)} decisões abertas em página oficial do STF ou do STJ em 24/12/2026. Li a notícia oficial, o informativo ou a ementa, não o processo inteiro. Os casos do jogo mudam nomes, lugares e detalhes.</p><div class="w"><table><tr><th>Decisão</th><th>O que diz, em palavras simples</th></tr>{linhas([(f'<a href="{e(u)}">{e(a)}</a>',e(b)) for a,b,u in F.values()])}</table></div>
<p>Leis: Constituição, CP, CPP e leis especiais no <a href="https://www.planalto.gov.br/legislacao">Planalto</a>. Estaduais na <a href="https://legis.alepe.pe.gov.br/">Alepe</a>. Programa da prova: Edital nº 1 da PCPE, de 2/10/2026, com retificações.</p>
<h2>O que falta conferir</h2><ul><li>Já li no Planalto os artigos que sustentam os casos principais. Alguns citados só na lista de questões, como a Lei 10.826/2003 (armas), serão relidos quando eu escrever cada questão.</li><li>As súmulas 582 do STJ e Vinculante 11 do STF serão relidas na página oficial antes de entrar no jogo.</li><li>A legislação estadual será conferida de novo na Alepe a cada questão do mural.</li><li>O desempenho no seu tablet só dá para saber com o Plantão 1 rodando nele.</li></ul></main></html>'''
H=re.sub(r'\n+','\n',H)
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','etapa-1-roteiro.html'),'w',encoding='utf-8').write(H)
print(len(H)//1024,'KB',len(F),'decisões',sum(p[2] for p in P),'reais')
