# Estudos de N8N

Site de estudo para aprender a criar automações reais com N8N em até **15 dias**,
do básico ao avançado, sempre com exercícios práticos.

A ideia é sair do curso sabendo montar automações funcionais, seguras e
escaláveis para empresas reais, como uma barbearia, um petshop ou uma loja de
carros.

## Como usar

1. Abra o arquivo `index.html` no navegador (ou use o Live Server do VS Code).
2. Comece pelo **Dia 1** no Caminho.
3. Leia a explicação do dia e faça os exercícios em ordem: cada um libera o
   próximo.

Não precisa instalar nada nem criar conta no site.

## O que o site tem

| Área | Para que serve |
|---|---|
| **Caminho** | 15 dias de conteúdo, com 68 exercícios em ordem |
| **Desafios** | 13 exercícios difíceis, liberados conforme você avança |
| **Refrescar memória** | Sorteia um exercício já feito para revisar |
| **Objetivo alcançado** | Mostra seu progresso, as skills que você já tem e o que falta |

Cada exercício tem enunciado, botão de **Ajuda**, resposta e um **feedback de
melhoria**. Os tipos são:

- **Múltipla escolha** e **Complete**: corrigidos na hora.
- **Prática no N8N**: você faz a tarefa no N8N e marca o checklist.

## Conteúdo

| Dia | Tema |
|---|---|
| 1 | Fundamentos |
| 2 | Dados: JSON, items e expressões |
| 3 | Lógica e fluxo |
| 4 | APIs e HTTP Request |
| 5 | Webhooks e formulários |
| 6 | Integrações do dia a dia |
| 7 | Banco de dados |
| 8 | Code node |
| 9 | Rotinas agendadas |
| 10 | Erros e robustez |
| 11 | Arquitetura escalável |
| 12 | IA no N8N |
| 13 | Segurança e deploy |
| 14 | Projeto real: barbearia |
| 15 | Projeto real: loja de carros |

## Onde fica o progresso

O progresso fica salvo no **próprio navegador** (`localStorage`). Ele não vai
para nenhum servidor e vale só para o navegador e o computador onde você
estudou.

No menu (☰) você encontra:

- **Salvar progresso**: baixa uma cópia em arquivo `.json`.
- **Carregar progresso**: recupera essa cópia, até em outro computador.
- **Zerar progresso**: apaga tudo e recomeça do Dia 1.

> Limpar os dados do navegador apaga o progresso. Salve uma cópia de vez em
> quando.

## Tecnologias

- HTML
- CSS com BEM Flat e modo claro/escuro
- JavaScript puro, sem bibliotecas

## Estrutura

```
N8N/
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
| `themes-basic.js` | Conteúdo e exercícios dos dias 1 a 7 |
| `themes-advanced.js` | Conteúdo e exercícios dos dias 8 a 15 |
| `challenges.js` | Banco de desafios |
| `storage.js` | Salva e carrega o progresso |
| `course.js` | Regras do caminho: o que está concluído e liberado |
| `exercise.js` | Popup do exercício |
| `views.js` | Desenha as abas |
| `index.js` | Menu, tema claro/escuro e início do site |

Para mudar um texto ou acrescentar um exercício, edite só os arquivos de
conteúdo (`themes-*.js` ou `challenges.js`).

## Cores

| Cor | Uso |
|---|---|
| `#fc6e22` laranja | Botões principais e exercício atual |
| `#8fa41a` verde | Acertos e skills conquistadas |
| `#5694c6` azul médio | Concluídos no modo escuro |
| `#216699` azul | Concluídos, progresso e bordas |
| `#0d466f` azul-marinho | Sombras e detalhes |

As cores ficam em `blocks/page.css`.
