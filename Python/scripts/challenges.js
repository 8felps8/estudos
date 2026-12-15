/*
  Banco de desafios difíceis.
  "requires" é o último módulo que precisa estar concluído para liberar o desafio.
  Todos são do tipo practice (tarefa no seu computador com checklist).
*/

const CHALLENGES = [
  {
    id: "d1",
    requires: 4,
    title: "Gerador de padrões",
    statement: [
      "Crie um programa de menu que desenha padrões geométricos de qualquer tamanho.",
    ],
    steps: [
      "Mostre um menu: 1 diamante, 2 xadrez, 3 X, 4 espiral quadrada, 0 sair.",
      "Peça o tamanho e valide: só números entre 3 e 30.",
      "Desenhe o padrão escolhido e volte ao menu até a pessoa escolher sair.",
      "O diamante e o X devem ficar simétricos com qualquer tamanho, par ou ímpar.",
    ],
    help: [
      "Para o X: numa grade de tamanho n, a posição (x, y) faz parte do X quando `x == y` ou `x == n - 1 - y`.",
      "A espiral é o mais difícil: pense em 'andar' pela grade virando à direita sempre que encontrar a borda ou uma parte já desenhada.",
    ],
    checklist: [
      "O menu repete até escolher sair",
      "Entradas inválidas não quebram o programa",
      "Os 4 padrões funcionam em vários tamanhos",
      "Diamante e X são simétricos",
    ],
    tip: "Escreva primeiro uma função por padrão, que recebe o tamanho e devolve o texto. O menu só chama as funções. Fica fácil adicionar um padrão novo depois.",
  },
  {
    id: "d2",
    requires: 6,
    title: "Letreiro gigante",
    statement: [
      "Escreva palavras em letras gigantes no terminal, montadas com caracteres.",
    ],
    steps: [
      "Crie um dicionário que liga cada letra (pelo menos de A a J e o espaço) a um desenho de 5 linhas.",
      "Peça uma palavra e mostre-a gigante, com as letras lado a lado.",
      "Letras que não estão no dicionário viram `?`.",
      "Deixe escolher o caractere usado no desenho (`#`, `@`, `█`).",
    ],
    help: [
      "Guarde cada letra como uma lista de 5 strings do mesmo tamanho, ex.: `'A': [' ### ', '#   #', '#####', '#   #', '#   #']`.",
      "Para juntar lado a lado: para cada linha de 0 a 4, junte a linha correspondente de todas as letras.",
    ],
    checklist: [
      "A palavra aparece gigante e alinhada",
      "Letras desconhecidas viram ?",
      "O caractere do desenho pode ser trocado",
    ],
    tip: "Esse é o princípio das fontes 'figlet' usadas em banners de terminal. Depois, procure a biblioteca `pyfiglet` e compare com a sua.",
  },
  {
    id: "d3",
    requires: 7,
    title: "Biblioteca de formas",
    statement: [
      "Amplie a sua biblioteca de desenho com formas geométricas e monte uma paisagem.",
    ],
    steps: [
      "`desenhar_linha(grade, x1, y1, x2, y2, c)` entre quaisquer dois pontos.",
      "`desenhar_circulo(grade, cx, cy, raio, c, preenchido=False)`.",
      "`desenhar_triangulo(grade, p1, p2, p3, c)` usando a função de linha.",
      "`preencher(grade, x, y, c)`: pinta uma área fechada, como o balde de tinta.",
      "Monte uma paisagem: sol, montanhas, casa e árvores.",
    ],
    help: [
      "Linha: calcule a maior distância entre x e y (`passos = max(abs(x2 - x1), abs(y2 - y1))`) e avance em `passos` partes iguais, arredondando cada ponto.",
      "Preenchimento: use uma lista de 'pontos a visitar'. Tire um ponto, pinte, e coloque os 4 vizinhos que ainda têm a cor antiga.",
    ],
    checklist: [
      "Linhas funcionam em qualquer direção",
      "O círculo tem a proporção corrigida",
      "O preenchimento não 'vaza' para fora de áreas fechadas",
      "A paisagem usa só funções da biblioteca",
    ],
    tip: "O preenchimento com lista de pontos a visitar é um algoritmo clássico (flood fill). A mesma ideia aparece em jogos e em ferramentas de imagem.",
  },
  {
    id: "d4",
    requires: 8,
    title: "Arte com semente",
    statement: [
      "Crie um gerador de arte que recebe uma semente e sempre gera a mesma imagem para ela.",
    ],
    steps: [
      "Receba a semente pela linha de comando: `python arte.py 42` (use `sys.argv`).",
      "Gere uma composição aleatória com a sua biblioteca: círculos, linhas e estrelas, com posições e quantidades sorteadas.",
      "Salve em `arte-42.txt` (o nome do arquivo usa a semente).",
      "Sem semente informada, sorteie uma, mostre qual foi e use.",
      "Trate os erros: semente que não é número e falta de permissão para salvar.",
    ],
    help: [
      "`import sys` e `sys.argv` é a lista com o que foi digitado: `sys.argv[1]` é o primeiro argumento depois do nome do arquivo.",
    ],
    checklist: [
      "A mesma semente gera sempre a mesma arte",
      "Sem semente, uma é sorteada e mostrada",
      "Os erros mostram mensagens claras",
    ],
    tip: "Muitos artistas generativos publicam a semente junto da obra. Assim, qualquer pessoa pode recriar exatamente a mesma imagem.",
  },
  {
    id: "d5",
    requires: 9,
    title: "Interferência de ondas",
    statement: [
      "Simule duas pedras caindo num lago: duas ondas circulares que se cruzam e criam padrões de interferência.",
    ],
    steps: [
      "Use `np.meshgrid` para a tela inteira.",
      "Calcule a distância de cada posição até dois centros diferentes.",
      "Some `np.sin(distancia1 * frequencia)` e `np.sin(distancia2 * frequencia)` e normalize de 0 a 1.",
      "Converta para caracteres com a rampa e mostre.",
      "Tudo sem nenhum `for` nos cálculos.",
    ],
    help: [
      "Normalizar de 0 a 1: `(valor - valor.min()) / (valor.max() - valor.min())`.",
      "Para animar depois (no Módulo 12), basta somar o tempo dentro do seno: `np.sin(d1 * f - t)`.",
    ],
    checklist: [
      "Aparecem os padrões de interferência entre os dois centros",
      "A proporção está correta",
      "Não há `for` nos cálculos",
    ],
    tip: "Teste três ou quatro centros e frequências diferentes. É um gerador infinito de padrões bonitos com poucas linhas.",
  },
  {
    id: "d6",
    requires: 10,
    title: "Comparador de rampas",
    statement: [
      "Gere uma única imagem PNG que compara a mesma foto convertida com rampas e modos diferentes.",
    ],
    steps: [
      "Escolha 3 rampas: curta (`' .oO@'`), média e longa (com 15 ou mais caracteres).",
      "Para cada uma, gere a versão em uma cor e a versão colorida (6 imagens no total).",
      "Monte as 6 lado a lado numa grade de 3 x 2 numa única imagem, com o nome da rampa embaixo de cada uma.",
      "Salve como `comparacao.png`.",
    ],
    help: [
      "Para colar uma imagem dentro de outra: `tela.paste(imagem, (x, y))`.",
      "Crie uma função `gerar_arte(foto, rampa, colorida)` que devolve a imagem. Assim as 6 versões são só 6 chamadas.",
    ],
    checklist: [
      "As 6 versões aparecem na mesma imagem",
      "Cada versão tem o nome da rampa",
      "O código usa uma função para gerar cada versão",
    ],
    tip: "Rampas mais longas dão mais detalhe, mas as curtas costumam ficar mais 'estilosas'. Escolha a rampa pelo efeito visual, não só pela precisão.",
  },
  {
    id: "d7",
    requires: 11,
    title: "Espirógrafo",
    statement: [
      "Recrie o brinquedo espirógrafo: curvas formadas por um círculo girando dentro de outro.",
    ],
    steps: [
      "Use a fórmula do hipotrocoide (veja a Ajuda) com R, r e d.",
      "Desenhe 3 combinações diferentes de R, r e d lado a lado no terminal.",
      "Calcule até onde o ângulo precisa ir para a curva fechar.",
      "Pinte cada curva com um caractere diferente.",
    ],
    help: [
      { code: "x = (R - r) * np.cos(t) + d * np.cos((R - r) / r * t)\ny = (R - r) * np.sin(t) - d * np.sin((R - r) / r * t)" },
      "A curva fecha depois de `r / mdc(R, r)` voltas. Use `math.gcd` para o mdc (máximo divisor comum) quando R e r forem inteiros.",
    ],
    checklist: [
      "As 3 curvas aparecem e se fecham",
      "Cada uma usa um caractere diferente",
      "A quantidade de voltas é calculada, não chutada",
    ],
    tip: "Anime o d crescendo devagar e você terá um efeito hipnótico perfeito para um Reels.",
  },
  {
    id: "d8",
    requires: 12,
    title: "Chuva de caracteres",
    statement: [
      "Crie uma chuva de caracteres animada, com colunas caindo em velocidades diferentes.",
    ],
    steps: [
      "Cada coluna tem uma 'gota' com posição e velocidade próprias (arrays do NumPy).",
      "A ponta da gota é mais clara e o rastro vai escurecendo (use cores ANSI).",
      "Os caracteres do rastro mudam de vez em quando, sorteados.",
      "Quando a gota sai da tela, ela volta ao topo com uma nova velocidade.",
      "Mostre o FPS e saia de forma limpa com Ctrl+C.",
    ],
    help: [
      "Guarde um 'brilho' por posição da tela. A cada quadro, multiplique tudo por 0.9 (o rastro apaga devagar) e coloque brilho 1 onde estão as pontas das gotas.",
      "Para colorir por brilho, escolha entre 4 ou 5 tons de cor e agrupe os caracteres de mesmo tom. Colocar um código de cor em todo caractere funciona, mas é mais lento.",
    ],
    checklist: [
      "As colunas caem em velocidades diferentes",
      "O rastro escurece aos poucos",
      "A animação roda sem piscar e com FPS visível",
    ],
    tip: "Use as cores da paleta (azuis com a ponta laranja) em vez do verde clássico. Fica com a sua identidade.",
  },
  {
    id: "d9",
    requires: 13,
    title: "Planeta com anéis",
    statement: [
      "Desenhe um planeta iluminado com um anel inclinado em volta, girando.",
    ],
    steps: [
      "A esfera do planeta e o anel (um disco fino com furo) são duas superfícies separadas.",
      "Junte os pontos das duas num só conjunto antes do z-buffer, para o anel passar na frente e atrás do planeta.",
      "Incline o anel com uma rotação fixa no eixo X.",
      "Use caracteres ou cores diferentes para o planeta e o anel.",
      "Acrescente estrelas piscando no fundo.",
    ],
    help: [
      "Anel: com u de 0 a 2pi e um raio entre 1.4 e 2.2, `x = raio * cos(u)`, `y = 0` e `z = raio * sin(u)`. A normal do anel aponta para cima: (0, 1, 0).",
      "Use `np.concatenate` para juntar os arrays das duas superfícies.",
    ],
    checklist: [
      "O anel passa na frente e atrás do planeta corretamente",
      "Os dois são iluminados de forma coerente",
      "Planeta e anel se distinguem bem",
    ],
    tip: "Juntar várias superfícies num único z-buffer é o que permite cenas complexas, como a caixa de anel dos vídeos.",
  },
  {
    id: "d10",
    requires: 14,
    title: "Caixa de joia com anel",
    statement: [
      "Recrie, do seu jeito, a ideia da caixa com anel dos vídeos: uma caixa aberta com um anel brilhando dentro, girando devagar.",
    ],
    steps: [
      "Modele a caixa com 5 retângulos (faces) e a tampa aberta em ângulo.",
      "Coloque um toro fino (o anel) dentro, com uma pedra em cima (uma esfera pequena).",
      "Ilumine tudo com a mesma luz e use um único z-buffer.",
      "Acrescente brilhos ('glints') que piscam na pedra.",
      "Exporte um GIF vertical com HUD: rotação, quantidade de brilhos e de letras.",
    ],
    help: [
      "Uma face retangular é uma superfície com dois parâmetros de 0 a 1: `P = canto + s * lado1 + t * lado2`. A normal é `np.cross(lado1, lado2)` normalizada.",
    ],
    checklist: [
      "A caixa, a tampa, o anel e a pedra aparecem corretamente",
      "Os brilhos piscam",
      "O GIF vertical tem HUD",
    ],
    tip: "Faça por partes: primeiro a caixa parada, depois a tampa, depois o anel. Rode e confira a cada passo. É assim que os projetos grandes ficam prontos.",
  },
  {
    id: "d11",
    requires: 14,
    title: "Flor 3D",
    statement: [
      "Crie uma flor em 3D, com pétalas curvadas e caule, girando e 'desabrochando'.",
    ],
    steps: [
      "Modele uma pétala como uma superfície curvada (veja a Ajuda) e repita girando em volta do centro.",
      "Faça uma segunda camada de pétalas menores e defasadas.",
      "Acrescente um caule (um cilindro fino) e um miolo.",
      "Anime a abertura: a curvatura das pétalas muda com o tempo.",
      "Exporte em GIF com a flor desabrochando e girando.",
    ],
    help: [
      "Pétala: com s de 0 a 1 (do centro à ponta) e w de -1 a 1 (largura), use `largura = np.sin(np.pi * s)`, `x = s`, `y = w * largura * 0.4` e `z = abertura * s ** 2`. Depois gire a pétala em volta do eixo vertical.",
      "Normais aproximadas: `np.gradient` nas grades de x, y e z e depois `np.cross` das duas direções.",
    ],
    checklist: [
      "As pétalas têm volume e iluminação",
      "Existem duas camadas de pétalas",
      "A flor desabrocha e gira no GIF",
    ],
    tip: "Este desafio junta o que você aprendeu em Python com o visual dos seus projetos de flores em JavaScript. Compare as duas versões: a matemática é a mesma.",
  },
];
