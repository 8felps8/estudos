/*
  Conteúdo do caminho: módulos 1 a 7 (a base do Python).
  Cada módulo tem: explicação (lesson), skills e exercícios.
  Tipos de exercício:
  - choice: múltipla escolha, corrigida na hora
  - fill: completar com texto, corrigido na hora
  - practice: tarefa no seu computador com checklist de autoavaliação
  Nos textos, `assim` vira código e { code: "..." } vira um bloco de código.
*/

const COURSE_THEMES = [
  {
    id: 1,
    title: "Primeiros passos",
    summary:
      "Instalar o Python, rodar o primeiro programa e aprender a ler as mensagens de erro.",
    skills: [
      "Instalar Python e VS Code",
      "Rodar um script",
      "Mostrar textos com print",
      "Escrever comentários",
      "Ler mensagens de erro",
    ],
    lesson: [
      "Python é uma linguagem fácil de ler, usada em automação, dados, inteligência artificial e também em arte generativa, como os vídeos de formas girando feitas de letras.",
      "Para começar, você precisa de duas coisas:",
      {
        list: [
          "Python: baixe em python.org. No Windows, marque a opção `Add python.exe to PATH` na primeira tela do instalador.",
          "VS Code com a extensão `Python` (da Microsoft).",
        ],
      },
      "Para conferir se deu certo, abra o terminal e digite `python --version`. Deve aparecer algo como `Python 3.13.1`.",
      "Um programa Python é um arquivo de texto terminado em `.py`. O Python lê de cima para baixo, uma linha de cada vez. Para rodar, use `python nome_do_arquivo.py` no terminal ou o botão ▶ do VS Code.",
      {
        code: "# Isto é um comentário: o Python ignora esta linha\nprint('Olá, mundo!')\nprint('  /\\\\_/\\\\')\nprint(' ( o.o )')\nprint('  > ^ <')",
      },
      "Quando algo dá errado, o Python mostra um Traceback. Leia de baixo para cima: a última linha diz o tipo do erro (como `NameError` ou `SyntaxError`) e uma mensagem. As linhas acima mostram em qual arquivo e linha o erro aconteceu.",
    ],
    exercises: [
      {
        id: "1.1",
        type: "choice",
        title: "Rodando um programa",
        statement: [
          "Você criou o arquivo `ola.py`. Qual comando roda esse programa no terminal?",
        ],
        help: ["O comando começa com o nome da linguagem, seguido do nome do arquivo."],
        options: [
          {
            text: "`run ola.py`",
            feedback: "O comando `run` não existe no terminal do Windows.",
          },
          {
            text: "`python ola.py`",
            feedback:
              "Isso. Você chama o Python e diz qual arquivo ele deve executar.",
          },
          {
            text: "`open ola`",
            feedback: "Esse comando não executa programas Python.",
          },
          {
            text: "`print ola.py`",
            feedback: "`print` é uma função usada dentro do código, não um comando do terminal.",
          },
        ],
        answer: 1,
        tip: "Abra o terminal já na pasta do projeto (no VS Code: Terminal → New Terminal). Assim você não precisa digitar o caminho completo do arquivo.",
      },
      {
        id: "1.2",
        type: "fill",
        title: "O que aparece na tela?",
        statement: [
          "O que este código mostra na tela? Escreva sem as aspas.",
          { code: "print('Oi' + ' ' + 'Python')" },
        ],
        help: ["O `+` junta textos. O espaço entre os dois textos também é um texto."],
        placeholder: "Saída",
        accepted: ["oi python"],
        wrongFeedback: "Ainda não. O `+` cola os três textos, um depois do outro.",
        rightFeedback: "Isso: `Oi Python`. Juntar textos com `+` se chama concatenar.",
        tip: "Antes de rodar um código, tente prever o que ele vai mostrar. Esse hábito treina o seu raciocínio mais rápido do que só rodar e olhar.",
      },
      {
        id: "1.3",
        type: "choice",
        title: "Lendo um erro",
        statement: [
          "Ao rodar o programa, apareceu esta mensagem na última linha:",
          { code: "NameError: name 'pritn' is not defined" },
          "Qual é a causa?",
        ],
        help: ["Leia o nome que aparece entre aspas na mensagem."],
        options: [
          {
            text: "O Python não está instalado",
            feedback: "Se o Python não estivesse instalado, nem chegaria a mostrar um erro do Python.",
          },
          {
            text: "Faltou salvar o arquivo",
            feedback: "Se o arquivo não estivesse salvo, você veria a versão antiga, não esse erro.",
          },
          {
            text: "Foi digitado `pritn` em vez de `print`",
            feedback:
              "Exato. O Python não conhece nada chamado `pritn`, então diz que esse nome não está definido.",
          },
          {
            text: "O texto dentro do print está muito longo",
            feedback: "O tamanho do texto não causa esse erro.",
          },
        ],
        answer: 2,
        tip: "Na maioria das vezes, `NameError` é um erro de digitação ou uma variável usada antes de ser criada. Compare letra por letra.",
      },
      {
        id: "1.4",
        type: "practice",
        title: "Instalar e rodar",
        statement: ["Prepare o seu computador e rode o seu primeiro programa."],
        steps: [
          "Instale o Python pelo site python.org, marcando `Add python.exe to PATH`.",
          "Instale a extensão `Python` no VS Code.",
          "Crie uma pasta `python-estudos` e, dentro dela, o arquivo `ola.py`.",
          "Escreva um programa que mostra o seu nome e um desenho de 3 linhas feito com caracteres (pode ser o gato da explicação).",
          "Rode no terminal com `python ola.py`.",
          "Apague uma aspa de propósito, rode de novo e leia o erro. Depois corrija.",
        ],
        help: [
          "Se `python --version` não funcionar, feche e abra o terminal de novo. Se ainda assim não funcionar, reinstale marcando a opção do PATH.",
          "A barra invertida `\\` é especial dentro de textos. Para mostrar uma, escreva duas: `'\\\\'`.",
        ],
        checklist: [
          "`python --version` mostra a versão",
          "O programa mostrou meu nome e o desenho",
          "Provoquei um erro, li a mensagem e corrigi",
        ],
        tip: "Crie uma pasta por módulo dentro de `python-estudos` (modulo-01, modulo-02...). No fim do curso, você terá uma coleção de exemplos para consultar.",
      },
    ],
  },
  {
    id: 2,
    title: "Variáveis e tipos",
    summary: "Guardar valores, fazer contas, montar textos e conversar com quem usa o programa.",
    skills: [
      "Criar variáveis",
      "Diferenciar int, float, str e bool",
      "Fazer contas",
      "Montar textos com f-string",
      "Ler dados com input",
    ],
    lesson: [
      "Uma variável é um nome que guarda um valor: `nome = 'Ana'`. Use letras minúsculas e `_` entre as palavras (`total_de_letras`).",
      "Os tipos básicos são:",
      {
        list: [
          "`int`: número inteiro, como `42`.",
          "`float`: número com casas decimais, como `3.14` (use ponto, não vírgula).",
          "`str`: texto, entre aspas, como `'olá'`.",
          "`bool`: verdadeiro ou falso, `True` ou `False`.",
        ],
      },
      "Contas: `+`, `-`, `*`, `/` (divisão com decimais), `//` (divisão inteira), `%` (resto) e `**` (potência). A função `type(valor)` diz o tipo de qualquer valor.",
      "Textos também têm operações: `'ab' + 'cd'` junta e `'-' * 10` repete. `len('texto')` dá o tamanho.",
      "A f-string é o jeito mais prático de montar textos com variáveis:",
      { code: "nome = 'Ana'\nletras = len(nome)\nprint(f'{nome} tem {letras} letras')" },
      "`input('Pergunta: ')` lê o que a pessoa digita. Atenção: o resultado é sempre texto. Para fazer contas, converta com `int()` ou `float()`.",
    ],
    exercises: [
      {
        id: "2.1",
        type: "fill",
        title: "Divisão inteira",
        statement: ["O que este código mostra?", { code: "print(7 // 2)" }],
        help: ["`//` divide e joga fora a parte decimal."],
        placeholder: "Saída",
        accepted: ["3"],
        wrongFeedback: "Não. 7 dividido por 2 dá 3.5, e o `//` descarta o .5.",
        rightFeedback: "Isso, 3. Já `7 / 2` daria 3.5 e `7 % 2` daria 1 (o resto).",
        tip: "`//` e `%` vão aparecer muito quando você transformar posições em linhas e colunas de uma grade de caracteres.",
      },
      {
        id: "2.2",
        type: "choice",
        title: "O erro do input",
        statement: [
          "Este código dá erro. Por quê?",
          { code: "idade = input('Sua idade: ')\nprint(idade + 1)" },
        ],
        help: ["Lembre qual é o tipo do valor que o `input` devolve."],
        options: [
          {
            text: "`input` devolve texto, e não dá para somar texto com número. Use `int(input(...))`.",
            feedback: "Exato. O erro será `TypeError`. Converter com `int()` resolve.",
          },
          {
            text: "Falta um `print` antes do `input`",
            feedback: "O `input` já mostra a pergunta sozinho.",
          },
          {
            text: "O nome `idade` é proibido",
            feedback: "`idade` é um nome de variável normal.",
          },
          {
            text: "Não se pode somar 1 em nenhuma variável",
            feedback: "Pode sim, desde que a variável seja um número.",
          },
        ],
        answer: 0,
        tip: "Sempre que receber um dado de fora (input, arquivo, internet), confira o tipo antes de usar. Muitos erros vêm de um número que, na verdade, é texto.",
      },
      {
        id: "2.3",
        type: "fill",
        title: "Repetindo textos",
        statement: ["O que este código mostra?", { code: "print('=' * 5)" }],
        help: ["Multiplicar um texto por um número repete o texto."],
        placeholder: "Saída",
        accepted: ["====="],
        wrongFeedback: "Não. O texto `=` é repetido 5 vezes.",
        rightFeedback: "Isso: `=====`. É o jeito mais rápido de desenhar linhas e molduras.",
        tip: "`' ' * n` gera n espaços. Você vai usar isso para centralizar desenhos no terminal.",
      },
      {
        id: "2.4",
        type: "choice",
        title: "Montando o texto",
        statement: [
          "Qual linha mostra `Olá, Ana!` usando a variável `nome = 'Ana'`?",
        ],
        help: ["A f-string começa com a letra f antes das aspas."],
        options: [
          {
            text: "`print('Olá, {nome}!')`",
            feedback: "Sem o `f` antes das aspas, as chaves aparecem literalmente na tela.",
          },
          {
            text: "`print(f'Olá, {nome}!')`",
            feedback: "Isso. Com o `f`, o que está entre chaves é trocado pelo valor.",
          },
          {
            text: "`print(f'Olá, nome!')`",
            feedback: "Sem as chaves, aparece a palavra nome, não o valor.",
          },
          {
            text: "`print('Olá, ' nome '!')`",
            feedback: "Isso dá erro de sintaxe: faltam os `+` entre as partes.",
          },
        ],
        answer: 1,
        tip: "Dentro das chaves dá para fazer contas e formatar: `f'{3.14159:.2f}'` mostra `3.14`. Útil para mostrar ângulos e FPS nas animações.",
      },
      {
        id: "2.5",
        type: "practice",
        title: "Cartão de visita",
        statement: [
          "Crie um programa que pergunta dados da pessoa e mostra um cartão com moldura.",
        ],
        steps: [
          "Pergunte o nome e o ano de nascimento com `input`.",
          "Converta o ano para `int` e calcule a idade aproximada.",
          "Monte a frase com f-string: `Ana, 25 anos`.",
          "Desenhe uma moldura em volta da frase usando `'*' * (len(frase) + 4)` em cima e embaixo.",
        ],
        help: [
          "Estrutura do cartão:",
          {
            code: "frase = f'{nome}, {idade} anos'\nborda = '*' * (len(frase) + 4)\nprint(borda)\nprint(f'* {frase} *')\nprint(borda)",
          },
        ],
        checklist: [
          "O programa pergunta nome e ano",
          "A idade é calculada com o ano convertido para int",
          "A moldura tem o tamanho certo para qualquer nome",
        ],
        tip: "Teste com um nome curto e um muito longo. Se a moldura acompanhar os dois, o código está bem feito: ele se adapta aos dados em vez de ter tamanhos fixos.",
      },
    ],
  },
  {
    id: 3,
    title: "Decisões",
    summary: "Fazer o programa escolher o que fazer com if, elif e else.",
    skills: [
      "Usar if, elif e else",
      "Comparar valores",
      "Combinar condições com and, or e not",
      "Entender a indentação",
    ],
    lesson: [
      "Com `if`, o programa só executa um bloco quando a condição é verdadeira. `elif` testa outra condição, e `else` pega todos os outros casos.",
      {
        code: "brilho = 180\n\nif brilho > 200:\n    print('muito claro')\nelif brilho > 100:\n    print('médio')\nelse:\n    print('escuro')",
      },
      "A indentação (4 espaços) é obrigatória em Python: é ela que diz o que está dentro do `if`. O VS Code coloca os espaços sozinho depois dos dois-pontos.",
      "Comparações: `==` (igual), `!=` (diferente), `>`, `<`, `>=` e `<=`. Atenção: `=` guarda um valor e `==` compara.",
      "Combinar condições: `and` (as duas verdadeiras), `or` (pelo menos uma) e `not` (inverte). Ex.: `if 0 <= x < largura and 0 <= y < altura:` confere se um ponto está dentro da tela.",
      "As condições são testadas em ordem, e só o primeiro bloco verdadeiro roda. Por isso, coloque as condições mais específicas primeiro.",
    ],
    exercises: [
      {
        id: "3.1",
        type: "fill",
        title: "Qual caminho?",
        statement: [
          "O que este código mostra?",
          { code: "x = 7\nif x > 5:\n    print('grande')\nelse:\n    print('pequeno')" },
        ],
        help: ["7 é maior que 5?"],
        placeholder: "Saída",
        accepted: ["grande"],
        wrongFeedback: "Não. Teste a condição: 7 > 5 é verdadeiro.",
        rightFeedback: "Isso. Como a condição é verdadeira, o bloco do `if` roda e o `else` é ignorado.",
        tip: "Quando um `if` não faz o que você espera, mostre a condição com `print(x > 5)` para ver se ela dá True ou False.",
      },
      {
        id: "3.2",
        type: "choice",
        title: "Um igual ou dois?",
        statement: [
          "Por que esta linha dá `SyntaxError`?",
          { code: "if nome = 'Ana':" },
        ],
        help: ["Um `=` serve para guardar valores. Para comparar é outro operador."],
        options: [
          {
            text: "Faltam parênteses em volta da condição",
            feedback: "Em Python, os parênteses no `if` são opcionais.",
          },
          {
            text: "Para comparar, o certo é `==`",
            feedback: "Exato: `if nome == 'Ana':`. O `=` sozinho tenta guardar um valor, o que não faz sentido dentro do `if`.",
          },
          {
            text: "Não se pode comparar textos",
            feedback: "Pode sim: textos são comparados letra por letra.",
          },
          {
            text: "Faltam os dois-pontos",
            feedback: "Os dois-pontos estão lá, no fim da linha.",
          },
        ],
        answer: 1,
        tip: "Leia `==` como 'é igual a?' e `=` como 'recebe'. Ajuda a não confundir.",
      },
      {
        id: "3.3",
        type: "choice",
        title: "A ordem importa",
        statement: [
          "Com `nota = 95`, este código mostra `aprovado`, e não `excelente`. Por quê?",
          {
            code: "if nota >= 60:\n    print('aprovado')\nelif nota >= 90:\n    print('excelente')",
          },
        ],
        help: ["Lembre: só o primeiro bloco verdadeiro roda."],
        options: [
          {
            text: "Porque o `elif` nunca funciona com números",
            feedback: "Funciona sim. O problema é a ordem das condições.",
          },
          {
            text: "Porque 95 >= 60 já é verdadeiro, e o Python não testa as condições seguintes",
            feedback: "Exato. Coloque a condição mais específica (`>= 90`) primeiro.",
          },
          {
            text: "Porque faltou um `else`",
            feedback: "O `else` é opcional e não mudaria o resultado.",
          },
          {
            text: "Porque deveria ser `>` em vez de `>=`",
            feedback: "Isso não muda nada para a nota 95.",
          },
        ],
        answer: 1,
        tip: "Ao escrever faixas de valores, comece pela maior ou pela menor e siga em ordem. Fica fácil de conferir que nenhum valor escapa.",
      },
      {
        id: "3.4",
        type: "practice",
        title: "Brilho para caractere",
        statement: [
          "Esta é a ideia central da arte com letras: cada brilho (de 0 a 255) vira um caractere. Crie um programa que faz essa escolha.",
        ],
        steps: [
          "Peça um brilho de 0 a 255 com `input` e converta para `int`.",
          "Se o valor estiver fora de 0 a 255, mostre uma mensagem de erro.",
          "Senão, escolha: até 50 → `' '`, até 100 → `'.'`, até 150 → `'+'`, até 200 → `'#'` e acima disso → `'@'`.",
          "Mostre o caractere repetido 20 vezes, para dar para ver.",
        ],
        help: [
          "Confira primeiro se o valor é válido, com `if brilho < 0 or brilho > 255:`. Depois, use uma sequência de `elif` com as faixas em ordem crescente.",
        ],
        checklist: [
          "Valores fora de 0 a 255 mostram erro",
          "Cada faixa gera o caractere certo",
          "Testei os limites: 0, 50, 51, 200, 201 e 255",
        ],
        tip: "No Módulo 5, você vai trocar esse monte de `elif` por uma única linha que escolhe o caractere numa 'rampa' de texto. Guarde este exercício para comparar.",
      },
    ],
  },
  {
    id: 4,
    title: "Repetição",
    summary: "Repetir tarefas com for e while e desenhar padrões com laços dentro de laços.",
    skills: [
      "Usar for com range",
      "Usar while",
      "Controlar laços com break e continue",
      "Desenhar grades com laços aninhados",
    ],
    lesson: [
      "`for` repete um bloco para cada item de uma sequência. Com `range`, você gera sequências de números:",
      {
        list: [
          "`range(5)`: 0, 1, 2, 3, 4.",
          "`range(2, 6)`: 2, 3, 4, 5.",
          "`range(0, 10, 3)`: 0, 3, 6, 9 (de 3 em 3).",
        ],
      },
      "`while` repete enquanto a condição for verdadeira. Cuidado: se nada mudar dentro do laço, ele nunca termina. Para parar um programa travado, use Ctrl+C no terminal.",
      "`break` sai do laço na hora e `continue` pula para a próxima volta.",
      "O segredo da arte com letras: um laço dentro de outro. O de fora percorre as linhas (y) e o de dentro, as colunas (x). Por padrão, o `print` pula de linha. Com `end=''`, ele continua na mesma.",
      {
        code: "for y in range(4):\n    for x in range(10):\n        if (x + y) % 2 == 0:\n            print('#', end='')\n        else:\n            print('.', end='')\n    print()  # pula para a próxima linha",
      },
    ],
    exercises: [
      {
        id: "4.1",
        type: "fill",
        title: "Contando com range",
        statement: [
          "O que este código mostra? Escreva os números separados por espaço.",
          { code: "for i in range(3):\n    print(i)" },
        ],
        help: ["O `range` começa no 0 e para antes do número indicado."],
        placeholder: "Ex.: 1 2 3",
        accepted: ["0 1 2", "012", "0,1,2"],
        wrongFeedback: "Ainda não. `range(3)` começa no 0 e não inclui o 3.",
        rightFeedback: "Isso: 0, 1 e 2. Três números, começando do zero.",
        tip: "Começar do zero parece estranho no início, mas combina com as posições de listas e grades, que também começam no zero.",
      },
      {
        id: "4.2",
        type: "fill",
        title: "Quantas voltas?",
        statement: [
          "Quantas vezes este laço repete?",
          { code: "for i in range(2, 10, 2):\n    print(i)" },
        ],
        help: ["Escreva os números: comece no 2 e vá somando 2, parando antes do 10."],
        placeholder: "Número",
        accepted: ["4"],
        wrongFeedback: "Não. Os valores são 2, 4, 6 e 8. O 10 não entra.",
        rightFeedback: "Isso, 4 vezes: 2, 4, 6 e 8.",
        tip: "Na dúvida, transforme em lista e mostre: `print(list(range(2, 10, 2)))`.",
      },
      {
        id: "4.3",
        type: "choice",
        title: "O laço que não para",
        statement: [
          "Este programa não para nunca. Por quê?",
          { code: "n = 0\nwhile n < 5:\n    print(n)" },
        ],
        help: ["O que precisaria mudar para a condição ficar falsa um dia?"],
        options: [
          {
            text: "Falta aumentar o `n` dentro do laço, por exemplo com `n += 1`",
            feedback: "Exato. Como `n` continua 0, a condição `n < 5` é sempre verdadeira.",
          },
          {
            text: "O `while` não aceita o operador `<`",
            feedback: "Aceita sim, qualquer comparação funciona.",
          },
          {
            text: "Falta um `else` no `while`",
            feedback: "Não é isso. O laço precisa que algo mude a cada volta.",
          },
          {
            text: "O `print` deveria vir antes do `while`",
            feedback: "Mudar o print de lugar não faz o laço terminar.",
          },
        ],
        answer: 0,
        tip: "Quando você souber quantas vezes vai repetir, prefira `for`. Use `while` quando o fim depender de algo que acontece durante o laço, como a pessoa apertar uma tecla.",
      },
      {
        id: "4.4",
        type: "practice",
        title: "Padrões com laços",
        statement: ["Desenhe padrões no terminal só com laços e caracteres."],
        steps: [
          "Um quadrado de 5 x 5 com `#`.",
          "Um triângulo que cresce: 1 `*` na primeira linha, 2 na segunda... até 6.",
          "Uma pirâmide centralizada de 5 linhas, usando espaços antes dos `*`.",
          "Um tabuleiro de 8 x 8 alternando `#` e `.` com `(x + y) % 2`.",
          "Peça o tamanho com `input` e faça a pirâmide funcionar com qualquer tamanho.",
        ],
        help: [
          "Na linha `i` da pirâmide (começando do 0), com altura `h`, há `h - i - 1` espaços e `2 * i + 1` asteriscos:",
          { code: "for i in range(h):\n    print(' ' * (h - i - 1) + '*' * (2 * i + 1))" },
        ],
        checklist: [
          "Os 4 desenhos aparecem corretamente",
          "A pirâmide funciona com qualquer tamanho",
          "Usei laços, sem escrever linha por linha à mão",
        ],
        tip: "Repare que todo desenho vira uma regra sobre x e y. A arte com letras inteira é isso: uma regra que decide o caractere de cada posição da grade.",
      },
    ],
  },
  {
    id: 5,
    title: "Listas e strings",
    summary: "Guardar coleções de valores e trabalhar com textos caractere por caractere.",
    skills: [
      "Criar e percorrer listas",
      "Usar índices e fatiamento",
      "Usar list comprehension",
      "Manipular strings",
      "Montar grades com listas de listas",
    ],
    lesson: [
      "Uma lista guarda vários valores em ordem: `cores = ['azul', 'verde', 'laranja']`. A posição (índice) começa no 0: `cores[0]` é `'azul'`. Índices negativos contam do fim: `cores[-1]` é `'laranja'`.",
      {
        list: [
          "`len(lista)`: quantidade de itens.",
          "`lista.append(x)`: adiciona no fim.",
          "`lista[1:3]`: fatia, do índice 1 até antes do 3.",
          "`x in lista`: confere se x está na lista.",
          "`for i, item in enumerate(lista):`: percorre com a posição e o valor.",
        ],
      },
      "Strings funcionam parecido: `texto[0]` é o primeiro caractere e `texto[1:4]` é uma fatia. Métodos úteis: `upper()`, `lower()`, `strip()`, `split()` e `replace()`. Para juntar uma lista de textos, use `''.join(lista)`.",
      "List comprehension cria listas numa linha: `[x * x for x in range(5)]` gera `[0, 1, 4, 9, 16]`.",
      "A rampa de caracteres, peça central da arte com letras, é só uma string em ordem de 'densidade'. O brilho escolhe o índice:",
      {
        code: "rampa = ' .:-=+*#%@'\nbrilho = 0.7  # de 0 (escuro) a 1 (claro)\nindice = int(brilho * (len(rampa) - 1))\nprint(rampa[indice])  # mostra '*'",
      },
      "Uma grade é uma lista de listas: `grade[y][x]` é o caractere da linha y e coluna x. Para mostrar, junte cada linha com `''.join(linha)`.",
    ],
    exercises: [
      {
        id: "5.1",
        type: "fill",
        title: "O último caractere",
        statement: [
          "O que este código mostra?",
          { code: "rampa = ' .:-=+*#%@'\nprint(rampa[-1])" },
        ],
        help: ["O índice -1 é o último item."],
        placeholder: "Saída",
        accepted: ["@"],
        wrongFeedback: "Não. `-1` pega o último caractere da string.",
        rightFeedback: "Isso, `@`, o caractere mais 'cheio' da rampa.",
        tip: "Índices negativos evitam contas como `rampa[len(rampa) - 1]`. Mais curto e mais claro.",
      },
      {
        id: "5.2",
        type: "fill",
        title: "Fatiando",
        statement: [
          "O que este código mostra?",
          { code: "rampa = ' .:-=+*#%@'\nprint(rampa[1:4])" },
        ],
        help: ["A fatia vai do índice 1 até antes do 4. O índice 0 é o espaço."],
        placeholder: "Saída",
        accepted: [".:-"],
        wrongFeedback: "Ainda não. Conte: índice 0 é o espaço, 1 é `.`, 2 é `:`, 3 é `-`.",
        rightFeedback: "Isso: `.:-`, os índices 1, 2 e 3.",
        tip: "Fatias também funcionam com listas e com passo: `texto[::-1]` inverte uma string. Útil para inverter a rampa quando o fundo for claro.",
      },
      {
        id: "5.3",
        type: "choice",
        title: "List comprehension",
        statement: ["Qual é o resultado de `[x * x for x in range(4)]`?"],
        help: ["`range(4)` gera 0, 1, 2 e 3. Cada um é multiplicado por ele mesmo."],
        options: [
          { text: "`[1, 4, 9, 16]`", feedback: "Quase: o range começa no 0, não no 1." },
          { text: "`[0, 1, 4, 9]`", feedback: "Isso: 0², 1², 2² e 3²." },
          { text: "`[0, 2, 4, 6]`", feedback: "Isso seria `x * 2`, não `x * x`." },
          { text: "`16`", feedback: "A list comprehension sempre gera uma lista." },
        ],
        answer: 1,
        tip: "Dá para filtrar também: `[x for x in numeros if x > 0]`. Use quando a lógica couber numa linha legível. Se ficar confuso, volte ao `for` normal.",
      },
      {
        id: "5.4",
        type: "choice",
        title: "Juntando caracteres",
        statement: ["O que `'-'.join(['a', 'b', 'c'])` devolve?"],
        help: ["O texto antes do `.join` é colocado entre os itens."],
        options: [
          { text: "`'abc'`", feedback: "Isso seria com `''.join`, sem separador." },
          { text: "`'-a-b-c-'`", feedback: "O separador vai só entre os itens, não nas pontas." },
          { text: "`'a-b-c'`", feedback: "Isso. O `-` fica entre cada item." },
          { text: "`['a-b-c']`", feedback: "O `join` devolve uma string, não uma lista." },
        ],
        answer: 2,
        tip: "Para mostrar uma grade inteira de uma vez: `'\\n'.join(''.join(linha) for linha in grade)`. Você vai usar isso em toda animação.",
      },
      {
        id: "5.5",
        type: "practice",
        title: "Grade com moldura",
        statement: ["Crie uma grade de caracteres, desenhe nela e mostre o resultado."],
        steps: [
          "Crie uma grade de 30 colunas x 12 linhas cheia de `'.'` usando list comprehension.",
          "Desenhe uma moldura de `#` na borda (primeira e última linha e coluna).",
          "Desenhe uma linha diagonal de `*` (onde `x == y * 2`, por exemplo).",
          "Escreva a palavra `PYTHON` no meio da grade, letra por letra.",
          "Mostre a grade usando `join`.",
          "Troque a sequência de `elif` do exercício 3.4 por uma rampa e um índice.",
        ],
        help: [
          "Criar a grade: `grade = [['.' for x in range(30)] for y in range(12)]`.",
          "Cuidado: `[['.'] * 30] * 12` parece igual, mas cria 12 cópias da mesma linha. Mudar uma muda todas.",
        ],
        checklist: [
          "A grade foi criada com list comprehension",
          "Moldura, diagonal e palavra aparecem certinhas",
          "A grade é mostrada com join",
          "O exercício 3.4 ficou com uma linha só para escolher o caractere",
        ],
        tip: "A armadilha da lista repetida (`* 12`) é um dos erros mais comuns em Python. Se um desenho aparecer 'copiado' em todas as linhas, a causa é quase sempre essa.",
      },
    ],
  },
  {
    id: 6,
    title: "Dicionários e tuplas",
    summary: "Guardar dados com nome (dicionários) e valores fixos em par (tuplas).",
    skills: [
      "Criar e consultar dicionários",
      "Usar get com valor padrão",
      "Percorrer com items",
      "Usar tuplas e desempacotar",
      "Ordenar com sorted",
    ],
    lesson: [
      "Um dicionário guarda pares chave: valor. Em vez de lembrar posições, você busca pelo nome:",
      {
        code: "config = {'largura': 80, 'altura': 40, 'fundo': ' '}\nprint(config['largura'])        # 80\nconfig['fps'] = 30              # adiciona\nprint(config.get('cor', 'branco'))  # 'branco': a chave não existe",
      },
      "Buscar uma chave que não existe com `config['cor']` dá `KeyError`. Com `get`, você escolhe um valor padrão.",
      "Para percorrer: `for chave, valor in config.items():`.",
      "Tupla é como uma lista que não pode mudar: `ponto = (3, 5)`. É ótima para coordenadas. Você pode 'desempacotar': `x, y = ponto`.",
      "`sorted(lista)` devolve uma lista ordenada. Com `key`, você escolhe o critério: `sorted(contagem.items(), key=lambda par: par[1], reverse=True)` ordena pelo valor, do maior para o menor.",
    ],
    exercises: [
      {
        id: "6.1",
        type: "fill",
        title: "Valor padrão",
        statement: [
          "O que este código mostra?",
          { code: "cores = {'fundo': 'preto'}\nprint(cores.get('texto', 'branco'))" },
        ],
        help: ["A chave `texto` existe no dicionário?"],
        placeholder: "Saída",
        accepted: ["branco"],
        wrongFeedback: "Não. Como `texto` não existe, o `get` devolve o valor padrão.",
        rightFeedback: "Isso: `branco`. O `get` evitou o `KeyError`.",
        tip: "Use `get` quando a chave puder faltar, como em configurações opcionais. Use colchetes quando a chave for obrigatória: se faltar, o erro aparece logo.",
      },
      {
        id: "6.2",
        type: "choice",
        title: "KeyError",
        statement: [
          "O programa parou com `KeyError: 'Largura'`. O dicionário é `{'largura': 80}`. Qual é a causa?",
        ],
        help: ["Compare letra por letra a chave pedida e a chave guardada."],
        options: [
          {
            text: "Dicionários não aceitam números como valor",
            feedback: "Aceitam qualquer tipo de valor.",
          },
          {
            text: "As chaves diferenciam maiúsculas de minúsculas: `'Largura'` não é `'largura'`",
            feedback: "Exato. Para o Python, são duas chaves diferentes.",
          },
          {
            text: "Faltou importar o dicionário",
            feedback: "Dicionários fazem parte do Python, não precisam de import.",
          },
          {
            text: "O valor 80 é grande demais",
            feedback: "O tamanho do valor não causa `KeyError`.",
          },
        ],
        answer: 1,
        tip: "Padronize as chaves em minúsculas e sem acento. Assim você não precisa lembrar como escreveu cada uma.",
      },
      {
        id: "6.3",
        type: "choice",
        title: "Lista ou tupla?",
        statement: [
          "Você precisa guardar a posição inicial `(10, 5)` de um desenho, que não deve mudar durante o programa. O que usar?",
        ],
        help: ["Qual das duas não pode ser alterada depois de criada?"],
        options: [
          {
            text: "Tupla: `inicio = (10, 5)`",
            feedback: "Isso. A tupla deixa claro que o valor é fixo, e o Python impede mudanças acidentais.",
          },
          {
            text: "Lista: `inicio = [10, 5]`",
            feedback: "Funciona, mas a lista pode ser alterada sem querer.",
          },
          {
            text: "Duas strings: `'10'` e `'5'`",
            feedback: "Aí você precisaria converter para número toda vez.",
          },
          {
            text: "Um dicionário vazio",
            feedback: "Um dicionário vazio não guarda a posição.",
          },
        ],
        answer: 0,
        tip: "Tuplas também são o jeito de uma função devolver vários valores: `return x, y`, e quem chama faz `x, y = funcao()`.",
      },
      {
        id: "6.4",
        type: "practice",
        title: "Gráfico de letras",
        statement: [
          "Conte quantas vezes cada letra aparece numa frase e mostre um gráfico de barras feito de caracteres.",
        ],
        steps: [
          "Peça uma frase com `input` e deixe tudo em minúsculas.",
          "Conte cada letra num dicionário, ignorando espaços.",
          "Ordene da letra mais frequente para a menos frequente.",
          "Mostre uma barra por letra: `a | ████ 4`.",
          "Mostre só as 5 mais frequentes.",
        ],
        help: [
          "Contando com dicionário:",
          {
            code: "contagem = {}\nfor letra in frase:\n    if letra != ' ':\n        contagem[letra] = contagem.get(letra, 0) + 1",
          },
          "As 5 primeiras de uma lista ordenada: `ordenadas[:5]`.",
        ],
        checklist: [
          "A contagem ignora espaços e maiúsculas",
          "As barras estão em ordem decrescente",
          "Aparecem só as 5 letras mais frequentes",
        ],
        tip: "O padrão `dicionario.get(chave, 0) + 1` serve para contar qualquer coisa. O Python também tem `collections.Counter`, que faz isso pronto. Vale conhecer depois.",
      },
    ],
  },
  {
    id: 7,
    title: "Funções",
    summary: "Dividir o programa em partes reutilizáveis, com nome e responsabilidade clara.",
    skills: [
      "Criar funções com def",
      "Usar parâmetros e return",
      "Usar valores padrão",
      "Entender o escopo",
      "Organizar o código em funções",
    ],
    lesson: [
      "Função é um bloco de código com nome, que você chama quando precisar. Ela recebe valores (parâmetros) e pode devolver um resultado com `return`.",
      {
        code: "def escolher_caractere(brilho, rampa=' .:-=+*#%@'):\n    \"\"\"Recebe um brilho de 0 a 1 e devolve um caractere.\"\"\"\n    indice = int(brilho * (len(rampa) - 1))\n    return rampa[indice]\n\nprint(escolher_caractere(0.5))\nprint(escolher_caractere(0.5, rampa=' .oO@'))",
      },
      "Parâmetros com valor padrão (`rampa=...`) são opcionais. O texto entre três aspas logo abaixo do `def` é a docstring: explica o que a função faz.",
      "`print` mostra na tela. `return` devolve o valor para quem chamou, que pode guardar e usar depois. Uma função sem `return` devolve `None`.",
      "Escopo: variáveis criadas dentro de uma função só existem lá dentro. Passe o que a função precisa pelos parâmetros e devolva o resultado com `return`, em vez de usar variáveis de fora.",
      "Regra de ouro: cada função faz uma coisa só, com um nome que diz o quê (verbo + objeto): `criar_grade`, `desenhar_circulo`, `mostrar_grade`.",
    ],
    exercises: [
      {
        id: "7.1",
        type: "fill",
        title: "Função dentro de função",
        statement: [
          "O que este código mostra?",
          { code: "def dobro(n):\n    return n * 2\n\nprint(dobro(dobro(3)))" },
        ],
        help: ["Resolva de dentro para fora: primeiro `dobro(3)`."],
        placeholder: "Saída",
        accepted: ["12"],
        wrongFeedback: "Não. `dobro(3)` é 6, e `dobro(6)` é 12.",
        rightFeedback: "Isso, 12. O resultado de uma função pode ser usado direto em outra.",
        tip: "Funções que só recebem valores e devolvem resultados, sem mexer em nada de fora, são as mais fáceis de testar e reaproveitar.",
      },
      {
        id: "7.2",
        type: "choice",
        title: "Cadê o resultado?",
        statement: [
          "Por que `resultado` vale `None`?",
          { code: "def somar(a, b):\n    print(a + b)\n\nresultado = somar(2, 3)" },
        ],
        help: ["Qual é a diferença entre mostrar e devolver?"],
        options: [
          {
            text: "Porque a função mostra o valor com print, mas não devolve com return",
            feedback: "Exato. Troque `print(a + b)` por `return a + b`.",
          },
          {
            text: "Porque 2 + 3 dá erro",
            feedback: "Não dá erro: a tela mostra 5. O problema é outro.",
          },
          {
            text: "Porque faltou declarar o tipo dos parâmetros",
            feedback: "Em Python, declarar tipos é opcional.",
          },
          {
            text: "Porque funções não podem receber dois parâmetros",
            feedback: "Podem receber quantos você quiser.",
          },
        ],
        answer: 0,
        tip: "Prefira funções que devolvem valores e deixe o `print` para o final do programa. Assim a mesma função serve para mostrar na tela, salvar em arquivo ou desenhar numa imagem.",
      },
      {
        id: "7.3",
        type: "choice",
        title: "Valor padrão",
        statement: [
          "Com `def criar_grade(largura, altura, fundo='.'):`, o que acontece em `criar_grade(10, 5)`?",
        ],
        help: ["O terceiro parâmetro tem um valor padrão."],
        options: [
          {
            text: "Dá erro, porque faltou o terceiro argumento",
            feedback: "Não dá erro: o `fundo` é opcional.",
          },
          {
            text: "`fundo` vale `'.'`, o valor padrão",
            feedback: "Isso. Para usar outro fundo, é só passar: `criar_grade(10, 5, fundo=' ')`.",
          },
          {
            text: "`fundo` vale `None`",
            feedback: "Seria `None` só se esse fosse o valor padrão definido.",
          },
          {
            text: "A grade é criada sem fundo",
            feedback: "O padrão `'.'` é usado.",
          },
        ],
        answer: 1,
        tip: "Ao chamar funções com vários parâmetros, use o nome (`fundo=' '`). O código fica autoexplicativo.",
      },
      {
        id: "7.4",
        type: "practice",
        title: "Sua biblioteca de desenho",
        statement: [
          "Crie funções reutilizáveis para desenhar numa grade e use-as para montar uma cena.",
        ],
        steps: [
          "`criar_grade(largura, altura, fundo=' ')`: devolve a grade.",
          "`desenhar_ponto(grade, x, y, caractere)`: só desenha se o ponto estiver dentro da grade.",
          "`desenhar_retangulo(grade, x, y, largura, altura, caractere)`.",
          "`grade_para_texto(grade)`: devolve a grade como uma única string.",
          "Monte uma casa: paredes, porta, janela e um telhado em triângulo.",
          "Coloque o código principal dentro de uma função `main()`.",
        ],
        help: [
          "A conferência de limites evita erros quando um desenho passa da borda:",
          {
            code: "def desenhar_ponto(grade, x, y, caractere):\n    if 0 <= y < len(grade) and 0 <= x < len(grade[0]):\n        grade[y][x] = caractere",
          },
        ],
        checklist: [
          "Cada função faz uma coisa só e tem docstring",
          "Desenhar fora da grade não dá erro",
          "A casa usa as funções, sem laços soltos no código principal",
          "`grade_para_texto` devolve o texto em vez de mostrar",
        ],
        tip: "Guarde este arquivo: no Módulo 8 ele vira um módulo que você importa nos outros projetos. É o começo da sua 'caixa de ferramentas' de arte com letras.",
      },
    ],
  },
];
