# Plantão 24h

Jogo de estudo em 3D para Agente da PC-PE. Jogue em https://letslytherin.github.io/plantao-24h/ ou baixe `plantao-24h.html`, que funciona sem internet.

- Prontos: os 12 plantões, catorze plantões extras, os quatro finais, Casos em Aberto, Modo Treino, Modo Prova e Painel.
- Pelo site, dá para instalar como aplicativo e jogar sem internet. O ícone sai de `fonte/icone/gera.py`.
- Fontes em `fonte/jogo`. Para montar: `python -X utf8 monta.py` dentro dessa pasta.
- Para conferir gabaritos: `node fonte/confere.js`.
- Sala de Estudos: `fonte/jogo/estudo.js` abre o app PC-PE Estudo, que mora no mesmo endereço, e mostra o plano do dia, os materiais e onde cada assunto aparece no jogo. Nada do app é copiado para cá.
- Assunto de cada pergunta: `fonte/jogo/capitulos.js`. Para conferir: `node fonte/confere_capitulos.js`.
- Para testar o jogo junto com o app: `python -X utf8 fonte/previa.py` e abrir a porta 8802.
- As questões deste repositório são criadas para treino, não são de prova real. O jogo aceita um arquivo particular de questões reais, que não fica aqui.
- Este repositório é público: nunca colocar aqui enunciado de prova real nem dado pessoal.
