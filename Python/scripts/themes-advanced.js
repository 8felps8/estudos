/*
  Conteúdo do caminho: módulos 8 a 14 (ferramentas e arte visual).
  Mesmo formato do arquivo themes-basic.js.
*/

COURSE_THEMES.push(
  {
    id: 8,
    title: "Módulos, arquivos e erros",
    summary:
      "Usar bibliotecas, instalar pacotes, salvar arquivos e tratar erros sem o programa quebrar.",
    skills: [
      "Importar módulos",
      "Criar ambiente virtual (venv)",
      "Instalar pacotes com pip",
      "Ler e escrever arquivos",
      "Tratar erros com try/except",
    ],
    lesson: [
      "Módulos são arquivos com código pronto. O Python já vem com vários: `math` (contas), `random` (sorteios), `time` (tempo) e `os` (sistema).",
      {
        code: "import math\nimport random\nfrom time import sleep\n\nprint(math.sqrt(16))         # 4.0\nprint(random.randint(1, 6))  # um dado\nsleep(0.5)                   # espera meio segundo",
      },
      "Qualquer arquivo `.py` seu também é um módulo: se você tem `desenho.py`, pode fazer `from desenho import criar_grade` em outro arquivo da mesma pasta.",
      "Pacotes de fora (como NumPy e Pillow) são instalados com `pip`. O certo é instalar dentro de um ambiente virtual (venv), uma pasta só do projeto, para os pacotes de um projeto não atrapalharem outro:",
      {
        code: "python -m venv .venv\n.venv\\Scripts\\Activate.ps1      # no PowerShell do Windows\npip install numpy pillow\npip freeze > requirements.txt",
      },
      "O `requirements.txt` lista os pacotes do projeto. Em outro computador, `pip install -r requirements.txt` instala tudo de uma vez. A pasta `.venv` não vai para o Git: coloque no `.gitignore`.",
      "Arquivos: use `with open(...)`, que fecha o arquivo sozinho. Sempre informe `encoding='utf-8'` para os acentos funcionarem.",
      {
        code: "with open('arte.txt', 'w', encoding='utf-8') as arquivo:\n    arquivo.write('olá\\n')\n\nwith open('arte.txt', encoding='utf-8') as arquivo:\n    print(arquivo.read())",
      },
      "Erros esperados podem ser tratados com `try` e `except`, sem derrubar o programa:",
      {
        code: "try:\n    tamanho = int(input('Tamanho: '))\nexcept ValueError:\n    print('Digite um número inteiro.')",
      },
      "Por fim, o padrão `if __name__ == '__main__': main()` faz o código principal rodar só quando você executa o arquivo, e não quando ele é importado por outro.",
    ],
    exercises: [
      {
        id: "8.1",
        type: "choice",
        title: "Para que serve o venv?",
        statement: ["Por que criar um ambiente virtual (venv) para cada projeto?"],
        help: ["Pense em dois projetos que precisam de versões diferentes do mesmo pacote."],
        options: [
          {
            text: "Para deixar o Python mais rápido",
            feedback: "O venv não muda a velocidade do Python.",
          },
          {
            text: "Para cada projeto ter os seus pacotes e versões, sem conflito com os outros",
            feedback: "Isso. E o `requirements.txt` permite recriar o mesmo ambiente em qualquer computador.",
          },
          {
            text: "Porque sem venv o pip não funciona",
            feedback: "O pip funciona sem venv, mas instala tudo no Python geral, misturando projetos.",
          },
          {
            text: "Para esconder o código de outras pessoas",
            feedback: "O venv não tem relação com privacidade do código.",
          },
        ],
        answer: 1,
        tip: "Se o PowerShell recusar o `Activate.ps1`, rode uma vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`. No VS Code, escolha o Python da `.venv` em 'Python: Select Interpreter'.",
      },
      {
        id: "8.2",
        type: "fill",
        title: "Arredondando para baixo",
        statement: ["O que este código mostra?", { code: "import math\nprint(math.floor(3.7))" }],
        help: ["`floor` significa 'chão': arredonda para baixo."],
        placeholder: "Saída",
        accepted: ["3"],
        wrongFeedback: "Não. `floor` sempre arredonda para baixo.",
        rightFeedback: "Isso, 3. Já `math.ceil(3.7)` ('teto') daria 4 e `round(3.7)` daria 4.",
        tip: "Para transformar uma posição com decimais em coluna da grade, use `int()` ou `math.floor()`. Os dois dão o mesmo resultado para números positivos.",
      },
      {
        id: "8.3",
        type: "choice",
        title: "Tratando a entrada",
        statement: [
          "A pessoa digitou `abc` quando o programa pediu um número com `int(input())`. Qual erro capturar no `except`?",
        ],
        help: ["O texto existe, mas o valor não serve para virar número."],
        options: [
          { text: "`KeyError`", feedback: "`KeyError` é para chaves de dicionário que não existem." },
          { text: "`NameError`", feedback: "`NameError` é para nomes não definidos no código." },
          { text: "`ValueError`", feedback: "Isso. O tipo está certo (texto), mas o valor não pode ser convertido." },
          { text: "`IndexError`", feedback: "`IndexError` é para posições fora de uma lista." },
        ],
        answer: 2,
        tip: "Capture só o erro que você espera (`except ValueError`). Um `except:` sem tipo esconde todos os erros, até os bugs que você precisaria ver.",
      },
      {
        id: "8.4",
        type: "practice",
        title: "Céu estrelado salvo em arquivo",
        statement: [
          "Organize o seu código como módulo, prepare o ambiente para os próximos módulos e salve uma arte em arquivo.",
        ],
        steps: [
          "Na pasta do curso, crie e ative uma `.venv` e instale `numpy` e `pillow`.",
          "Gere o `requirements.txt` com `pip freeze`.",
          "Salve as funções do exercício 7.4 em `desenho.py`.",
          "Em `ceu.py`, importe as funções e crie um céu: cada posição tem 5% de chance de virar estrela (`random.random() < 0.05`), sorteando entre `.`, `*` e `+`.",
          "Peça o tamanho com `input`, tratando `ValueError`.",
          "Salve o céu em `ceu.txt` com `encoding='utf-8'`, leia de volta e mostre.",
        ],
        help: [
          "Use `random.seed(42)` no começo para o céu sair sempre igual enquanto você testa. Tire depois para variar.",
          "Para conferir a instalação: `python -c \"import numpy, PIL; print('ok')\"`.",
        ],
        checklist: [
          "A `.venv` está ativa e o numpy e o pillow estão instalados",
          "O `requirements.txt` existe",
          "O `ceu.py` importa funções do `desenho.py`",
          "Digitar letras no tamanho mostra uma mensagem, sem quebrar",
          "O arquivo `ceu.txt` foi salvo e lido de volta",
        ],
        tip: "`random.seed` é muito usado em arte generativa: com a mesma semente, você recria exatamente a mesma imagem, o que é ótimo para ajustar detalhes sem tudo mudar a cada execução.",
      },
    ],
  },
  {
    id: 9,
    title: "NumPy",
    summary: "Fazer contas com milhares de valores de uma vez: a base de toda arte com letras rápida.",
    skills: [
      "Criar arrays",
      "Fazer operações vetorizadas",
      "Usar linspace e meshgrid",
      "Usar máscaras",
      "Transformar números em caracteres",
    ],
    lesson: [
      "NumPy trabalha com arrays: grades de números onde uma operação vale para todos os valores de uma vez, sem `for`. É dezenas de vezes mais rápido, e é por isso que os vídeos de arte com letras rodam a 30 quadros por segundo.",
      {
        code: "import numpy as np\n\na = np.array([1, 2, 3])\nprint(a * 2)        # [2 4 6]\nprint(np.sin(a))    # seno de cada valor\nprint(a.shape)      # (3,)",
      },
      {
        list: [
          "`np.zeros((altura, largura))`: grade cheia de zeros. O `shape` é sempre (linhas, colunas).",
          "`np.linspace(-1, 1, 80)`: 80 números igualmente espaçados de -1 a 1.",
          "`np.meshgrid(xs, ys)`: cria duas grades, uma com o x e outra com o y de cada posição.",
          "`grade[y, x]`: acessa uma posição. `grade[mascara] = 1` muda só onde a máscara é verdadeira.",
          "`np.clip(a, 0, 1)`: limita os valores entre 0 e 1.",
        ],
      },
      "Com o meshgrid, você calcula uma fórmula para a tela inteira de uma vez. Este código desenha um círculo com degradê:",
      {
        code: "import numpy as np\n\nLARGURA, ALTURA = 80, 40\nrampa = np.array(list(' .:-=+*#%@'))\n\nx, y = np.meshgrid(np.linspace(-1, 1, LARGURA), np.linspace(-1, 1, ALTURA))\ndistancia = np.sqrt(x ** 2 + y ** 2)\nbrilho = np.clip(1 - distancia, 0, 1)\n\nindices = (brilho * (len(rampa) - 1)).astype(int)\nfor linha in rampa[indices]:\n    print(''.join(linha))",
      },
      "Repare em `rampa[indices]`: um array de índices escolhe um caractere para cada posição, tudo de uma vez.",
    ],
    exercises: [
      {
        id: "9.1",
        type: "fill",
        title: "Operação no array todo",
        statement: [
          "O que este código mostra?",
          { code: "import numpy as np\na = np.array([1, 2, 3])\nprint(a * 2)" },
        ],
        help: ["A multiplicação vale para cada valor. O NumPy mostra arrays sem vírgulas."],
        placeholder: "Saída",
        accepted: ["[2 4 6]", "[2, 4, 6]"],
        wrongFeedback: "Ainda não. Cada valor é multiplicado por 2. Com uma lista comum, `[1, 2, 3] * 2` repetiria a lista, mas o array faz a conta.",
        rightFeedback: "Isso: `[2 4 6]`. Repare que, com uma lista comum, o resultado seria `[1, 2, 3, 1, 2, 3]`.",
        tip: "Essa diferença entre lista e array confunde muita gente. Quando for fazer contas com muitos números, converta para array com `np.array`.",
      },
      {
        id: "9.2",
        type: "fill",
        title: "Quantos números?",
        statement: ["Quantos números `np.linspace(0, 1, 5)` gera?"],
        help: ["O terceiro argumento é a quantidade."],
        placeholder: "Número",
        accepted: ["5"],
        wrongFeedback: "Não. O terceiro argumento é a quantidade de números, incluindo o início e o fim.",
        rightFeedback: "Isso, 5: 0, 0.25, 0.5, 0.75 e 1.",
        tip: "`linspace` inclui o último valor e `range` não. Na arte com letras, `linspace` é melhor para coordenadas porque você controla exatamente quantas colunas terá.",
      },
      {
        id: "9.3",
        type: "choice",
        title: "Para que serve o meshgrid?",
        statement: ["O que `x, y = np.meshgrid(xs, ys)` faz?"],
        help: ["Pense numa tabela: cada célula tem uma coluna e uma linha."],
        options: [
          {
            text: "Junta xs e ys numa lista só",
            feedback: "Não. Ele cria duas grades do mesmo tamanho.",
          },
          {
            text: "Cria duas grades com o x e o y de cada posição, para calcular uma fórmula na tela inteira de uma vez",
            feedback: "Exato. Com elas, `x ** 2 + y ** 2` é calculado para todas as posições sem nenhum `for`.",
          },
          {
            text: "Desenha uma grade na tela",
            feedback: "Ele só calcula números, não desenha nada.",
          },
          {
            text: "Ordena os valores de xs e ys",
            feedback: "Não há ordenação envolvida.",
          },
        ],
        answer: 1,
        tip: "Sempre confira o `shape` do resultado: com 80 valores em xs e 40 em ys, as grades têm shape `(40, 80)`, ou seja, 40 linhas e 80 colunas.",
      },
      {
        id: "9.4",
        type: "choice",
        title: "Linhas e colunas",
        statement: ["Um array tem `shape` igual a `(40, 80)`. O que isso significa?"],
        help: ["O primeiro número do shape é sempre o das linhas."],
        options: [
          { text: "40 colunas e 80 linhas", feedback: "Ao contrário: primeiro vêm as linhas." },
          { text: "40 linhas e 80 colunas", feedback: "Isso. E o acesso é `grade[linha, coluna]`, ou seja, `grade[y, x]`." },
          { text: "Valores entre 40 e 80", feedback: "O shape fala do tamanho, não dos valores." },
          { text: "3.200 linhas", feedback: "São 3.200 valores no total, mas em 40 linhas." },
        ],
        answer: 1,
        tip: "Muitos bugs de imagem vêm de trocar x e y. Repita: shape é (altura, largura) e o acesso é [y, x].",
      },
      {
        id: "9.5",
        type: "practice",
        title: "Formas com fórmulas",
        statement: ["Desenhe formas com NumPy, sem nenhum `for` nos cálculos."],
        steps: [
          "Rode o círculo com degradê da explicação.",
          "O círculo sai 'achatado' porque o caractere é mais alto que largo. Corrija multiplicando o y por 2 (ou usando `np.linspace(-1, 1, ALTURA) * 2`, testando o valor que fica redondo).",
          "Desenhe um anel: brilho alto só onde a distância está entre 0.5 e 0.8 (use uma máscara).",
          "Desenhe ondas: `brilho = (np.sin(x * 10) + 1) / 2`.",
          "Combine: anel + ondas somados, limitados com `np.clip`.",
        ],
        help: [
          "Máscara do anel: `mascara = (distancia > 0.5) & (distancia < 0.8)`. Com NumPy, use `&` e `|` em vez de `and` e `or`, sempre com parênteses.",
        ],
        checklist: [
          "O círculo ficou redondo",
          "O anel usa uma máscara",
          "As ondas e a combinação funcionam",
          "Não há `for` nos cálculos, só na hora de mostrar",
        ],
        tip: "Brinque com as fórmulas: troque `sin` por `cos`, multiplique, some distâncias de dois centros. A arte generativa nasce muito desse experimentar.",
      },
    ],
  },
  {
    id: 10,
    title: "Imagens com Pillow",
    summary: "Transformar fotos em arte com letras, no terminal e em imagem colorida.",
    skills: [
      "Abrir e redimensionar imagens",
      "Converter para tons de cinza",
      "Ler pixels com NumPy",
      "Desenhar texto em imagens",
      "Gerar arte colorida com letras",
    ],
    lesson: [
      "Pillow (`PIL`) é a biblioteca de imagens do Python. Com ela, uma foto vira um array de brilhos, e cada brilho vira um caractere.",
      {
        code: "from PIL import Image\nimport numpy as np\n\nfoto = Image.open('foto.jpg').convert('L')   # 'L' = tons de cinza\nlargura = 100\naltura = int(largura * foto.height / foto.width * 0.5)\nfoto = foto.resize((largura, altura))\n\nbrilho = np.array(foto) / 255                # valores de 0 a 1\nrampa = np.array(list(' .:-=+*#%@'))\nindices = (brilho * (len(rampa) - 1)).astype(int)\nprint('\\n'.join(''.join(linha) for linha in rampa[indices]))",
      },
      "O `* 0.5` na altura corrige a proporção: um caractere é mais ou menos duas vezes mais alto que largo.",
      "Fundo escuro com letras claras: pixel claro vira caractere 'cheio'. Fundo claro com letras escuras: inverta a rampa com `rampa[::-1]`.",
      "Para gerar uma imagem (como nos vídeos), você desenha cada caractere numa imagem nova com `ImageDraw`, usando a cor do pixel original:",
      {
        code: "from PIL import Image, ImageDraw, ImageFont\n\ntela = Image.new('RGB', (largura * 10, altura * 20), 'black')\ndesenho = ImageDraw.Draw(tela)\nfonte = ImageFont.truetype('consola.ttf', 16)   # Consolas, do Windows\n\ndesenho.text((x * 10, y * 20), '@', fill=(252, 110, 34), font=fonte)\ntela.save('arte.png')",
      },
    ],
    exercises: [
      {
        id: "10.1",
        type: "choice",
        title: "O modo L",
        statement: ["O que `Image.open('foto.jpg').convert('L')` faz?"],
        help: ["L vem de luminância (brilho)."],
        options: [
          { text: "Deixa a imagem maior", feedback: "Para mudar o tamanho, use `resize`." },
          { text: "Converte para tons de cinza: um brilho de 0 a 255 por pixel", feedback: "Isso. Fica um número por pixel, em vez de três (vermelho, verde, azul)." },
          { text: "Deixa a imagem mais leve no disco", feedback: "Pode até deixar, mas o objetivo aqui é ter só o brilho." },
          { text: "Inverte as cores", feedback: "Para inverter, você faria `255 - brilho`." },
        ],
        answer: 1,
        tip: "Para a versão colorida, abra a imagem duas vezes: uma em 'L' para escolher o caractere e outra em 'RGB' para a cor de cada letra.",
      },
      {
        id: "10.2",
        type: "choice",
        title: "Foto esticada",
        statement: [
          "A arte com letras saiu esticada na vertical, como se a pessoa estivesse alongada. Como corrigir?",
        ],
        help: ["Compare a largura e a altura de um caractere no terminal."],
        options: [
          {
            text: "Usar uma fonte maior",
            feedback: "A proporção do caractere continua a mesma.",
          },
          {
            text: "Calcular a altura da grade com um fator de cerca de 0.5, porque o caractere é mais alto que largo",
            feedback: "Exato. Com o fator, cada linha 'vale' por duas, e a proporção volta ao normal.",
          },
          {
            text: "Converter para tons de cinza",
            feedback: "Isso muda as cores, não a proporção.",
          },
          {
            text: "Usar mais caracteres na rampa",
            feedback: "A rampa muda o detalhe do brilho, não a proporção.",
          },
        ],
        answer: 1,
        tip: "O fator exato depende da fonte. Teste valores entre 0.45 e 0.55 até um círculo ficar redondo e guarde esse número numa constante.",
      },
      {
        id: "10.3",
        type: "choice",
        title: "Qual caractere para o claro?",
        statement: [
          "No terminal com fundo preto e letras brancas, um pixel muito claro da foto deve virar qual tipo de caractere?",
        ],
        help: ["As letras são a parte clara da tela."],
        options: [
          {
            text: "Um caractere 'cheio', como `@`, porque ele acende mais pixels brancos",
            feedback: "Isso. No fundo escuro, mais tinta é mais luz. Por isso a rampa vai de ' ' a '@'.",
          },
          {
            text: "Um espaço, porque espaço é claro",
            feedback: "No fundo preto, o espaço é escuro: ele não acende nada.",
          },
          {
            text: "Tanto faz",
            feedback: "Faz diferença: com a rampa errada, a foto aparece em negativo.",
          },
          {
            text: "Sempre a letra da cor do pixel",
            feedback: "A cor é outra questão. Aqui se trata da densidade do caractere.",
          },
        ],
        answer: 0,
        tip: "Se o resultado parecer um negativo de filme, inverta a rampa. É o erro mais comum ao trocar o tema do terminal.",
      },
      {
        id: "10.4",
        type: "practice",
        title: "Foto em letras no terminal",
        statement: ["Transforme uma foto sua em arte com letras e salve em arquivo."],
        steps: [
          "Escolha uma foto com bom contraste (rosto ou objeto com fundo simples).",
          "Abra com Pillow, converta para 'L' e redimensione para 100 colunas, com a proporção corrigida.",
          "Converta para array, escolha os caracteres pela rampa e mostre no terminal.",
          "Teste duas rampas diferentes, como `' .:-=+*#%@'` e `' .oO@'`.",
          "Aumente o contraste antes de converter (veja a Ajuda) e compare.",
          "Salve o melhor resultado em `foto.txt`.",
        ],
        help: [
          "Aumentar o contraste com Pillow:",
          { code: "from PIL import ImageOps\nfoto = ImageOps.autocontrast(foto)" },
        ],
        checklist: [
          "A foto aparece reconhecível no terminal",
          "A proporção está correta",
          "Testei duas rampas e o autocontraste",
          "O resultado foi salvo em arquivo",
        ],
        tip: "Fotos com fundo liso e luz forte de um lado dão os melhores resultados. A luz cria degradês que a rampa transforma em volume.",
      },
      {
        id: "10.5",
        type: "practice",
        title: "Arte colorida em imagem",
        statement: [
          "Gere uma imagem PNG com letras coloridas, como no modo 'glyph' dos vídeos: cada caractere com a cor da foto original.",
        ],
        steps: [
          "Redimensione a foto duas vezes: uma em 'L' (brilho) e outra em 'RGB' (cor), com o mesmo tamanho.",
          "Crie uma tela preta com `Image.new`, com 10 px de largura e 20 px de altura por caractere.",
          "Para cada posição, escolha o caractere pelo brilho e desenhe com a cor do pixel.",
          "Salve como `arte.png` e abra para conferir.",
          "Crie uma segunda versão com todos os caracteres na cor laranja `#fc6e22`.",
        ],
        help: [
          "A cor de cada posição vem do array RGB: `cor = tuple(int(c) for c in cores[y, x])`.",
          "Se `consola.ttf` não for encontrada, use `ImageFont.load_default()`.",
        ],
        checklist: [
          "A imagem foi gerada com as letras na cor da foto",
          "A proporção está certa",
          "A versão em uma cor só também funciona",
        ],
        tip: "Aqui o `for` duplo ainda é aceitável, porque o `draw.text` desenha uma letra por vez. Para ficar rápido em vídeos, desenhe linhas inteiras de uma cor só ou reduza a quantidade de colunas.",
      },
    ],
  },
  {
    id: 11,
    title: "Matemática para desenhar",
    summary: "Seno, cosseno, coordenadas polares e rotação: as fórmulas por trás das flores e formas girando.",
    skills: [
      "Usar radianos, seno e cosseno",
      "Desenhar com coordenadas polares",
      "Criar rosáceas (flores matemáticas)",
      "Rotacionar pontos em 2D",
      "Converter coordenadas para a tela",
    ],
    lesson: [
      "Em programação, os ângulos usam radianos: uma volta inteira é `2 * pi` (cerca de 6.28). Para converter graus: `math.radians(90)`.",
      "Seno e cosseno descrevem círculos: um ponto num círculo de raio `r`, no ângulo `t`, fica em `x = r * cos(t)` e `y = r * sin(t)`. Variando `t` de 0 a `2 * pi`, você percorre o círculo inteiro.",
      "Coordenadas polares descrevem uma forma pelo raio em cada ângulo. Se o raio muda com o ângulo, surgem flores: na rosácea `r = cos(k * t)`, um k ímpar gera k pétalas e um k par gera 2k pétalas.",
      {
        code: "import numpy as np\n\nt = np.linspace(0, 2 * np.pi, 2000)\nr = np.cos(3 * t)          # 3 pétalas\nx, y = r * np.cos(t), r * np.sin(t)",
      },
      "Rotação 2D: para girar um ponto (x, y) em torno do centro por um ângulo `a`:",
      {
        code: "x2 = x * np.cos(a) - y * np.sin(a)\ny2 = x * np.sin(a) + y * np.cos(a)",
      },
      "Da matemática para a tela: o 'mundo' vai de -1 a 1, mas a tela tem colunas de 0 a largura e linhas de 0 a altura. Na tela, a linha cresce para baixo, então o y é invertido:",
      {
        code: "coluna = ((x + 1) / 2 * (LARGURA - 1)).astype(int)\nlinha = ((1 - y) / 2 * (ALTURA - 1)).astype(int)",
      },
    ],
    exercises: [
      {
        id: "11.1",
        type: "fill",
        title: "Cosseno de zero",
        statement: ["O que este código mostra?", { code: "import math\nprint(math.cos(0))" }],
        help: ["No ângulo zero, o ponto do círculo está totalmente à direita: x = 1."],
        placeholder: "Saída",
        accepted: ["1.0", "1"],
        wrongFeedback: "Não. O cosseno de 0 é 1 (o Python mostra 1.0).",
        rightFeedback: "Isso: 1.0. E `math.sin(0)` dá 0.0. Juntos, o ponto (1, 0).",
        tip: "Desenhe um círculo no papel e marque 0, pi/2, pi e 3pi/2. Ver onde caem cos e sin em cada um ajuda muito a 'sentir' as fórmulas.",
      },
      {
        id: "11.2",
        type: "choice",
        title: "Quantas pétalas?",
        statement: ["Quantas pétalas tem a rosácea `r = cos(5 * t)`?"],
        help: ["Com k ímpar, o número de pétalas é k. Com k par, é 2k."],
        options: [
          { text: "10", feedback: "Seriam 10 com k par igual a 5, o que não existe. Com k = 5 (ímpar), são 5." },
          { text: "5", feedback: "Isso: k ímpar gera k pétalas." },
          { text: "2", feedback: "Não. O número de pétalas depende do k." },
          { text: "Infinitas", feedback: "A curva se fecha e repete, com um número fixo de pétalas." },
        ],
        answer: 1,
        tip: "Teste k fracionário, como `cos(2.5 * t)` com t indo até `4 * pi`. Surgem flores com pétalas sobrepostas, muito usadas em arte generativa.",
      },
      {
        id: "11.3",
        type: "choice",
        title: "Por que inverter o y?",
        statement: ["Ao converter para a tela, por que usamos `(1 - y)` para calcular a linha?"],
        help: ["Na matemática, o y cresce para cima. E na tela?"],
        options: [
          {
            text: "Porque na tela a linha 0 fica em cima e cresce para baixo, ao contrário do y da matemática",
            feedback: "Exato. Sem a inversão, o desenho sai de ponta-cabeça.",
          },
          {
            text: "Para corrigir a proporção do caractere",
            feedback: "A proporção é corrigida com o fator de cerca de 0.5, não com a inversão.",
          },
          {
            text: "Porque o y é sempre negativo",
            feedback: "O y vai de -1 a 1, positivo ou negativo.",
          },
          {
            text: "Não tem motivo, é só costume",
            feedback: "Tem motivo: sem isso, o desenho fica invertido.",
          },
        ],
        answer: 0,
        tip: "Escreva a conversão para a tela numa função só (`para_tela(x, y)`) e use em todos os projetos. Assim você nunca mais se preocupa com isso.",
      },
      {
        id: "11.4",
        type: "practice",
        title: "Flores matemáticas",
        statement: ["Desenhe rosáceas no terminal com NumPy."],
        steps: [
          "Gere 3.000 ângulos de 0 a `2 * pi` e calcule `r = np.cos(k * t)`.",
          "Calcule x e y e converta para coluna e linha da tela.",
          "Crie a tela com `np.full((ALTURA, LARGURA), ' ')` e marque os pontos com `tela[linha, coluna] = '*'`.",
          "Mostre as flores com k = 2, 3, 4 e 5 e confira o número de pétalas.",
          "Desenhe o miolo com `@`: os pontos com raio pequeno (`np.abs(r) < 0.15`).",
        ],
        help: [
          "Com arrays de linhas e colunas, uma única linha marca todos os pontos: `tela[linhas, colunas] = '*'`.",
          "Lembre de corrigir a proporção: multiplique a altura usada para o y por cerca de 0.5 ou use uma tela com o dobro de colunas.",
        ],
        checklist: [
          "As 4 flores têm o número certo de pétalas",
          "A flor não está de ponta-cabeça nem achatada",
          "O miolo aparece com outro caractere",
          "Não usei `for` para marcar os pontos",
        ],
        tip: "Some uma segunda curva, `r = 0.5 * np.cos(k * t + 0.5)` com outro caractere, para dar camadas à flor. Assim começa o visual das spider lilies e das rosas.",
      },
      {
        id: "11.5",
        type: "practice",
        title: "Quadrado girando no lugar",
        statement: ["Desenhe um quadrado rotacionado em vários ângulos."],
        steps: [
          "Defina os 4 cantos do quadrado: (-0.6, -0.6), (0.6, -0.6), (0.6, 0.6) e (-0.6, 0.6).",
          "Gere os pontos das bordas com `np.linspace` entre cada par de cantos (50 pontos por lado).",
          "Crie uma função `girar(x, y, angulo)` com as fórmulas da rotação.",
          "Mostre o quadrado em 0°, 30° e 45° (use `np.radians`).",
        ],
        help: [
          "Pontos de uma linha entre A e B: `s = np.linspace(0, 1, 50)`, então `x = ax + (bx - ax) * s` e `y = ay + (by - ay) * s`.",
        ],
        checklist: [
          "O quadrado aparece nos 3 ângulos",
          "A rotação usa uma função reutilizável",
          "Em 45°, ele virou um losango",
        ],
        tip: "Falta pouco para animar: no próximo módulo, você só vai aumentar o ângulo a cada quadro e redesenhar.",
      },
    ],
  },
  {
    id: 12,
    title: "Animação no terminal",
    summary: "Desenhar quadro após quadro, sem piscar, com cores e contador de FPS.",
    skills: [
      "Montar o laço de animação",
      "Usar códigos ANSI",
      "Evitar que a tela pisque",
      "Medir FPS",
      "Usar cores no terminal",
    ],
    lesson: [
      "Animação é uma sequência de quadros. O laço é sempre: calcular o quadro, mostrar, esperar um pouco e repetir.",
      "Códigos ANSI são comandos especiais para o terminal, escritos dentro de textos:",
      {
        list: [
          "`'\\033[2J'`: limpa a tela.",
          "`'\\033[H'`: leva o cursor para o canto de cima.",
          "`'\\033[?25l'` esconde o cursor e `'\\033[?25h'` mostra de novo.",
          "`'\\033[38;2;252;110;34m'` muda a cor do texto (vermelho;verde;azul) e `'\\033[0m'` volta ao normal.",
        ],
      },
      "Para não piscar: em vez de limpar a tela a cada quadro, leve o cursor para o canto (`\\033[H`) e escreva o quadro inteiro por cima, numa única chamada de `print`.",
      {
        code: "import time\nimport numpy as np\n\nLARGURA, ALTURA = 80, 24\nx = np.linspace(0, 4 * np.pi, LARGURA)\nprint('\\033[2J\\033[?25l', end='')\n\ntry:\n    t = 0\n    while True:\n        inicio = time.perf_counter()\n        tela = np.full((ALTURA, LARGURA), ' ')\n        linhas = ((np.sin(x + t) + 1) / 2 * (ALTURA - 1)).astype(int)\n        tela[linhas, np.arange(LARGURA)] = '*'\n        quadro = '\\n'.join(''.join(linha) for linha in tela)\n        print('\\033[H' + quadro, end='', flush=True)\n        t += 0.15\n        time.sleep(max(0, 1 / 30 - (time.perf_counter() - inicio)))\nexcept KeyboardInterrupt:\n    pass\nfinally:\n    print('\\033[?25h')",
      },
      "O `try/finally` garante que o cursor volte quando você apertar Ctrl+C. Os códigos ANSI funcionam no terminal do VS Code e no Windows Terminal.",
      "FPS (quadros por segundo) = 1 dividido pelo tempo de um quadro. Meça com `time.perf_counter()` e mostre na última linha, como nos vídeos.",
    ],
    exercises: [
      {
        id: "12.1",
        type: "choice",
        title: "A tela piscando",
        statement: [
          "A animação pisca muito. O código limpa a tela com `\\033[2J` e depois mostra cada linha com um `print` separado. Qual é a melhor correção?",
        ],
        help: ["Quanto mais tempo a tela fica 'pela metade', mais ela pisca."],
        options: [
          {
            text: "Diminuir o FPS para 5",
            feedback: "Diminui o problema, mas a animação fica travada.",
          },
          {
            text: "Montar o quadro inteiro numa string e mostrar de uma vez, levando o cursor ao topo com `\\033[H` em vez de limpar",
            feedback: "Exato. O terminal troca o quadro todo de uma vez, sem o momento de tela vazia.",
          },
          {
            text: "Usar `time.sleep(1)` entre as linhas",
            feedback: "Isso deixaria cada quadro muito mais lento.",
          },
          {
            text: "Trocar o terminal por um mais rápido",
            feedback: "Pode ajudar um pouco, mas a causa está no código.",
          },
        ],
        answer: 1,
        tip: "Use `flush=True` no `print` do quadro. Assim o texto sai na hora, sem esperar o buffer encher.",
      },
      {
        id: "12.2",
        type: "fill",
        title: "Voltando ao topo",
        statement: [
          "Qual código ANSI leva o cursor para o canto de cima da tela? Escreva como ficaria dentro do texto em Python.",
        ],
        help: ["Começa com `\\033[` e termina com uma letra que lembra 'home'."],
        placeholder: "\\033[...",
        accepted: ["\\033[h", "\\x1b[h", "\\033[1;1h", "\\x1b[1;1h"],
        wrongFeedback: "Ainda não. É `\\033[` seguido da letra H (de home, 'início').",
        rightFeedback: "Isso: `\\033[H`. `\\033` (ou `\\x1b`) é o caractere ESC, que avisa o terminal que vem um comando.",
        tip: "Guarde os códigos ANSI em constantes com nome (`CURSOR_TOPO = '\\033[H'`). O código fica legível e você não precisa decorar.",
      },
      {
        id: "12.3",
        type: "choice",
        title: "O cursor sumiu",
        statement: [
          "Depois de parar a animação com Ctrl+C, o cursor do terminal sumiu. Como evitar?",
        ],
        help: ["O código que mostra o cursor de novo precisa rodar mesmo quando o programa é interrompido."],
        options: [
          {
            text: "Nunca esconder o cursor",
            feedback: "Funciona, mas o cursor piscando atrapalha a animação.",
          },
          {
            text: "Colocar o laço num `try` e mostrar o cursor (`\\033[?25h`) no `finally`",
            feedback: "Exato. O `finally` roda sempre, mesmo com Ctrl+C ou com um erro.",
          },
          {
            text: "Fechar o terminal depois de cada teste",
            feedback: "Resolve, mas dá trabalho sem necessidade.",
          },
          {
            text: "Usar `while False` no laço",
            feedback: "Aí a animação nem começaria.",
          },
        ],
        answer: 1,
        tip: "Se o cursor sumir mesmo assim, digite `reset` (Git Bash) ou feche e abra o terminal. Não é nada grave.",
      },
      {
        id: "12.4",
        type: "practice",
        title: "Onda animada com FPS",
        statement: ["Anime uma onda no terminal e mostre o FPS, como nos vídeos."],
        steps: [
          "Rode o exemplo da explicação e entenda cada linha.",
          "Acrescente uma segunda onda com `cos` e outro caractere.",
          "Calcule o FPS e mostre na última linha: `fps 29.8`.",
          "Pinte a onda de laranja `(252, 110, 34)` com um código ANSI de cor.",
          "Saia com Ctrl+C e confira que o cursor voltou.",
        ],
        help: [
          "Cor no quadro inteiro: `print('\\033[H\\033[38;2;252;110;34m' + quadro + '\\033[0m', end='', flush=True)`.",
          "Para colorir cada caractere com uma cor diferente, você teria que colocar um código antes de cada um. Funciona, mas é bem mais lento.",
        ],
        checklist: [
          "As duas ondas animam sem piscar",
          "O FPS aparece e fica perto de 30",
          "A cor laranja funciona",
          "O cursor volta ao parar",
        ],
        tip: "Separe o código em funções: `calcular_quadro(t)`, `quadro_para_texto(tela)` e `mostrar(texto)`. Vai facilitar muito quando o cálculo ficar 3D.",
      },
      {
        id: "12.5",
        type: "practice",
        title: "Flor girando com brilhos",
        statement: ["Junte a flor do Módulo 11 com a animação: uma flor girando, com estrelas piscando em volta."],
        steps: [
          "Use a rosácea do exercício 11.4 e a função `girar` do 11.5.",
          "A cada quadro, aumente o ângulo e redesenhe a flor.",
          "Espalhe 40 estrelas em posições fixas e sorteie a cada quadro quais aparecem (piscando).",
          "Faça a flor 'respirar': multiplique o raio por `1 + 0.1 * np.sin(t)`.",
          "Mostre o ângulo atual no rodapé: `rotation 37.50°`.",
        ],
        help: [
          "Posições fixas das estrelas: crie uma vez, antes do laço, com `np.random.randint`. Dentro do laço, use `np.random.random(40) < 0.5` para decidir quais aparecem.",
        ],
        checklist: [
          "A flor gira sem piscar",
          "As estrelas piscam em posições fixas",
          "O tamanho da flor pulsa",
          "O ângulo aparece no rodapé",
        ],
        tip: "Você acabou de fazer, em pequeno, o mesmo tipo de vídeo dos reels. O que falta agora é a terceira dimensão.",
      },
    ],
  },
  {
    id: 13,
    title: "3D em ASCII",
    summary: "Girar objetos 3D, projetar na tela com perspectiva e iluminar com normais.",
    skills: [
      "Rotacionar pontos em 3D",
      "Projetar com perspectiva",
      "Usar z-buffer",
      "Calcular iluminação com normais",
      "Criar superfícies paramétricas",
    ],
    lesson: [
      "Em 3D, cada ponto tem x, y e z. O z é a profundidade: quanto maior, mais longe da câmera.",
      "Rotação em 3D é a rotação 2D aplicada em dois eixos de cada vez. Em torno do eixo X (ângulo a), o x não muda. Em torno do eixo Y (ângulo b), o y não muda:",
      {
        code: "def girar(x, y, z, a, b):\n    # em torno do eixo X\n    y, z = y * np.cos(a) - z * np.sin(a), y * np.sin(a) + z * np.cos(a)\n    # em torno do eixo Y\n    x, z = x * np.cos(b) + z * np.sin(b), -x * np.sin(b) + z * np.cos(b)\n    return x, y, z",
      },
      "Projeção com perspectiva: coisas longe parecem menores. Dividir pela distância faz isso: `coluna = centro_x + escala * x / (z + distancia)`.",
      "Z-buffer: vários pontos podem cair na mesma posição da tela. Só o mais próximo da câmera deve aparecer. Um jeito simples com NumPy é desenhar do mais longe para o mais perto (`np.argsort`), assim o mais perto fica por cima.",
      "Iluminação: a normal é a direção para onde a superfície 'aponta'. Quanto mais ela aponta para a luz, mais clara a superfície fica. O brilho é o produto escalar: `brilho = nx * lx + ny * ly + nz * lz`, limitado a 0 com `np.clip` (valores negativos estão de costas para a luz).",
      "Superfícies paramétricas: descreva o objeto com dois ângulos (u, v) e gere todos os pontos com `np.meshgrid`. Esfera: `x = cos(u) * cos(v)`, `y = sin(v)`, `z = sin(u) * cos(v)`. Numa esfera de raio 1, a normal é o próprio ponto.",
    ],
    exercises: [
      {
        id: "13.1",
        type: "choice",
        title: "Para que serve o z-buffer?",
        statement: ["Por que o z-buffer é necessário ao desenhar um objeto 3D em caracteres?"],
        help: ["Pense na frente e no verso de uma esfera, que caem na mesma posição da tela."],
        options: [
          {
            text: "Para deixar o desenho mais rápido",
            feedback: "Ele até custa um pouco de tempo. O objetivo é outro.",
          },
          {
            text: "Para que, quando vários pontos caem na mesma posição, apareça o mais próximo da câmera",
            feedback: "Exato. Sem ele, o verso do objeto pode aparecer 'por cima' da frente.",
          },
          {
            text: "Para corrigir a proporção do caractere",
            feedback: "Isso é feito com o fator de cerca de 0.5.",
          },
          {
            text: "Para escolher a cor de cada ponto",
            feedback: "A cor e o brilho vêm da iluminação, não do z-buffer.",
          },
        ],
        answer: 1,
        tip: "Se o objeto parecer 'transparente' ou estranho quando gira, o primeiro suspeito é o z-buffer.",
      },
      {
        id: "13.2",
        type: "choice",
        title: "Perspectiva",
        statement: ["Na projeção `coluna = centro + escala * x / (z + distancia)`, por que dividir por `z + distancia`?"],
        help: ["O que acontece com o resultado quando o z aumenta?"],
        options: [
          {
            text: "Para os pontos mais distantes ficarem mais perto do centro, parecendo menores",
            feedback: "Exato. É a perspectiva: quanto mais longe, menor.",
          },
          {
            text: "Para evitar números negativos",
            feedback: "Não é esse o motivo.",
          },
          {
            text: "Para o objeto girar",
            feedback: "Quem gira é a função de rotação, antes da projeção.",
          },
          {
            text: "Para converter radianos em graus",
            feedback: "Não há conversão de ângulo na projeção.",
          },
        ],
        answer: 0,
        tip: "A `distancia` precisa ser maior que o tamanho do objeto, senão algum `z + distancia` chega perto de zero e o desenho 'explode'.",
      },
      {
        id: "13.3",
        type: "choice",
        title: "Brilho negativo",
        statement: ["O produto escalar entre a normal e a luz deu -0.6. O que isso significa?"],
        help: ["Um valor positivo significa que a superfície está virada para a luz."],
        options: [
          {
            text: "A superfície está de costas para a luz e deve ficar escura (brilho 0)",
            feedback: "Exato. Por isso usamos `np.clip(brilho, 0, 1)`.",
          },
          {
            text: "A superfície está muito iluminada",
            feedback: "É o contrário: negativo significa de costas.",
          },
          {
            text: "Houve um erro de cálculo",
            feedback: "É um resultado normal para a parte de trás do objeto.",
          },
          {
            text: "O ponto está fora da tela",
            feedback: "A posição na tela é outra conta.",
          },
        ],
        answer: 0,
        tip: "Para um visual mais suave, some uma luz ambiente: `brilho = 0.15 + 0.85 * np.clip(produto, 0, 1)`. Assim nenhuma parte fica totalmente apagada.",
      },
      {
        id: "13.4",
        type: "practice",
        title: "Cubo girando",
        statement: ["Anime um cubo 3D feito de pontos, girando em dois eixos."],
        steps: [
          "Defina os 8 cantos do cubo, com coordenadas -1 e 1.",
          "Gere as 12 arestas com `np.linspace` entre os cantos ligados (os que diferem em uma coordenada só).",
          "Use a função `girar` em 3D e aumente os ângulos a cada quadro.",
          "Projete com perspectiva (distância 4) e desenhe com `#`.",
          "Faça os pontos mais próximos usarem `#` e os mais distantes usarem `.` (use o z).",
        ],
        help: [
          "Dois cantos são ligados por uma aresta quando diferem em exatamente uma coordenada: `sum(a != b for a, b in zip(c1, c2)) == 1`.",
        ],
        checklist: [
          "O cubo gira de forma suave",
          "A perspectiva é visível (o lado mais próximo parece maior)",
          "A profundidade muda o caractere",
        ],
        tip: "Ainda não tem z-buffer nem luz, e tudo bem: é um 'wireframe'. No próximo exercício, as superfícies vão ser preenchidas.",
      },
      {
        id: "13.5",
        type: "practice",
        title: "Esfera iluminada",
        statement: ["Desenhe uma esfera sólida iluminada, com a luz girando em volta dela."],
        steps: [
          "Gere a superfície com `np.meshgrid` de u (0 a 2pi, 120 valores) e v (-pi/2 a pi/2, 60 valores).",
          "Calcule as normais (na esfera de raio 1, a normal é o próprio ponto).",
          "Defina a luz como um vetor normalizado e calcule o brilho com o produto escalar.",
          "Projete, ordene do mais longe para o mais perto e escolha o caractere pela rampa.",
          "Gire a direção da luz a cada quadro.",
        ],
        help: [
          "Normalizar um vetor (deixar com tamanho 1): `luz = np.array([1, 1, -1]); luz = luz / np.linalg.norm(luz)`.",
          "Desenhar do mais longe para o mais perto: `ordem = np.argsort(-z)` e depois use `ordem` para indexar linhas, colunas e caracteres.",
        ],
        checklist: [
          "A esfera parece sólida e redonda",
          "O lado iluminado muda conforme a luz gira",
          "A parte de trás não aparece por cima da frente",
        ],
        tip: "Troque a esfera por outra superfície mudando só as fórmulas de x, y e z. O resto do código (luz, projeção, z-buffer) é sempre igual: esse é o 'motor' dos vídeos.",
      },
    ],
  },
  {
    id: 14,
    title: "Projeto final: donut 3D e vídeo",
    summary: "Juntar tudo num donut 3D girando e exportar a animação como GIF.",
    skills: [
      "Montar um renderizador 3D em ASCII",
      "Otimizar com NumPy",
      "Exportar animações em GIF",
      "Criar HUD e efeitos",
      "Criar objetos próprios",
    ],
    lesson: [
      "O donut 3D girando é o 'hello world' da arte com letras em 3D. Ele junta tudo: superfície paramétrica (um toro), rotação, projeção, iluminação, z-buffer e animação.",
      "O toro é um círculo de raio R1 girando em volta de um eixo, a uma distância R2. Com dois ângulos, u (volta grande) e v (volta do tubo):",
      {
        code: "x = (R2 + R1 * np.cos(v)) * np.cos(u)\ny = R1 * np.sin(v)\nz = (R2 + R1 * np.cos(v)) * np.sin(u)\n\n# normais: a direção do centro do tubo até o ponto\nnx = np.cos(v) * np.cos(u)\nny = np.sin(v)\nnz = np.cos(v) * np.sin(u)",
      },
      "As normais giram junto com o objeto: use a mesma função `girar` nos pontos e nas normais.",
      "Para gerar um vídeo, em vez de mostrar no terminal, desenhe cada quadro numa imagem com Pillow (como no Módulo 10) e junte tudo num GIF:",
      {
        code: "quadros[0].save('donut.gif', save_all=True, append_images=quadros[1:],\n               duration=40, loop=0)   # 40 ms por quadro = 25 FPS",
      },
      "Para MP4, a ferramenta mais usada é o `ffmpeg`, que transforma uma sequência de imagens PNG em vídeo.",
      "HUD são os textos por cima da imagem, como `rotation 10.14°` e `letters 2,473` nos vídeos. São só textos desenhados com `draw.text` em cada quadro.",
    ],
    exercises: [
      {
        id: "14.1",
        type: "practice",
        title: "Donut no terminal",
        statement: ["Construa o donut 3D girando no terminal."],
        steps: [
          "Comece pelo esqueleto da Ajuda e entenda cada bloco antes de rodar.",
          "Rode e ajuste a proporção até o donut ficar redondo.",
          "Mude a direção da luz e veja o efeito.",
          "Troque a rampa por uma sua.",
          "Acrescente o FPS e o ângulo no rodapé.",
        ],
        help: [
          "Esqueleto completo do donut, só com NumPy:",
          {
            code: "import time\nimport numpy as np\n\nLARGURA, ALTURA = 80, 40\nRAMPA = np.array(list('.,-~:;=!*#$@'))\nR1, R2, DIST = 1, 2, 5\nESCALA = LARGURA * DIST * 3 / (8 * (R1 + R2))\n\nu, v = np.meshgrid(np.linspace(0, 2 * np.pi, 90), np.linspace(0, 2 * np.pi, 40))\nu, v = u.ravel(), v.ravel()\nx = (R2 + R1 * np.cos(v)) * np.cos(u)\ny = R1 * np.sin(v)\nz = (R2 + R1 * np.cos(v)) * np.sin(u)\nnx, ny, nz = np.cos(v) * np.cos(u), np.sin(v), np.cos(v) * np.sin(u)\n\n\ndef girar(x, y, z, a, b):\n    y, z = y * np.cos(a) - z * np.sin(a), y * np.sin(a) + z * np.cos(a)\n    x, z = x * np.cos(b) + z * np.sin(b), -x * np.sin(b) + z * np.cos(b)\n    return x, y, z\n\n\na = b = 0.0\nprint('\\033[2J\\033[?25l', end='')\ntry:\n    while True:\n        px, py, pz = girar(x, y, z, a, b)\n        qx, qy, qz = girar(nx, ny, nz, a, b)\n        luz = np.clip(0.7 * qy - 0.7 * qz, 0, 1)   # luz de cima e da frente\n        col = (LARGURA / 2 + ESCALA * px / (pz + DIST)).astype(int)\n        lin = (ALTURA / 2 - ESCALA * 0.5 * py / (pz + DIST)).astype(int)\n        ok = (col >= 0) & (col < LARGURA) & (lin >= 0) & (lin < ALTURA)\n        ordem = np.argsort(-pz[ok])                # do mais longe para o mais perto\n        tela = np.full(ALTURA * LARGURA, ' ')\n        indices = (lin[ok] * LARGURA + col[ok])[ordem]\n        tela[indices] = RAMPA[(luz[ok][ordem] * (len(RAMPA) - 1)).astype(int)]\n        texto = '\\n'.join(''.join(l) for l in tela.reshape(ALTURA, LARGURA))\n        print('\\033[H' + texto, end='', flush=True)\n        a += 0.04\n        b += 0.02\n        time.sleep(1 / 30)\nexcept KeyboardInterrupt:\n    pass\nfinally:\n    print('\\033[?25h')",
          },
          "O truque do z-buffer está em `ordem`: os pontos são escritos do mais longe para o mais perto, então o mais perto sobrescreve os outros na mesma posição.",
        ],
        checklist: [
          "O donut gira de forma suave e parece sólido",
          "Entendi o que faz cada bloco do código",
          "Mudei a luz e a rampa e vi a diferença",
          "O FPS e o ângulo aparecem no rodapé",
        ],
        tip: "Se o donut aparecer cortado, diminua a `ESCALA`. Se parecer 'furado', aumente a quantidade de pontos no meshgrid (mais valores de u e v).",
      },
      {
        id: "14.2",
        type: "choice",
        title: "Por que vetorizar?",
        statement: [
          "Uma versão do donut usa dois `for` para calcular os 3.600 pontos um por um e roda a 4 FPS. A versão com NumPy roda a 30 FPS. Por quê?",
        ],
        help: ["Onde as contas acontecem em cada versão?"],
        options: [
          {
            text: "O NumPy usa a placa de vídeo",
            feedback: "O NumPy roda no processador. A diferença é outra.",
          },
          {
            text: "No NumPy, as contas com todos os pontos acontecem de uma vez, em código otimizado, em vez de uma volta do Python por ponto",
            feedback: "Exato. Cada volta de `for` em Python tem um custo. O NumPy faz o laço por dentro, muito mais rápido.",
          },
          {
            text: "A versão com for tem um erro",
            feedback: "Ela pode estar certa e mesmo assim ser lenta.",
          },
          {
            text: "O terminal desenha mais rápido com NumPy",
            feedback: "O terminal recebe o mesmo texto nas duas versões.",
          },
        ],
        answer: 1,
        tip: "Quando algo ficar lento, procure `for` passando por pontos ou pixels e pergunte: dá para fazer isso com arrays?",
      },
      {
        id: "14.3",
        type: "practice",
        title: "Donut em GIF",
        statement: ["Exporte o donut como um GIF animado, pronto para postar."],
        steps: [
          "Separe o cálculo do quadro numa função `calcular_quadro(a, b)` que devolve a grade de caracteres.",
          "Crie `quadro_para_imagem(grade)`, que desenha a grade numa imagem com fundo `#0b1a26` e letras em `#5694c6`, como no Módulo 10.",
          "Gere 120 quadros (uma volta completa) numa lista.",
          "Desenhe o HUD em cada quadro: `rotation 10.14°` e a quantidade de caracteres visíveis.",
          "Salve com `save_all=True` e abra o GIF no navegador.",
        ],
        help: [
          "Para a animação 'fechar a volta' sem pulo, faça o ângulo ir de 0 a `2 * pi` em 120 passos: `a = 2 * np.pi * i / 120`.",
          "Desenhar uma linha inteira por vez (`draw.text((0, y * 20), ''.join(linha), ...)`) é muito mais rápido que letra por letra.",
        ],
        checklist: [
          "O GIF tem 120 quadros e a volta não dá pulo",
          "As cores e o HUD aparecem",
          "O código está separado em funções",
        ],
        tip: "Para Reels, use formato vertical (1080 x 1920) e deixe espaço embaixo para o código, como nos vídeos que você viu. E grave o editor de código rodando ao lado.",
      },
      {
        id: "14.4",
        type: "practice",
        title: "Seu próprio objeto",
        statement: [
          "Agora sem roteiro: crie a sua própria animação 3D em ASCII.",
        ],
        steps: [
          "Escolha um objeto: anel, esfera com faixas, flor 3D com pétalas ou outro.",
          "Escreva as fórmulas paramétricas e as normais (ou aproxime as normais pela diferença entre pontos vizinhos).",
          "Reaproveite o 'motor' do donut: rotação, luz, projeção e z-buffer.",
          "Acrescente efeitos: brilhos piscando, estrelas no fundo ou cor mudando com a profundidade.",
          "Exporte em GIF com HUD.",
        ],
        help: [
          "Flor 3D simples: para cada pétala, use uma superfície fina com `r = np.cos(k * u)` no plano e um `z` que sobe nas bordas, como uma tigela.",
          "Normal aproximada: gere a superfície numa grade e use `np.gradient` nos pontos para achar duas direções na superfície. O produto vetorial (`np.cross`) delas é a normal.",
        ],
        checklist: [
          "O objeto é diferente do donut",
          "A iluminação faz sentido (a luz vem de um lado consistente)",
          "Há pelo menos um efeito extra",
          "O GIF foi exportado com HUD",
        ],
        tip: "Parabéns por chegar até aqui! Agora use os Desafios para treinar sem roteiro e o Refrescar memória para revisar. Poste os seus GIFs: mostrar o processo (código + resultado) é o que faz esses vídeos fazerem sucesso.",
      },
    ],
  },
);
