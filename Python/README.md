# Estudos de Python

Site de estudo para aprender **Python do zero** e usar o que aprendeu para
criar **arte com letras**: fotos em ASCII, formas girando, animações no
terminal e objetos 3D, como os vídeos de código que fazem sucesso no
Instagram.

O caminho vai do básico ao avançado, sempre com exercícios práticos. Não há
prazos: você estuda no seu ritmo.

## Como usar

1. Abra o site: [https://8felps8.github.io/estudos/Python/](https://8felps8.github.io/estudos/Python/)
   (ou o arquivo `index.html` no navegador).
2. Comece pelo **Módulo 1** no Caminho.
3. Leia a explicação do módulo e faça os exercícios em ordem: cada um libera
   o próximo.

Os exercícios práticos são feitos no seu computador, com Python e VS Code. O
Módulo 1 ensina a instalar os dois.

## O que o site tem

| Área | Para que serve |
|---|---|
| **Caminho** | 14 módulos, com 63 exercícios em ordem |
| **Desafios** | 11 exercícios difíceis, liberados conforme você avança |
| **Refrescar memória** | Sorteia um exercício já feito para revisar |
| **Objetivo alcançado** | Mostra seu progresso, as skills que você já tem e o que falta |

Cada exercício tem enunciado, botão de **Ajuda**, resposta e um **feedback de
melhoria**. Os tipos são:

- **Múltipla escolha** e **Complete**: corrigidos na hora.
- **Prática no Python**: você escreve o programa no seu computador e marca o
  checklist.

## Conteúdo

| Módulo | Tema |
|---|---|
| 1 | Primeiros passos |
| 2 | Variáveis e tipos |
| 3 | Decisões |
| 4 | Repetição |
| 5 | Listas e strings |
| 6 | Dicionários e tuplas |
| 7 | Funções |
| 8 | Módulos, arquivos e erros |
| 9 | NumPy |
| 10 | Imagens com Pillow |
| 11 | Matemática para desenhar |
| 12 | Animação no terminal |
| 13 | 3D em ASCII |
| 14 | Projeto final: donut 3D e vídeo |

Os módulos 1 a 8 ensinam a base do Python. Os módulos 9 a 14 usam essa base
para criar arte visual.

## Onde fica o progresso

O progresso fica salvo no **próprio navegador** (`localStorage`). Ele não vai
para nenhum servidor e vale só para o navegador e o computador onde você
estudou. O progresso do Python é separado do progresso do N8N.

No menu (☰) você encontra:

- **Salvar progresso**: baixa uma cópia em arquivo `.json`.
- **Carregar progresso**: recupera essa cópia, até em outro computador.
- **Zerar progresso**: apaga tudo e recomeça do Módulo 1.

> Limpar os dados do navegador apaga o progresso. Salve uma cópia de vez em
> quando.

## Tecnologias

- HTML
- CSS com BEM Flat e modo claro/escuro
- JavaScript puro, sem bibliotecas

## Estrutura

```
Python/
├── blocks/        ← um arquivo CSS por bloco (BEM Flat)
├── pages/         ← index.css, só com os @import
├── scripts/       ← JavaScript e conteúdo do curso
├── vendor/        ← normalize.css e a fonte Inter
├── favicon.ico
└── index.html
```

Arquivos principais em `scripts/`:

| Arquivo | O que faz |
|---|---|
| `themes-basic.js` | Conteúdo e exercícios dos módulos 1 a 7 |
| `themes-advanced.js` | Conteúdo e exercícios dos módulos 8 a 14 |
| `challenges.js` | Banco de desafios |
| `storage.js` | Salva e carrega o progresso |
| `course.js` | Regras do caminho: o que está concluído e liberado |
| `exercise.js` | Popup do exercício |
| `views.js` | Desenha as abas |
| `index.js` | Menu, tema claro/escuro e início do site |

Para mudar um texto ou acrescentar um exercício, edite só os arquivos de
conteúdo (`themes-*.js` ou `challenges.js`).

## Cores

A paleta é a mesma de todos os temas do repositório:

| Cor | Uso |
|---|---|
| `#fc6e22` laranja | Botões principais e exercício atual |
| `#8fa41a` verde | Acertos e skills conquistadas |
| `#5694c6` azul médio | Concluídos no modo escuro |
| `#216699` azul | Concluídos, progresso e bordas |
| `#0d466f` azul-marinho | Sombras e detalhes |

As cores ficam em `blocks/page.css`.
