/*
  Conteúdo do caminho: dias 1 a 7.
  Cada tema tem: explicação (lesson), skills e exercícios.
  Tipos de exercício:
  - choice: múltipla escolha, corrigida na hora
  - fill: completar com texto, corrigido na hora
  - practice: tarefa no N8N com checklist de autoavaliação
  Nos textos, `assim` vira código e { code: "..." } vira um bloco de código.
*/

const COURSE_THEMES = [
  {
    id: 1,
    title: "Fundamentos",
    time: "1h30",
    summary:
      "O que é automação, como o N8N pensa e como um workflow roda do começo ao fim.",
    skills: [
      "Identificar tarefas automatizáveis",
      "Navegar na interface do N8N",
      "Diferenciar trigger e ação",
      "Executar e ler um workflow",
    ],
    lesson: [
      "Automação é fazer o computador executar sozinho uma tarefa repetitiva que segue regras: quando X acontecer, faça Y. Exemplo: quando um cliente preencher o formulário da barbearia, salvar os dados numa planilha e mandar uma mensagem de confirmação.",
      "O N8N é uma ferramenta de automação visual. Você monta um workflow (fluxo de trabalho) ligando nós (nodes). Cada nó faz uma coisa: receber dados, transformar, decidir ou enviar.",
      "Todo workflow começa com um trigger (gatilho), o nó que decide QUANDO o fluxo roda: um clique manual, um horário, uma chamada de outro sistema (webhook) ou um evento de um app. Depois vêm os nós de ação, que fazem o trabalho.",
      "Existem dois jeitos de usar o N8N: N8N Cloud (pago, o N8N cuida do servidor, tem teste grátis) ou self-hosted (você instala no seu computador ou servidor, por exemplo com Docker). Para estudar, qualquer um serve. Para clientes, você decide caso a caso no Dia 13.",
      "Ao executar um workflow, cada nó mostra o que entrou (input) e o que saiu (output). Ler esse painel é a habilidade mais importante para achar erros. Acostume-se a abrir os nós depois de cada execução.",
    ],
    exercises: [
      {
        id: "1.1",
        type: "choice",
        title: "O que vale automatizar?",
        statement: ["Qual destas tarefas é a melhor candidata para automação?"],
        help: [
          "Pense em tarefas que se repetem muitas vezes e que dá para descrever como uma regra: quando X acontecer, faça Y. Tarefas que dependem de julgamento, empatia ou gosto pessoal são ruins para automatizar.",
        ],
        options: [
          {
            text: "Decidir o preço de um carro raro com base na experiência do vendedor",
            feedback:
              "Essa tarefa depende de julgamento humano e muda caso a caso. A automação pode ajudar (buscar preços de referência), mas não decidir sozinha.",
          },
          {
            text: "Enviar um lembrete por mensagem 1 dia antes de cada horário marcado na barbearia",
            feedback:
              "Isso: é repetitivo, acontece todo dia e segue uma regra clara (1 dia antes do horário, enviar mensagem).",
          },
          {
            text: "Conversar pessoalmente com um cliente insatisfeito",
            feedback:
              "Aqui o mais importante é a empatia e a negociação. Automação pode avisar a equipe, mas a conversa é humana.",
          },
          {
            text: "Escolher a decoração nova do petshop",
            feedback:
              "É uma decisão de gosto, que acontece raramente. Não tem regra nem repetição.",
          },
        ],
        answer: 1,
        tip: "Regra prática para vender automações: procure tarefas que se repetem muito, seguem uma regra e custam tempo de alguém. Quanto mais vezes por dia acontece, mais fácil mostrar o valor para o cliente.",
      },
      {
        id: "1.2",
        type: "choice",
        title: "O papel do trigger",
        statement: ["Num workflow do N8N, qual é a função do trigger?"],
        help: [
          "Trigger significa gatilho. Pense na pergunta: o que faz o workflow começar?",
        ],
        options: [
          {
            text: "Guardar as senhas das contas usadas no workflow",
            feedback:
              "Senhas e chaves ficam nas Credentials (credenciais), não no trigger.",
          },
          {
            text: "Ser sempre o último nó, para encerrar o fluxo",
            feedback:
              "É o contrário: o trigger é sempre o primeiro nó do fluxo.",
          },
          {
            text: "Decidir quando o workflow começa a rodar",
            feedback:
              "Exato. O trigger escuta um evento (clique, horário, webhook, mensagem nova...) e dispara o resto do fluxo.",
          },
          {
            text: "Mostrar os dados em forma de gráfico",
            feedback:
              "O N8N não é uma ferramenta de gráficos. O trigger só inicia o fluxo.",
          },
        ],
        answer: 2,
        tip: "Antes de montar qualquer automação, responda em uma frase: 'Este fluxo começa quando...'. Se você não consegue completar essa frase, o problema ainda não está claro.",
      },
      {
        id: "1.3",
        type: "fill",
        title: "Peças do workflow",
        statement: [
          "Complete: os blocos que você liga uns aos outros num workflow do N8N se chamam ______ (em inglês).",
        ],
        help: [
          "Em português, chamamos de 'nós'. Em inglês é uma palavra de 5 letras, no plural.",
        ],
        placeholder: "Digite a palavra",
        accepted: ["nodes", "node"],
        wrongFeedback:
          "Ainda não. Pense no nome em inglês de 'nós' (plural de nó).",
        rightFeedback:
          "Isso, nodes. Cada node faz uma única coisa, e o workflow é a sequência deles.",
        tip: "A documentação oficial e a comunidade do N8N são em inglês. Aprender os nomes dos nodes em inglês (Webhook, HTTP Request, Edit Fields...) vai te ajudar muito a pesquisar soluções.",
      },
      {
        id: "1.4",
        type: "practice",
        title: "Seu primeiro workflow",
        statement: [
          "Hora de colocar a mão na massa: crie um workflow simples, execute e leia o resultado.",
        ],
        steps: [
          "Crie uma conta no N8N Cloud (teste grátis) ou rode o N8N no seu computador com Docker (veja a Ajuda).",
          "Crie um workflow novo e dê o nome `01 - Primeiro workflow`.",
          "Adicione o trigger `Trigger manually` (Manual Trigger).",
          "Adicione o nó `Edit Fields (Set)` e crie o campo `mensagem` do tipo String com o valor `Olá, N8N!`.",
          "Renomeie o nó Edit Fields para `Criar mensagem` (clique no nome ou aperte F2).",
          "Clique em `Execute workflow` e abra o nó para ver o Input e o Output.",
        ],
        help: [
          "Para rodar com Docker (precisa do Docker Desktop instalado), use no terminal:",
          {
            code: "docker volume create n8n_data\ndocker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n",
          },
          "Depois acesse `http://localhost:5678` no navegador e crie sua conta local.",
        ],
        checklist: [
          "O workflow tem um nome descritivo",
          "Usei o Manual Trigger como primeiro nó",
          "O nó Edit Fields se chama 'Criar mensagem'",
          "Executei e vi no Output o campo mensagem com 'Olá, N8N!'",
        ],
        tip: "Crie desde já o hábito de nomear workflows e nós de forma clara: 'Salvar cliente na planilha' é muito melhor que 'Google Sheets1'. Em projetos de clientes isso economiza horas de manutenção.",
      },
    ],
  },
  {
    id: 2,
    title: "Dados: JSON, items e expressões",
    time: "2h",
    summary:
      "Entender como os dados andam entre os nós e como usar dados de um nó em outro.",
    skills: [
      "Ler e escrever JSON",
      "Entender a lista de items",
      "Usar expressões {{ }}",
      "Organizar dados com Edit Fields",
      "Fixar dados para testar (pin)",
    ],
    lesson: [
      "Tudo que passa entre os nós do N8N é JSON: um formato de texto com pares chave e valor.",
      {
        code: '{\n  "nome": "Rex",\n  "especie": "cachorro",\n  "idade": 3,\n  "vacinado": true\n}',
      },
      "O N8N trabalha com uma lista de items. Cada item é um objeto JSON. Se uma planilha tem 10 clientes, o nó devolve 10 items, e o próximo nó roda uma vez para cada item automaticamente. Você não precisa criar repetição (loop) na maioria dos casos.",
      "Expressões permitem usar dados de outros nós dentro de um campo. Elas ficam entre chaves duplas. Para usar, troque o campo de 'Fixed' para 'Expression'.",
      {
        list: [
          "`{{ $json.nome }}` pega o campo nome do item atual (vindo do nó anterior).",
          "`{{ $json.cliente.telefone }}` acessa um campo dentro de outro.",
          "`{{ $('Criar mensagem').item.json.mensagem }}` pega um campo de um nó específico, pelo nome.",
          "`{{ $now }}` é a data e hora atual.",
        ],
      },
      "O nó Edit Fields (Set) cria, renomeia ou remove campos. Use-o para deixar os dados limpos e com nomes padronizados antes de enviar para outro sistema. Fique de olho no tipo de cada campo: String (texto), Number (número), Boolean (verdadeiro/falso), Array (lista) e Object (objeto).",
      "Pin data (fixar dados) guarda o output de um nó. Assim você testa o resto do fluxo sem chamar o trigger ou a API de novo. Ótimo para economizar tempo e chamadas de API.",
    ],
    exercises: [
      {
        id: "2.1",
        type: "choice",
        title: "Quantos items?",
        statement: [
          "Um nó do Google Sheets leu uma planilha e retornou 25 linhas. Quantos items o próximo nó recebe?",
        ],
        help: [
          "Lembre: cada linha vira um objeto JSON, e o N8N trabalha com uma lista desses objetos.",
        ],
        options: [
          {
            text: "1 item contendo todas as linhas",
            feedback:
              "Não. O N8N separa cada linha num item próprio para que os próximos nós processem uma por uma.",
          },
          {
            text: "0, porque é preciso um nó de Loop antes",
            feedback:
              "Não precisa: o N8N já roda cada nó para cada item automaticamente. O Loop Over Items é para casos específicos, que você verá no Dia 3.",
          },
          {
            text: "Depende do tipo de trigger",
            feedback:
              "O trigger não muda isso. A quantidade de items é a quantidade que o nó anterior devolveu.",
          },
          {
            text: "25 items, um para cada linha",
            feedback:
              "Isso. E se o próximo nó for, por exemplo, um envio de e-mail, ele vai enviar 25 e-mails, um para cada item.",
          },
        ],
        answer: 3,
        tip: "Antes de ligar um nó que envia mensagens ou cobra algo, confira quantos items estão chegando. Um erro comum é mandar 25 mensagens repetidas para a mesma pessoa.",
      },
      {
        id: "2.2",
        type: "fill",
        title: "Pegando um campo",
        statement: [
          "O nó anterior entregou este item:",
          {
            code: '{\n  "cliente": {\n    "nome": "Ana",\n    "telefone": "11999990000"\n  },\n  "servico": "corte"\n}',
          },
          "Escreva a expressão que pega o nome da cliente.",
        ],
        help: [
          "Comece com `$json`, que é o item atual. Depois siga o caminho dos campos separando com ponto: primeiro o objeto, depois o campo dentro dele.",
        ],
        placeholder: "{{ ... }}",
        accepted: [
          "$json.cliente.nome",
          '$json["cliente"]["nome"]',
          '$json.cliente["nome"]',
          "$json['cliente']['nome']",
        ],
        wrongFeedback:
          "Ainda não. O nome está dentro do objeto `cliente`. O caminho é: $json → cliente → nome.",
        rightFeedback:
          "Correto: `{{ $json.cliente.nome }}` devolve 'Ana'.",
        tip: "Você não precisa digitar o caminho: no painel de Input, arraste o campo para dentro do parâmetro e o N8N escreve a expressão sozinho. Use isso para evitar erros de digitação.",
      },
      {
        id: "2.3",
        type: "choice",
        title: "Para que fixar dados?",
        statement: [
          "Você está montando um fluxo que começa com um webhook e chama uma API paga. Qual é a principal vantagem de fixar (pin) o output do primeiro nó?",
        ],
        help: [
          "Pense em quantas vezes você vai clicar em executar enquanto monta o fluxo.",
        ],
        options: [
          {
            text: "Testar os próximos nós várias vezes sem precisar disparar o webhook nem chamar a API de novo",
            feedback:
              "Exato. Os dados fixados são reaproveitados a cada teste, o que economiza tempo e chamadas pagas.",
          },
          {
            text: "Deixar o workflow mais rápido em produção",
            feedback:
              "Dados fixados só valem durante os testes no editor. Em produção, o N8N usa os dados reais.",
          },
          {
            text: "Proteger os dados com criptografia",
            feedback:
              "Pin data não tem relação com segurança. A criptografia é das credenciais.",
          },
          {
            text: "Fazer backup automático do workflow",
            feedback:
              "Não. Para backup você exporta o workflow (Dia 11).",
          },
        ],
        answer: 0,
        tip: "Cuidado: dados fixados podem conter dados pessoais de clientes reais. Ao exportar ou compartilhar um workflow, remova o pin data de produção.",
      },
      {
        id: "2.4",
        type: "practice",
        title: "Ficha do pet",
        statement: [
          "Monte um fluxo que cria a ficha de um pet e gera um resumo em texto usando expressões.",
        ],
        steps: [
          "Crie o workflow `02 - Ficha do pet` com um Manual Trigger.",
          "Adicione um Edit Fields chamado `Dados do pet` com os campos: `nome` (String), `especie` (String), `idade` (Number) e `vacinado` (Boolean).",
          "Execute e fixe (pin) o output do nó `Dados do pet`.",
          "Adicione um segundo Edit Fields chamado `Montar resumo` com o campo `resumo` em modo Expression: `{{ $json.nome }} é um {{ $json.especie }} de {{ $json.idade }} anos.`",
          "No mesmo nó, crie o campo `idade_em_meses` (Number) com a expressão `{{ $json.idade * 12 }}`.",
          "Execute e confira o resultado.",
        ],
        help: [
          "Para trocar um campo para expressão, passe o mouse sobre ele e escolha 'Expression'. O resultado aparece em tempo real logo abaixo do campo.",
          "Se `idade_em_meses` sair vazio ou estranho, confira se `idade` está como Number e não como String.",
        ],
        checklist: [
          "Os 4 campos têm os tipos corretos",
          "O output de 'Dados do pet' está fixado",
          "O campo resumo mostra a frase completa",
          "idade_em_meses foi calculado corretamente",
        ],
        tip: "Defina o tipo certo de cada campo. Muitos erros em APIs vêm de enviar '3' (texto) onde era esperado 3 (número). No Edit Fields, ative 'Include Other Input Fields' só quando realmente precisar dos campos antigos.",
      },
    ],
  },
  {
    id: 3,
    title: "Lógica e fluxo",
    time: "2h",
    summary:
      "Fazer o workflow tomar decisões, separar caminhos, juntar dados e esperar.",
    skills: [
      "Decidir com IF",
      "Separar caminhos com Switch",
      "Filtrar items",
      "Juntar dados com Merge",
      "Processar em lotes",
      "Separar listas com Split Out",
    ],
    lesson: [
      "Automações reais precisam decidir. Estes são os nós de lógica que você vai usar o tempo todo:",
      {
        list: [
          "`IF`: uma condição e dois caminhos (true e false). Ex.: o cliente é VIP?",
          "`Switch`: vários caminhos a partir de um valor. Ex.: interesse = novo, seminovo ou financiamento.",
          "`Filter`: deixa passar só os items que atendem à condição e descarta o resto.",
          "`Merge`: junta dois fluxos. Pode só empilhar (Append), combinar por um campo em comum (Combine by Matching Fields, como um PROCV) ou por posição.",
          "`Split Out`: transforma uma lista dentro de um item em vários items.",
          "`Loop Over Items`: processa os items em lotes (ex.: 10 de cada vez). Útil quando uma API aceita poucas chamadas por segundo.",
          "`Wait`: pausa o fluxo por um tempo ou até um evento.",
        ],
      },
      "Dica de ouro: escolha o nó mais simples que resolve. Se são só dois caminhos, IF. Se são três ou mais, Switch. Se você só quer descartar items, Filter.",
      "Nas condições, preste atenção no tipo de comparação: String (texto), Number (número), Date (data) ou Boolean. Comparar o número 10 com o texto '10' pode dar resultado inesperado.",
    ],
    exercises: [
      {
        id: "3.1",
        type: "choice",
        title: "Cliente VIP",
        statement: [
          "Na barbearia, clientes com 10 ou mais cortes no ano recebem uma mensagem com desconto. Os outros recebem uma mensagem padrão. Qual nó resolve de forma mais simples?",
        ],
        help: ["Conte quantos caminhos existem depois da decisão."],
        options: [
          {
            text: "Switch",
            feedback:
              "Funciona, mas é mais do que precisa. Com só dois caminhos, o IF é mais simples de ler e manter.",
          },
          {
            text: "IF",
            feedback:
              "Isso. Uma condição (cortes >= 10) e dois caminhos: true (desconto) e false (mensagem padrão).",
          },
          {
            text: "Merge",
            feedback: "O Merge junta fluxos, não separa.",
          },
          {
            text: "Wait",
            feedback: "O Wait só pausa o fluxo, não toma decisões.",
          },
        ],
        answer: 1,
        tip: "Renomeie o IF com uma pergunta, como 'É cliente VIP?'. Assim, as saídas true e false ficam autoexplicativas para quem der manutenção.",
      },
      {
        id: "3.2",
        type: "choice",
        title: "Leads da loja de carros",
        statement: [
          "Os leads de uma loja de carros chegam com o campo `interesse`, que pode ser: novo, seminovo, financiamento ou troca. Cada tipo vai para um vendedor diferente. Qual nó usar?",
        ],
        help: ["São quatro caminhos possíveis a partir de um único campo."],
        options: [
          {
            text: "Quatro IFs encadeados",
            feedback:
              "Funciona, mas fica difícil de ler e de manter. Existe um nó feito para isso.",
          },
          {
            text: "Filter",
            feedback:
              "O Filter só deixa passar ou descarta. Aqui você precisa de quatro saídas diferentes.",
          },
          {
            text: "Switch",
            feedback:
              "Perfeito. Uma regra por valor de interesse, cada uma com sua saída. Ative também a saída 'Fallback' para os valores inesperados.",
          },
          {
            text: "Loop Over Items",
            feedback: "Esse nó processa em lotes, não separa por tipo.",
          },
        ],
        answer: 2,
        tip: "Sempre trate o caso 'nenhuma das opções': no Switch, use a Fallback Output para mandar leads com interesse desconhecido para alguém revisar. Dados reais sempre trazem surpresas.",
      },
      {
        id: "3.3",
        type: "choice",
        title: "Juntando duas listas",
        statement: [
          "Você tem a lista de clientes (vinda de uma planilha) e a lista de pagamentos (vinda do sistema financeiro). As duas têm o campo `email`. Você quer saber o pagamento de cada cliente. Qual nó e modo usar?",
        ],
        help: [
          "Você precisa casar as linhas das duas listas por um campo em comum, como um PROCV do Excel.",
        ],
        options: [
          {
            text: "Merge, no modo Append",
            feedback:
              "O Append só empilha as duas listas, uma embaixo da outra. Não casa os dados por email.",
          },
          {
            text: "Merge, no modo Combine by Matching Fields, usando o campo email",
            feedback:
              "Exato. O Merge casa cada cliente com o pagamento que tem o mesmo email e entrega os dados juntos.",
          },
          {
            text: "Switch, separando por email",
            feedback: "O Switch separa caminhos, não junta dados.",
          },
          {
            text: "Edit Fields",
            feedback:
              "O Edit Fields mexe nos campos de um item, mas não junta duas listas.",
          },
        ],
        answer: 1,
        tip: "Antes de combinar, padronize o campo de ligação (ex.: email em minúsculas e sem espaços). 'Ana@Email.com' e 'ana@email.com' não casam.",
      },
      {
        id: "3.4",
        type: "fill",
        title: "Enviando em lotes",
        statement: [
          "Você precisa mandar 200 mensagens, mas a API só aceita 10 por vez. Qual nó processa os items em lotes? (nome em inglês, como aparece no N8N)",
        ],
        help: [
          "O nome tem três palavras e fala em 'repetir sobre os items'. Em versões antigas ele se chamava Split In Batches.",
        ],
        placeholder: "Nome do nó",
        accepted: ["loop over items", "loopoveritems", "split in batches", "splitinbatches"],
        wrongFeedback:
          "Não é esse. Procure o nó que repete (loop) sobre os items, em lotes.",
        rightFeedback:
          "Isso: Loop Over Items. Defina o Batch Size (ex.: 10) e, se precisar, coloque um Wait dentro do loop para respeitar o limite de tempo da API.",
        tip: "Muitos nós já têm a opção 'Batching' nas configurações do próprio HTTP Request. Confira antes de montar um loop manual.",
      },
      {
        id: "3.5",
        type: "practice",
        title: "Triagem de pets",
        statement: [
          "Um petshop recebe uma lista de pets e quer separar por espécie e marcar os idosos.",
        ],
        steps: [
          "Crie o workflow `03 - Triagem de pets` com Manual Trigger.",
          "Adicione um Edit Fields com o campo `pets` do tipo Array e cole a lista da Ajuda.",
          "Adicione um `Split Out` no campo `pets` para gerar um item por pet.",
          "Adicione um `Switch` com três saídas: cachorro, gato e Fallback (outros).",
          "Na saída cachorro, adicione um IF: `idade` maior ou igual a 8 (Number).",
          "No caminho true do IF, use um Edit Fields para criar o campo `idoso` = true.",
          "Execute e confira quantos items saíram em cada caminho.",
        ],
        help: [
          "Lista para colar no campo pets:",
          {
            code: '[\n  { "nome": "Rex", "especie": "cachorro", "idade": 9 },\n  { "nome": "Mia", "especie": "gato", "idade": 4 },\n  { "nome": "Thor", "especie": "cachorro", "idade": 2 },\n  { "nome": "Pipoca", "especie": "coelho", "idade": 1 },\n  { "nome": "Luna", "especie": "gato", "idade": 11 }\n]',
          },
        ],
        checklist: [
          "O Split Out gerou 5 items",
          "O Switch tem saída para cachorro, gato e Fallback",
          "Pipoca (coelho) saiu no Fallback",
          "Só Rex foi marcado como idoso no caminho dos cachorros",
        ],
        tip: "Repare que Luna (gato, 11 anos) não foi marcada porque o IF só existe no caminho dos cachorros. Na vida real, pergunte ao cliente se a regra vale para todas as espécies antes de montar. Regras de negócio mal entendidas são a causa número 1 de retrabalho.",
      },
    ],
  },
  {
    id: 4,
    title: "APIs e HTTP Request",
    time: "2h30",
    summary:
      "Conversar com qualquer sistema que tenha API, mesmo sem nó pronto no N8N.",
    skills: [
      "Entender REST e métodos HTTP",
      "Ler status codes",
      "Usar o nó HTTP Request",
      "Autenticar com API key e token",
      "Guardar chaves em Credentials",
    ],
    lesson: [
      "API é a porta de comunicação entre sistemas. Quando o N8N não tem um nó pronto para um sistema, você usa o HTTP Request e fala direto com a API dele. Isso é o que separa quem só usa N8N de quem resolve qualquer problema.",
      "Uma chamada REST tem:",
      {
        list: [
          "URL (endpoint): o endereço, ex.: `https://viacep.com.br/ws/01001000/json/`.",
          "Método: `GET` busca, `POST` cria, `PUT`/`PATCH` atualiza, `DELETE` apaga.",
          "Headers: informações extras, como o tipo de conteúdo e a autenticação.",
          "Query parameters: filtros na URL, ex.: `?cidade=SP&limite=10`.",
          "Body: os dados enviados (normalmente JSON), usado em POST, PUT e PATCH.",
        ],
      },
      "A resposta vem com um status code: `2xx` deu certo (200 ok, 201 criado), `4xx` o erro foi no pedido (400 dados inválidos, 401 sem autenticação, 403 sem permissão, 404 não encontrado, 429 muitas requisições) e `5xx` o erro foi no servidor da API.",
      "Autenticação: a maioria das APIs pede uma chave (API key) ou um token (Bearer token) no header, ou usa OAuth2 (o 'Entrar com Google'). No N8N, guarde isso em Credentials: elas ficam criptografadas e não aparecem quando você compartilha o workflow. Nunca cole uma chave direto num campo de texto.",
      "Atalho: na documentação da maioria das APIs existe um exemplo em cURL. No HTTP Request, use 'Import cURL' para preencher tudo automaticamente.",
    ],
    exercises: [
      {
        id: "4.1",
        type: "choice",
        title: "Qual método?",
        statement: [
          "Você quer cadastrar um cliente novo no sistema da barbearia pela API. Qual método HTTP você usa?",
        ],
        help: ["Pense: você vai buscar, criar, atualizar ou apagar?"],
        options: [
          {
            text: "GET",
            feedback: "GET só busca dados. Ele não deve criar nada.",
          },
          {
            text: "DELETE",
            feedback: "DELETE apaga. É o contrário do que você quer.",
          },
          {
            text: "POST",
            feedback:
              "Isso. POST cria um recurso novo, enviando os dados do cliente no body em JSON.",
          },
          {
            text: "PATCH",
            feedback:
              "PATCH atualiza parte de um registro que já existe. Para criar, é POST.",
          },
        ],
        answer: 2,
        tip: "Sempre leia a documentação da API: algumas usam métodos de forma diferente do padrão. A documentação manda mais que a teoria.",
      },
      {
        id: "4.2",
        type: "choice",
        title: "Erro 429",
        statement: [
          "Seu workflow envia mensagens para 300 clientes e, no meio do caminho, a API começa a responder com status 429. O que isso significa e o que fazer?",
        ],
        help: ["É um erro 4xx, então o problema está no jeito que você está pedindo."],
        options: [
          {
            text: "A API caiu. Só resta esperar ela voltar.",
            feedback:
              "Quando a API cai, o erro é 5xx (500, 502, 503). O 429 é outra coisa.",
          },
          {
            text: "Sua chave de API está errada. Gere uma nova.",
            feedback:
              "Chave errada dá 401 ou 403. E as primeiras mensagens funcionaram, então a chave está certa.",
          },
          {
            text: "Você fez requisições demais em pouco tempo. Envie em lotes com pausa entre eles e ative Retry On Fail.",
            feedback:
              "Exato. 429 é 'Too Many Requests'. Use Loop Over Items com Wait ou o Batching do HTTP Request, e o Retry On Fail com um tempo de espera.",
          },
          {
            text: "Os dados do cliente estão inválidos.",
            feedback: "Dados inválidos normalmente dão 400 ou 422.",
          },
        ],
        answer: 2,
        tip: "Leia na documentação qual é o limite da API (rate limit) antes de montar o fluxo, e não depois que o erro aparece em produção.",
      },
      {
        id: "4.3",
        type: "choice",
        title: "Onde fica a chave?",
        statement: [
          "A API de um sistema de estoque pede a chave no header `X-API-Key`. Qual é a forma correta de configurar no N8N?",
        ],
        help: ["Pense no que acontece quando você exporta ou compartilha o workflow."],
        options: [
          {
            text: "Colar a chave direto no campo de header do HTTP Request",
            feedback:
              "Funciona, mas a chave fica visível no workflow e vai junto se você exportar ou mostrar a tela para alguém.",
          },
          {
            text: "Colocar a chave na URL, como ?key=...",
            feedback:
              "Chaves na URL acabam aparecendo em logs e históricos. Evite sempre que a API permitir outra forma.",
          },
          {
            text: "Criar uma credencial do tipo Header Auth com o nome X-API-Key e usar no HTTP Request",
            feedback:
              "Isso. A credencial fica criptografada, pode ser reaproveitada em vários nós e não vai junto ao exportar o workflow.",
          },
          {
            text: "Guardar a chave num Edit Fields no começo do fluxo",
            feedback:
              "A chave continuaria visível nos dados da execução e no workflow exportado.",
          },
        ],
        answer: 2,
        tip: "Dê nomes claros às credenciais, com cliente e ambiente: 'Barbearia - Estoque API (produção)'. Quando você tiver 10 clientes, vai agradecer.",
      },
      {
        id: "4.4",
        type: "fill",
        title: "Consulta de CEP",
        statement: [
          "Para consultar um CEP na API ViaCEP, você chama `https://viacep.com.br/ws/01001000/json/` e só recebe dados, sem criar nada. Qual método HTTP usar?",
        ],
        help: ["É o método usado para buscar dados."],
        placeholder: "Método",
        accepted: ["get"],
        wrongFeedback: "Não. Você só está buscando dados, sem criar nem alterar nada.",
        rightFeedback: "Isso, GET. É o método padrão do HTTP Request.",
        tip: "APIs públicas e gratuitas como ViaCEP, BrasilAPI e AwesomeAPI são ótimas para treinar e também úteis em projetos reais (validar CEP, CNPJ, cotação).",
      },
      {
        id: "4.5",
        type: "practice",
        title: "Endereço pelo CEP",
        statement: [
          "No cadastro do petshop, o cliente informa só o CEP. Monte um fluxo que completa o endereço e trata CEP inexistente.",
        ],
        steps: [
          "Crie o workflow `04 - Endereço pelo CEP` com Manual Trigger.",
          "Adicione um Edit Fields com o campo `cep` = `01001000`.",
          "Adicione um HTTP Request, método GET, URL em modo Expression: `https://viacep.com.br/ws/{{ $json.cep }}/json/`.",
          "Adicione um IF que verifica se o campo `erro` existe (operador 'exists'). Se existir, o CEP não foi encontrado.",
          "No caminho false (CEP válido), use um Edit Fields para criar `endereco_completo`: `{{ $json.logradouro }}, {{ $json.bairro }} - {{ $json.localidade }}/{{ $json.uf }}`.",
          "Teste com o CEP `01001000` e depois com `99999999`.",
        ],
        help: [
          "Quando o CEP não existe, a ViaCEP responde algo como:",
          { code: '{\n  "erro": "true"\n}' },
          "Por isso o IF testa se o campo `erro` existe, em vez de testar o valor.",
        ],
        checklist: [
          "O HTTP Request usa expressão para montar a URL",
          "O CEP 01001000 gerou o endereco_completo",
          "O CEP 99999999 foi para o caminho de erro",
          "Os nós têm nomes claros",
        ],
        tip: "Antes de chamar a API, limpe o CEP: o cliente pode digitar '01001-000' ou ' 01001000 '. Uma expressão como `{{ $json.cep.replace(/\\D/g, '') }}` remove tudo que não for número. Validar a entrada evita metade dos erros.",
      },
    ],
  },
  {
    id: 5,
    title: "Webhooks e formulários",
    time: "2h",
    summary:
      "Fazer outros sistemas (sites, apps, formulários) dispararem seus workflows.",
    skills: [
      "Criar e testar webhooks",
      "Diferenciar URL de teste e produção",
      "Responder com Respond to Webhook",
      "Criar formulários com N8N Form",
      "Testar com cURL",
    ],
    lesson: [
      "Webhook é uma URL que o N8N cria para o seu workflow. Quando outro sistema faz uma requisição (normalmente POST) nessa URL, o workflow roda com os dados recebidos. É assim que o formulário do site, o sistema de pagamento ou um CRM avisam o N8N que algo aconteceu.",
      "Todo webhook tem duas URLs:",
      {
        list: [
          "Test URL (`/webhook-test/...`): só funciona enquanto você clica em 'Listen for test event' no editor. Serve para montar o fluxo.",
          "Production URL (`/webhook/...`): funciona o tempo todo, desde que o workflow esteja ativado (publicado). É essa que vai para o site do cliente.",
        ],
      },
      "Os dados chegam em partes: o JSON enviado fica em `$json.body`, os parâmetros da URL em `$json.query` e os headers em `$json.headers`.",
      "Por padrão o webhook responde assim que recebe. Para devolver uma resposta personalizada (ex.: o número do protocolo ou um erro de validação), configure o webhook para responder com o nó `Respond to Webhook` e coloque esse nó no fim do fluxo.",
      "O trigger `On form submission` (N8N Form) cria um formulário pronto, hospedado pelo próprio N8N, sem precisar de site. Ótimo para agendamentos e cadastros simples.",
    ],
    exercises: [
      {
        id: "5.1",
        type: "choice",
        title: "Funcionou no teste, falhou à noite",
        statement: [
          "Você montou um webhook, testou e funcionou. Colocou a URL no site do cliente, mas à noite os formulários enviados não chegaram ao N8N. Qual é a causa mais provável?",
        ],
        help: ["Lembre das duas URLs do webhook e de quando cada uma funciona."],
        options: [
          {
            text: "O site do cliente está fora do ar",
            feedback:
              "Pode acontecer, mas o cenário clássico aqui é outro: o fluxo só funcionava enquanto você estava testando.",
          },
          {
            text: "Foi usada a Test URL no site, ou o workflow não foi ativado",
            feedback:
              "Exato. A Test URL só escuta enquanto você clica em 'Listen'. No site vai a Production URL, com o workflow ativado.",
          },
          {
            text: "O N8N não aceita requisições à noite",
            feedback: "O N8N funciona 24 horas. O problema está na configuração.",
          },
          {
            text: "Faltou um nó Wait no começo do fluxo",
            feedback: "O Wait não tem relação com receber requisições.",
          },
        ],
        answer: 1,
        tip: "Antes de entregar, faça sempre um teste final pela Production URL, com o workflow ativado e o editor fechado. É o teste que simula a vida real.",
      },
      {
        id: "5.2",
        type: "fill",
        title: "Lendo o que chegou",
        statement: [
          "O site da loja de carros fez um POST no seu webhook com este JSON:",
          { code: '{\n  "nome": "Carlos",\n  "carro": "Onix 2022"\n}' },
          "No nó seguinte ao Webhook, qual expressão pega o carro?",
        ],
        help: ["O JSON enviado não fica direto em `$json`: ele fica dentro de uma parte específica da requisição."],
        placeholder: "{{ ... }}",
        accepted: ["$json.body.carro", '$json["body"]["carro"]', '$json.body["carro"]'],
        wrongFeedback:
          "Ainda não. O JSON enviado no POST chega dentro de `body`.",
        rightFeedback: "Correto: `{{ $json.body.carro }}`.",
        tip: "Logo depois do Webhook, coloque um Edit Fields que copia os campos de body para nomes limpos (nome, carro...). O resto do fluxo fica independente do formato de entrada: se o site mudar, você ajusta só um nó.",
      },
      {
        id: "5.3",
        type: "choice",
        title: "Resposta personalizada",
        statement: [
          "O site precisa mostrar ao cliente o número do protocolo gerado pelo workflow, logo depois do envio. O que você usa?",
        ],
        help: ["O site está esperando uma resposta do webhook."],
        options: [
          {
            text: "Configurar o Webhook para responder com o nó Respond to Webhook e colocar esse nó no fim, devolvendo o protocolo",
            feedback:
              "Isso. O site recebe exatamente o JSON que você montar, por exemplo { \"protocolo\": \"A123\" }.",
          },
          {
            text: "Enviar um e-mail com o protocolo",
            feedback:
              "Pode ser um complemento, mas o site não fica sabendo do protocolo.",
          },
          {
            text: "Deixar o Webhook responder 'Immediately'",
            feedback:
              "Assim ele responde antes do protocolo existir, só com uma mensagem padrão.",
          },
          {
            text: "Salvar o protocolo numa planilha",
            feedback: "O site não lê a planilha. Ele precisa da resposta da requisição.",
          },
        ],
        answer: 0,
        tip: "Use também o Respond to Webhook para responder com erro (status 400 e uma mensagem clara) quando faltar algum dado. Quem integra com você vai entender o problema na hora.",
      },
      {
        id: "5.4",
        type: "practice",
        title: "Formulário de banho e tosa",
        statement: [
          "Crie um formulário de agendamento para o petshop, usando o próprio N8N.",
        ],
        steps: [
          "Crie o workflow `05 - Agendamento banho e tosa` com o trigger `On form submission`.",
          "Título do formulário: `Agende o banho e tosa`. Campos: Nome (texto, obrigatório), Telefone (texto, obrigatório), Nome do pet (texto), Porte (dropdown: pequeno, médio, grande) e Data (data).",
          "Escreva uma mensagem de conclusão amigável no próprio formulário.",
          "Adicione um Edit Fields `Padronizar dados` com nomes simples: `nome`, `telefone`, `pet`, `porte`, `data`.",
          "Abra a URL de teste do formulário, preencha e confira o resultado no N8N.",
        ],
        help: [
          "Os campos do formulário chegam com o nome do rótulo, por exemplo `$json['Nome do pet']`. Por isso vale padronizar logo no segundo nó.",
        ],
        checklist: [
          "O formulário tem os 5 campos, com os obrigatórios marcados",
          "Preenchi e os dados chegaram ao N8N",
          "O Edit Fields deixou os campos com nomes simples",
          "Existe uma mensagem de conclusão para o cliente",
        ],
        tip: "Guarde este workflow: no Dia 6 ele vai salvar os agendamentos numa planilha e avisar o dono do petshop.",
      },
      {
        id: "5.5",
        type: "practice",
        title: "Webhook testado com cURL",
        statement: [
          "Receba um lead pelo webhook, como se viesse do site da loja de carros, e responda com uma mensagem personalizada.",
        ],
        steps: [
          "Crie o workflow `05 - Receber lead` com um Webhook, método POST, path `lead`.",
          "Em Respond, escolha 'Using Respond to Webhook Node'.",
          "Adicione um Edit Fields que cria `nome` e `carro` a partir de `body`.",
          "Adicione um Respond to Webhook que responde em JSON: `{ \"mensagem\": \"Olá {{ $json.nome }}, recebemos seu interesse no {{ $json.carro }}!\" }`.",
          "Clique em 'Listen for test event' e envie a requisição da Ajuda pelo terminal.",
        ],
        help: [
          "No terminal (PowerShell ou Git Bash), troque a URL pela sua Test URL:",
          {
            code: 'curl -X POST "SUA_TEST_URL" -H "Content-Type: application/json" -d "{\\"nome\\": \\"Carlos\\", \\"carro\\": \\"Onix 2022\\"}"',
          },
          "No PowerShell, se o curl reclamar, use `curl.exe` no lugar de `curl`.",
        ],
        checklist: [
          "O webhook recebeu o POST",
          "O terminal mostrou a mensagem personalizada com nome e carro",
          "Entendi a diferença entre Test URL e Production URL",
        ],
        tip: "Ferramentas como Postman ou Insomnia facilitam testar APIs e webhooks com interface visual. Vale instalar uma delas e salvar as requisições de teste de cada projeto.",
      },
    ],
  },
  {
    id: 6,
    title: "Integrações do dia a dia",
    time: "2h30",
    summary:
      "Google Sheets, Gmail, Google Calendar, Telegram e WhatsApp: os apps que pequenas empresas usam.",
    skills: [
      "Ler e gravar no Google Sheets",
      "Enviar e-mails pelo Gmail",
      "Criar eventos no Google Calendar",
      "Criar bots no Telegram",
      "Entender a API oficial do WhatsApp",
    ],
    lesson: [
      "Pequenas empresas vivem de planilha, e-mail, agenda e WhatsApp. Saber integrar bem esses apps já resolve a maioria dos pedidos de clientes.",
      {
        list: [
          "Google Sheets: `Append Row` adiciona linha, `Append or Update Row` adiciona ou atualiza (evita duplicados), `Get Row(s)` busca, `Update Row` atualiza. A conexão é feita com uma credencial OAuth2 do Google.",
          "Gmail: envia, lê e marca e-mails. Ótimo para avisos internos e confirmações.",
          "Google Calendar: cria, busca e atualiza eventos. Base de qualquer sistema de agendamento.",
          "Telegram: bots são criados em minutos pelo @BotFather. É o canal mais fácil para treinar e para alertas internos (avisar o dono, avisar você de erros).",
          "WhatsApp: o canal mais usado no Brasil. A forma oficial é a WhatsApp Business Cloud API da Meta (nó WhatsApp Business Cloud). Exige uma conta Business verificada e, para iniciar conversa ou responder depois de 24 horas, mensagens de modelo (templates) aprovadas.",
        ],
      },
      "Sobre WhatsApp: existem APIs não oficiais que simulam o WhatsApp Web. São mais fáceis de configurar, mas podem ter o número bloqueado e ferem os termos do WhatsApp. Para clientes reais, prefira a API oficial ou explique o risco por escrito.",
      "Datas: o Google Calendar espera datas no formato ISO, como `2026-12-20T14:30:00`. No N8N, a biblioteca Luxon ajuda: `{{ DateTime.fromISO($json.inicio).plus({ minutes: 30 }).toISO() }}` soma 30 minutos.",
    ],
    exercises: [
      {
        id: "6.1",
        type: "choice",
        title: "Sem leads duplicados",
        statement: [
          "Os leads de um site vão para uma planilha. Às vezes a mesma pessoa envia o formulário duas vezes e aparece em duas linhas. Qual operação do Google Sheets resolve, usando o telefone como referência?",
        ],
        help: ["Você quer adicionar se for novo e atualizar se já existir."],
        options: [
          {
            text: "Append Row",
            feedback: "Append Row sempre adiciona uma linha nova, criando o duplicado.",
          },
          {
            text: "Get Row(s)",
            feedback: "Só busca. Sozinho não grava nada.",
          },
          {
            text: "Append or Update Row, com a coluna telefone como chave",
            feedback:
              "Isso. Se o telefone já existir, a linha é atualizada. Se não existir, uma linha nova é criada.",
          },
          {
            text: "Delete Rows antes de cada Append",
            feedback: "Arriscado: você pode apagar dados que não devia.",
          },
        ],
        answer: 2,
        tip: "Padronize o telefone antes (só números, com DDD) para a comparação funcionar. '(11) 99999-0000' e '11999990000' são diferentes para a planilha.",
      },
      {
        id: "6.2",
        type: "choice",
        title: "WhatsApp oficial e a janela de 24 horas",
        statement: [
          "Pela API oficial do WhatsApp, você quer mandar um lembrete para um cliente que não conversa com a empresa há uma semana. O que é necessário?",
        ],
        help: ["A Meta controla mensagens que a empresa inicia fora da janela de atendimento."],
        options: [
          {
            text: "Nada, basta enviar uma mensagem de texto comum",
            feedback:
              "Texto livre só é permitido dentro de 24 horas da última mensagem do cliente.",
          },
          {
            text: "Usar uma mensagem de modelo (template) aprovada pela Meta",
            feedback:
              "Exato. Fora da janela de 24 horas, a empresa só pode iniciar conversa com templates aprovados, como 'Olá {{1}}, seu horário é amanhã às {{2}}'.",
          },
          {
            text: "Pedir ao cliente para salvar o número",
            feedback: "Salvar o contato não libera mensagens livres pela API.",
          },
          {
            text: "Usar o Gmail no lugar",
            feedback: "É outro canal. A pergunta é sobre o WhatsApp.",
          },
        ],
        answer: 1,
        tip: "Ao vender um projeto com WhatsApp, inclua no cronograma o tempo de aprovação da conta e dos templates pela Meta. Isso pode levar dias e não depende de você.",
      },
      {
        id: "6.3",
        type: "fill",
        title: "Criando um bot",
        statement: [
          "No Telegram, qual é o nome do bot oficial que cria novos bots e entrega o token? (sem o @)",
        ],
        help: ["É o 'pai' dos bots."],
        placeholder: "Nome do bot",
        accepted: ["botfather", "@botfather", "bot father"],
        wrongFeedback: "Não é esse. Procure o bot oficial chamado 'pai dos bots'.",
        rightFeedback:
          "Isso, BotFather. Use o comando /newbot, escolha o nome e guarde o token numa credencial do Telegram no N8N.",
        tip: "Crie um bot só seu para alertas: erros de workflows, novos clientes e relatórios. Vai ser útil em todos os próximos dias.",
      },
      {
        id: "6.4",
        type: "practice",
        title: "Agendamento salvo e avisado",
        statement: [
          "Continue o formulário do petshop (exercício 5.4): salve cada agendamento numa planilha e avise o dono.",
        ],
        steps: [
          "Crie uma planilha no Google Sheets `Petshop - Agendamentos` com as colunas: nome, telefone, pet, porte, data, criado_em.",
          "No workflow do Dia 5, depois do Edit Fields, adicione o Google Sheets com `Append Row` e mapeie as colunas.",
          "Em `criado_em`, use `{{ $now.toFormat('dd/MM/yyyy HH:mm') }}`.",
          "Crie um bot no Telegram pelo @BotFather e uma credencial do Telegram no N8N.",
          "Adicione o nó Telegram `Send Message` avisando: 'Novo agendamento: {{ $json.pet }} ({{ $json.porte }}) em {{ $json.data }}'.",
          "Preencha o formulário e confira a planilha e o Telegram.",
        ],
        help: [
          "Para descobrir o seu Chat ID: mande uma mensagem para o seu bot e use um nó `Telegram Trigger` em teste para ver o `chat.id` que chega, ou use o bot @userinfobot.",
        ],
        checklist: [
          "A linha apareceu na planilha com todas as colunas",
          "criado_em está no formato brasileiro",
          "A mensagem chegou no Telegram",
          "A credencial do Google e a do Telegram estão com nomes claros",
        ],
        tip: "Planilhas são ótimas para o cliente ver os dados, mas não para fluxos com muito volume. No Dia 7 você vai ver quando migrar para um banco de dados.",
      },
      {
        id: "6.5",
        type: "practice",
        title: "Evento na agenda",
        statement: [
          "Crie um evento no Google Calendar com duração calculada, como faria uma barbearia.",
        ],
        steps: [
          "Crie o workflow `06 - Evento na agenda` com Manual Trigger.",
          "Adicione um Edit Fields com `cliente` = `João`, `servico` = `Corte`, `inicio` = `2026-12-20T14:00:00` e `duracao_min` = 30 (Number).",
          "Adicione o Google Calendar, operação `Create`, com Start = `{{ $json.inicio }}` e End = `{{ DateTime.fromISO($json.inicio).plus({ minutes: $json.duracao_min }).toISO() }}`.",
          "No resumo (Summary) do evento, use: `{{ $json.servico }} - {{ $json.cliente }}`.",
          "Execute e confira o evento na sua agenda.",
        ],
        help: [
          "Se o horário aparecer errado na agenda (ex.: 3 horas de diferença), confira o fuso horário do workflow em Settings > Timezone e escolha America/Sao_Paulo.",
        ],
        checklist: [
          "O evento foi criado na data e hora certas",
          "O fim foi calculado com a duração, sem digitar à mão",
          "O título do evento tem serviço e cliente",
        ],
        tip: "Fuso horário é uma das maiores fontes de bugs em agendamentos. Configure o timezone em todo workflow que lida com datas, e não confie no padrão do servidor.",
      },
    ],
  },
  {
    id: 7,
    title: "Banco de dados",
    time: "2h30",
    summary:
      "Guardar dados com segurança e volume: quando trocar a planilha por um banco de dados.",
    skills: [
      "Escolher entre planilha e banco",
      "Modelar tabelas simples",
      "Fazer CRUD no Postgres",
      "Evitar SQL injection",
      "Usar upsert para evitar duplicados",
    ],
    lesson: [
      "Planilha é ótima quando o volume é pequeno e o cliente quer ver e editar os dados. Mas ela fica lenta, aceita qualquer coisa digitada, quebra quando alguém muda uma coluna e tem limite de chamadas na API do Google.",
      "Banco de dados (como Postgres) aguenta muito volume, garante regras (campo obrigatório, telefone único), permite relacionar tabelas (clientes, veículos, leads) e é rápido. Para estudar e para pequenos clientes, o Supabase oferece Postgres hospedado com plano grátis.",
      "Operações básicas (CRUD): Create (Insert), Read (Select), Update e Delete. O nó Postgres do N8N tem todas elas e também `Upsert` (insere ou atualiza) e `Execute Query` (SQL livre).",
      "Segurança: nunca monte SQL juntando texto do usuário, como `WHERE telefone = '{{ $json.telefone }}'`. Alguém pode enviar um texto malicioso e apagar sua tabela (SQL injection). Use parâmetros: `WHERE telefone = $1`, e passe o valor no campo Query Parameters.",
      {
        code: "create table leads (\n  id bigint generated always as identity primary key,\n  nome text not null,\n  telefone text not null unique,\n  interesse text,\n  status text default 'novo',\n  created_at timestamptz default now()\n);",
      },
      "O N8N também tem Data Tables, tabelas simples dentro do próprio N8N. Servem para guardar pequenos estados (ex.: o último ID processado), mas para dados do negócio do cliente, prefira um banco de verdade.",
    ],
    exercises: [
      {
        id: "7.1",
        type: "choice",
        title: "Hora de migrar?",
        statement: [
          "Em qual situação faz mais sentido trocar a planilha por um banco de dados?",
        ],
        help: ["Pense em volume, regras e vários processos usando os mesmos dados."],
        options: [
          {
            text: "Uma barbearia com 20 agendamentos por semana que o dono confere na planilha",
            feedback:
              "Aqui a planilha atende bem, e o dono gosta de ver os dados. Não complique sem motivo.",
          },
          {
            text: "Uma loja de carros com milhares de leads, vários fluxos gravando ao mesmo tempo e necessidade de telefone único",
            feedback:
              "Isso. Volume alto, gravações simultâneas e regras de unicidade são exatamente onde a planilha falha e o banco brilha.",
          },
          {
            text: "Uma lista de 10 produtos que muda uma vez por mês",
            feedback: "Volume pequeno e pouca mudança: planilha resolve.",
          },
          {
            text: "Sempre: planilha nunca deve ser usada",
            feedback:
              "Não é verdade. Planilha é ótima em muitos casos. Escolha a ferramenta pelo problema.",
          },
        ],
        answer: 1,
        tip: "Uma combinação comum: o banco é a fonte da verdade e um workflow agendado copia um resumo para uma planilha que o cliente consulta. Cada ferramenta no que faz de melhor.",
      },
      {
        id: "7.2",
        type: "choice",
        title: "Consulta segura",
        statement: [
          "Qual destas consultas no nó Postgres é segura contra SQL injection?",
        ],
        help: ["Procure a que não junta o texto do usuário direto no SQL."],
        options: [
          {
            text: "SELECT * FROM clientes WHERE telefone = '{{ $json.telefone }}'",
            feedback:
              "Perigoso: o texto do usuário entra direto no SQL. Um valor malicioso pode alterar a consulta.",
          },
          {
            text: "SELECT * FROM clientes WHERE telefone = $1, com o telefone em Query Parameters",
            feedback:
              "Isso. O banco trata o parâmetro só como valor, nunca como comando.",
          },
          {
            text: "SELECT * FROM clientes WHERE telefone = {{ $json.telefone }}",
            feedback:
              "Também junta o valor direto no SQL, e ainda sem aspas. Inseguro e propenso a erros.",
          },
          {
            text: "Qualquer uma, o N8N protege automaticamente",
            feedback:
              "Não. Em Execute Query, a proteção depende de você usar parâmetros.",
          },
        ],
        answer: 1,
        tip: "Sempre que possível, use as operações prontas do nó (Insert, Select, Update, Upsert): elas já usam parâmetros por baixo. Deixe o Execute Query para consultas que as operações prontas não cobrem.",
      },
      {
        id: "7.3",
        type: "fill",
        title: "Inserir ou atualizar",
        statement: [
          "Como se chama a operação que insere o registro se ele não existe e atualiza se já existe? (uma palavra, em inglês)",
        ],
        help: ["É a junção de update e insert."],
        placeholder: "Operação",
        accepted: ["upsert"],
        wrongFeedback: "Não. Junte as palavras update e insert.",
        rightFeedback:
          "Isso, upsert. No Postgres ele usa uma coluna única (como telefone) para saber se o registro já existe.",
        tip: "Upsert deixa o fluxo idempotente: se ele rodar duas vezes com o mesmo dado, não cria duplicado. Você vai ver esse conceito com calma no Dia 10.",
      },
      {
        id: "7.4",
        type: "practice",
        title: "Leads no Postgres",
        statement: [
          "Salve os leads da loja de carros num banco Postgres (Supabase) sem duplicar.",
        ],
        steps: [
          "Crie uma conta e um projeto no Supabase.",
          "No SQL Editor do Supabase, crie a tabela `leads` com o SQL da explicação deste dia.",
          "No N8N, crie uma credencial Postgres com os dados de conexão do Supabase (veja a Ajuda).",
          "Crie o workflow `07 - Salvar lead`: Webhook POST `novo-lead` → Edit Fields (nome, telefone, interesse a partir de body) → Postgres `Insert or Update` (Upsert) na tabela leads, com a coluna de comparação `telefone`.",
          "Envie o mesmo lead duas vezes pelo cURL, mudando só o interesse.",
          "No Supabase, confira que existe uma linha só, com o interesse atualizado.",
        ],
        help: [
          "No Supabase, clique em 'Connect' no topo do projeto para ver host, porta, banco, usuário e senha. Use os dados do 'Session pooler' se a conexão direta falhar.",
          "Exemplo de requisição:",
          {
            code: 'curl -X POST "SUA_TEST_URL" -H "Content-Type: application/json" -d "{\\"nome\\": \\"Marina\\", \\"telefone\\": \\"11988887777\\", \\"interesse\\": \\"seminovo\\"}"',
          },
        ],
        checklist: [
          "A tabela leads tem telefone como único (unique)",
          "A credencial do Postgres foi criada e testada",
          "Enviando duas vezes, ficou só uma linha no banco",
          "O interesse foi atualizado na segunda chamada",
        ],
        tip: "Guarde a senha do banco num gerenciador de senhas. E nunca compartilhe a 'service role key' do Supabase: ela ignora todas as regras de segurança do banco.",
      },
    ],
  },
];
