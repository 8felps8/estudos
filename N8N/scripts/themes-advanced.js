/*
  Conteúdo do caminho: dias 8 a 15.
  Mesmo formato do arquivo themes-basic.js.
*/

COURSE_THEMES.push(
  {
    id: 8,
    title: "Code node",
    time: "2h",
    summary:
      "Usar JavaScript dentro do N8N quando os nós prontos não resolvem.",
    skills: [
      "Escolher entre Code e nós prontos",
      "Usar $input e $json",
      "Retornar items corretamente",
      "Transformar e ordenar listas",
      "Formatar valores em reais",
    ],
    lesson: [
      "O nó Code roda JavaScript (ou Python) dentro do workflow. Ele é poderoso, mas tem um custo: o cliente e outras pessoas têm mais dificuldade de entender e manter. Regra: use nós prontos quando eles resolvem, e Code quando a lógica ficaria confusa com muitos nós.",
      "O Code tem dois modos:",
      {
        list: [
          "`Run Once for All Items`: roda uma vez e recebe todos os items em `$input.all()`. Bom para somar, ordenar, agrupar e remover duplicados.",
          "`Run Once for Each Item`: roda uma vez por item, que fica em `$json`. Bom para transformar cada item separadamente.",
        ],
      },
      "O retorno precisa ser uma lista de items, cada um com os dados dentro de `json`:",
      {
        code: "// Modo Run Once for All Items\nconst carros = $input.all().map((item) => item.json);\n\nconst baratos = carros\n  .filter((carro) => carro.preco < 80000)\n  .sort((a, b) => a.preco - b.preco);\n\nreturn baratos.map((carro) => ({ json: carro }));",
      },
      "Use `console.log()` para depurar: a saída aparece no console do navegador (F12) durante os testes.",
    ],
    exercises: [
      {
        id: "8.1",
        type: "choice",
        title: "Code ou nó pronto?",
        statement: [
          "Você precisa renomear o campo `tel` para `telefone` em todos os items. Qual a melhor escolha?",
        ],
        help: ["Pense em quem vai dar manutenção depois."],
        options: [
          {
            text: "Code node com um map() que renomeia o campo",
            feedback:
              "Funciona, mas é complexidade desnecessária para algo que um nó pronto faz de forma visual.",
          },
          {
            text: "Edit Fields (Set)",
            feedback:
              "Isso. Visual, simples e qualquer pessoa entende olhando o workflow.",
          },
          {
            text: "HTTP Request",
            feedback: "Não há API envolvida aqui.",
          },
          {
            text: "Merge",
            feedback: "O Merge junta fluxos, não renomeia campos.",
          },
        ],
        answer: 1,
        tip: "Quando usar Code, escreva no começo do código um comentário curto dizendo o que ele faz. E renomeie o nó com a ação: 'Remover leads duplicados'.",
      },
      {
        id: "8.2",
        type: "choice",
        title: "O erro no retorno",
        statement: [
          "Este código está no modo Run Once for All Items e dá erro. Por quê?",
          {
            code: "const total = $input.all().length;\nreturn { total: total };",
          },
        ],
        help: ["Releia o formato de retorno na explicação do dia."],
        options: [
          {
            text: "$input.all() não existe neste modo",
            feedback: "Existe sim: é justamente o jeito de pegar todos os items nesse modo.",
          },
          {
            text: "O retorno precisa ser uma lista de items: return [{ json: { total } }]",
            feedback:
              "Exato. O N8N espera uma lista de items, cada um com os dados dentro de json.",
          },
          {
            text: "Falta um console.log antes do return",
            feedback: "console.log é só para depurar, não é obrigatório.",
          },
          {
            text: "Não é permitido usar const no Code node",
            feedback: "É permitido e recomendado.",
          },
        ],
        answer: 1,
        tip: "Na dúvida sobre o formato, olhe o output de um nó anterior no modo JSON: você vai ver a lista de objetos que o Code precisa devolver.",
      },
      {
        id: "8.3",
        type: "fill",
        title: "Todos os items",
        statement: [
          "No modo Run Once for All Items, qual expressão devolve a lista com todos os items de entrada?",
        ],
        help: ["Começa com $input e termina com parênteses."],
        placeholder: "$input...",
        accepted: ["$input.all()"],
        wrongFeedback: "Não. Use o objeto $input e o método que pega 'todos'.",
        rightFeedback:
          "Isso: `$input.all()`. Cada item tem os dados em `item.json`.",
        tip: "Também existem `$input.first()` e `$input.last()`. E no modo Each Item, `$json` é o atalho para os dados do item atual.",
      },
      {
        id: "8.4",
        type: "practice",
        title: "Vitrine de seminovos",
        statement: [
          "A loja de carros quer uma lista dos seminovos com menos de 50 mil km, do mais barato para o mais caro, com o preço formatado em reais.",
        ],
        steps: [
          "Crie o workflow `08 - Vitrine de seminovos` com Manual Trigger.",
          "Adicione um Edit Fields com o campo `carros` (Array) usando a lista da Ajuda, e depois um Split Out em `carros`.",
          "Adicione um Code node (Run Once for All Items) que filtra `km < 50000` e ordena por `preco`.",
          "No mesmo código, crie o campo `preco_formatado` usando `new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(preco)`.",
          "Retorne no formato correto e confira o resultado.",
        ],
        help: [
          "Lista de carros:",
          {
            code: '[\n  { "modelo": "Onix LT", "ano": 2022, "km": 32000, "preco": 79900 },\n  { "modelo": "HB20 Sense", "ano": 2020, "km": 61000, "preco": 62500 },\n  { "modelo": "Polo Track", "ano": 2023, "km": 18000, "preco": 84900 },\n  { "modelo": "Argo Drive", "ano": 2021, "km": 45000, "preco": 69900 },\n  { "modelo": "Kwid Zen", "ano": 2019, "km": 70000, "preco": 42900 }\n]',
          },
          "Estrutura do código:",
          {
            code: "const formatar = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });\n\nconst carros = $input.all().map((item) => item.json);\n\n// filtre, ordene e crie o campo preco_formatado aqui\n\nreturn resultado.map((carro) => ({ json: carro }));",
          },
        ],
        checklist: [
          "Saíram 3 carros: Argo, Onix e Polo, nessa ordem",
          "O preco_formatado aparece como R$ 69.900,00",
          "O retorno está no formato [{ json: ... }]",
          "O nó Code tem um nome que explica o que faz",
        ],
        tip: "Mantenha o preço original como número e crie o formatado como um campo à parte. Número serve para cálculos e filtros. Texto formatado serve só para mostrar ao cliente.",
      },
    ],
  },
  {
    id: 9,
    title: "Rotinas agendadas",
    time: "2h",
    summary:
      "Workflows que rodam sozinhos em horários definidos: lembretes, relatórios e limpezas.",
    skills: [
      "Usar o Schedule Trigger",
      "Escrever expressões cron",
      "Configurar fuso horário",
      "Calcular datas com Luxon",
      "Evitar envios duplicados",
    ],
    lesson: [
      "O `Schedule Trigger` roda o workflow sozinho: a cada X minutos, todo dia num horário ou com uma expressão cron. É a base de lembretes, relatórios e rotinas de manutenção.",
      "Expressão cron tem 5 partes: minuto, hora, dia do mês, mês e dia da semana.",
      {
        list: [
          "`0 9 * * *`: todo dia às 9h00.",
          "`30 18 * * 1-5`: de segunda a sexta às 18h30.",
          "`0 8 * * 1`: toda segunda às 8h00.",
        ],
      },
      "Fuso horário: o servidor pode estar em outro fuso. Em Settings do workflow, defina Timezone = America/Sao_Paulo. Se você hospeda o N8N, configure também a variável GENERIC_TIMEZONE (Dia 13).",
      "Datas com Luxon: `$now` é agora e `$today` é hoje à meia-noite. Exemplos: `{{ $today.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` (amanhã) e `{{ $now.minus({ hours: 2 }).toISO() }}` (duas horas atrás).",
      "Padrão importante: marque o que já foi processado. Se o lembrete foi enviado, grave `lembrete_enviado = true` e filtre por ele. Assim, se a rotina rodar de novo, ninguém recebe a mensagem duas vezes.",
    ],
    exercises: [
      {
        id: "9.1",
        type: "fill",
        title: "Todo dia às 9h",
        statement: [
          "Escreva a expressão cron para rodar todos os dias às 9h00.",
        ],
        help: ["Ordem: minuto, hora, dia do mês, mês, dia da semana. Use * para 'qualquer'."],
        placeholder: "* * * * *",
        keepSpaces: true,
        accepted: ["0 9 * * *", "00 9 * * *", "0 09 * * *", "00 09 * * *"],
        wrongFeedback:
          "Ainda não. Minuto 0, hora 9 e asterisco nos outros três campos.",
        rightFeedback: "Correto: `0 9 * * *`.",
        tip: "Use um site como crontab.guru para conferir expressões cron antes de colocar em produção. Ele explica em palavras quando a expressão vai rodar.",
      },
      {
        id: "9.2",
        type: "choice",
        title: "Lembrete na hora errada",
        statement: [
          "Você configurou o lembrete da barbearia para as 9h, mas os clientes estão recebendo às 6h. Qual é a causa mais provável?",
        ],
        help: ["A diferença é de exatamente 3 horas."],
        options: [
          {
            text: "A expressão cron está errada",
            feedback:
              "Se a expressão estivesse errada, o horário seria bem diferente, não exatamente 3 horas antes.",
          },
          {
            text: "O fuso horário do workflow ou do servidor não é America/Sao_Paulo",
            feedback:
              "Exato. Um servidor em UTC roda às 9h UTC, que são 6h em Brasília. Configure o timezone do workflow.",
          },
          {
            text: "A API do WhatsApp atrasou as mensagens",
            feedback: "Atrasos de API não 'adiantam' mensagens.",
          },
          {
            text: "O Schedule Trigger não funciona com horários fixos",
            feedback: "Funciona. O problema é o fuso.",
          },
        ],
        answer: 1,
        tip: "Inclua o timezone no seu checklist de entrega de todo projeto. É um erro silencioso: o fluxo funciona, só que na hora errada.",
      },
      {
        id: "9.3",
        type: "choice",
        title: "Sem lembrete repetido",
        statement: [
          "A rotina de lembretes falhou no meio e você precisou rodar de novo. Como garantir que quem já recebeu não receba outra vez?",
        ],
        help: ["O workflow precisa 'lembrar' o que já fez."],
        options: [
          {
            text: "Torcer para não falhar de novo",
            feedback: "Falhas vão acontecer. O fluxo precisa estar preparado.",
          },
          {
            text: "Depois de enviar cada lembrete, gravar lembrete_enviado = true e filtrar só os que estão false",
            feedback:
              "Isso. Cada envio fica registrado e a próxima execução ignora quem já recebeu.",
          },
          {
            text: "Apagar a planilha depois de enviar",
            feedback: "Você perderia os dados dos agendamentos.",
          },
          {
            text: "Rodar a rotina só uma vez por mês",
            feedback: "Não resolve e quebra o objetivo do lembrete diário.",
          },
        ],
        answer: 1,
        tip: "Grave a marcação logo depois de cada envio, e não só no fim do fluxo. Assim, se ele falhar no item 40, os 39 primeiros já estão marcados.",
      },
      {
        id: "9.4",
        type: "practice",
        title: "Lembrete da barbearia",
        statement: [
          "Monte a rotina que, todo dia às 18h, avisa os clientes com horário marcado no dia seguinte.",
        ],
        steps: [
          "Crie a planilha `Barbearia - Agenda` com as colunas: cliente, telefone, data (yyyy-MM-dd), hora, servico, lembrete_enviado. Preencha 3 linhas, duas com a data de amanhã.",
          "Crie o workflow `09 - Lembrete do dia seguinte` com Schedule Trigger (cron `0 18 * * *`) e timezone America/Sao_Paulo.",
          "Adicione o Google Sheets `Get Row(s)` e um Filter: `data` igual a `{{ $today.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` E `lembrete_enviado` diferente de `true`.",
          "Envie a mensagem pelo Telegram (para você, simulando o cliente): 'Olá {{ $json.cliente }}! Lembrete: {{ $json.servico }} amanhã às {{ $json.hora }}.'",
          "Depois do envio, use `Update Row` para gravar `lembrete_enviado` = true.",
          "Teste com o Manual Trigger ou 'Execute workflow' e rode duas vezes.",
        ],
        help: [
          "No Update Row, use a coluna `row_number` (que o Get Row(s) devolve) para dizer qual linha atualizar. Pegue-a do nó do Sheets: `{{ $('Get Row(s)').item.json.row_number }}`, ajustando o nome do nó.",
        ],
        checklist: [
          "Só os 2 agendamentos de amanhã geraram mensagem",
          "Na segunda execução, ninguém recebeu de novo",
          "O timezone do workflow está em America/Sao_Paulo",
          "lembrete_enviado foi atualizado na planilha",
        ],
        tip: "Para testar datas sem esperar o dia virar, crie um Edit Fields `Data de referência` no começo e use-o no filtro. Em produção, ele usa $today. Em teste, você coloca a data que quiser.",
      },
    ],
  },
  {
    id: 10,
    title: "Erros e robustez",
    time: "2h30",
    summary:
      "Preparar o workflow para falhas: tentar de novo, avisar, validar e não duplicar.",
    skills: [
      "Configurar Retry On Fail",
      "Tratar erros com Error Output",
      "Criar um workflow de alerta (Error Trigger)",
      "Validar dados de entrada",
      "Construir fluxos idempotentes",
    ],
    lesson: [
      "Em produção, tudo falha um dia: a API sai do ar, o cliente manda dado errado, o limite estoura. O que diferencia um profissional é o fluxo continuar confiável mesmo assim, e você saber do problema antes do cliente.",
      "Ferramentas do N8N (em Settings de cada nó):",
      {
        list: [
          "`Retry On Fail`: tenta de novo, com número de tentativas e tempo de espera. Ideal para falhas temporárias (503, timeout, 429).",
          "`On Error`: o que fazer quando o nó falha. `Stop Workflow` (padrão), `Continue` ou `Continue (using error output)`, que cria uma saída separada para os items com erro.",
        ],
      },
      "Workflow de erro: crie um workflow que começa com `Error Trigger` e manda um alerta (Telegram, e-mail) com o nome do workflow, o nó que falhou, a mensagem e o link da execução. Depois, em Settings de cada workflow de produção, escolha esse workflow em 'Error Workflow'.",
      "Valide cedo: logo depois do trigger, confira se os campos obrigatórios existem e estão no formato certo. Se não estiverem, pare com uma mensagem clara (nó `Stop and Error`) ou responda 400 no webhook.",
      "Idempotência: rodar o fluxo duas vezes com o mesmo dado não pode duplicar nada. Use upsert, IDs únicos e marcações de 'já processado'.",
      "Execuções: na aba Executions você vê cada execução, com os dados de cada nó. Configure para salvar as execuções com erro: é por elas que você investiga os problemas.",
    ],
    exercises: [
      {
        id: "10.1",
        type: "choice",
        title: "API instável",
        statement: [
          "A API de estoque da loja de carros às vezes responde 503 por alguns segundos e depois volta ao normal. O que configurar no HTTP Request?",
        ],
        help: ["É uma falha temporária."],
        options: [
          {
            text: "Retry On Fail com 3 tentativas e espera de alguns segundos",
            feedback:
              "Isso. A maioria das falhas temporárias se resolve na segunda ou terceira tentativa.",
          },
          {
            text: "On Error: Continue, ignorando o erro",
            feedback:
              "Ignorar faz o fluxo seguir sem os dados do estoque, o que pode gerar informação errada para o cliente.",
          },
          {
            text: "Trocar o método para POST",
            feedback: "O método não tem relação com instabilidade da API.",
          },
          {
            text: "Remover o nó e buscar o estoque manualmente",
            feedback: "Isso desfaz a automação.",
          },
        ],
        answer: 0,
        tip: "Combine as duas coisas: Retry On Fail para falhas temporárias e um Error Workflow para avisar você quando, mesmo depois das tentativas, ainda falhar.",
      },
      {
        id: "10.2",
        type: "choice",
        title: "Saber antes do cliente",
        statement: [
          "Você tem 8 workflows em produção para clientes diferentes. Como ser avisado quando qualquer um deles falhar?",
        ],
        help: ["Existe um trigger que dispara justamente quando outro workflow falha."],
        options: [
          {
            text: "Abrir a aba Executions todo dia de manhã",
            feedback: "Manual, fácil de esquecer e você só descobre horas depois.",
          },
          {
            text: "Criar um workflow com Error Trigger que avisa no Telegram e configurá-lo como Error Workflow em cada um dos 8",
            feedback:
              "Isso. Um único workflow de alerta cobre todos os outros, e você recebe o aviso na hora.",
          },
          {
            text: "Colocar um IF depois de cada nó",
            feedback: "Trabalhoso e não pega erros inesperados.",
          },
          {
            text: "Pedir para os clientes avisarem quando algo der errado",
            feedback:
              "Quando o cliente percebe, o prejuízo já aconteceu e sua credibilidade caiu.",
          },
        ],
        answer: 1,
        tip: "Inclua no alerta o link da execução: `{{ $json.execution.url }}`. Com um clique você vai direto ao erro.",
      },
      {
        id: "10.3",
        type: "fill",
        title: "Rodar duas vezes sem duplicar",
        statement: [
          "Como se chama a propriedade de um fluxo que, rodando duas vezes com o mesmo dado, produz o mesmo resultado, sem duplicar nada?",
        ],
        help: ["Palavra que começa com 'idem', do latim 'o mesmo'."],
        placeholder: "Conceito",
        accepted: ["idempotencia", "idempotente", "idempotency", "idempotent"],
        wrongFeedback: "Não. A palavra começa com 'idem'.",
        rightFeedback:
          "Isso, idempotência. Upsert, IDs únicos e marcações de 'já processado' são as ferramentas para isso.",
        tip: "Webhooks podem chegar duplicados (o sistema que envia tenta de novo se não receber resposta a tempo). Por isso, todo fluxo disparado por webhook deveria ser idempotente.",
      },
      {
        id: "10.4",
        type: "choice",
        title: "Lead sem telefone",
        statement: [
          "O webhook de leads recebeu um pedido sem telefone. O fluxo segue e falha lá no final, ao salvar no banco. Qual é a melhor abordagem?",
        ],
        help: ["Onde é melhor descobrir o problema: no começo ou no fim?"],
        options: [
          {
            text: "Deixar falhar no banco, o Error Workflow avisa",
            feedback:
              "Você vai receber alertas de um problema previsível, e quem enviou não fica sabendo o que errou.",
          },
          {
            text: "Validar logo depois do webhook e, se faltar telefone, responder 400 com a mensagem 'telefone é obrigatório'",
            feedback:
              "Isso. Valide cedo e responda de forma clara: quem enviou corrige e o fluxo não processa dados ruins.",
          },
          {
            text: "Gravar um telefone falso para não dar erro",
            feedback: "Dados falsos estragam o banco e os relatórios.",
          },
          {
            text: "Desativar o campo telefone como obrigatório no banco",
            feedback: "O vendedor não consegue contatar um lead sem telefone.",
          },
        ],
        answer: 1,
        tip: "Separe erros esperados (dados inválidos: responda e registre) de erros inesperados (API fora, bug: alerte você). Cada um tem um tratamento diferente.",
      },
      {
        id: "10.5",
        type: "practice",
        title: "Central de alertas",
        statement: [
          "Crie o seu workflow de alerta de erros e teste com uma falha de verdade.",
        ],
        steps: [
          "Crie o workflow `00 - Alerta de erros` com o `Error Trigger`.",
          "Adicione um Telegram que envia: 'Erro no workflow {{ $json.workflow.name }}, nó {{ $json.execution.lastNodeExecuted }}: {{ $json.execution.error.message }}. Ver: {{ $json.execution.url }}'.",
          "Crie o workflow `10 - Teste de falha` com Manual Trigger e um HTTP Request para `https://httpstat.us/503`.",
          "No HTTP Request, ative Retry On Fail com 2 tentativas e 2000 ms de espera.",
          "Em Settings do `10 - Teste de falha`, escolha `00 - Alerta de erros` em Error Workflow.",
          "Ative o workflow de teste e dispare-o (veja a Ajuda). Confira o alerta no Telegram.",
        ],
        help: [
          "O Error Workflow só dispara em execuções de produção (workflow ativado), não quando você clica em executar no editor. Uma forma simples de testar: troque o Manual Trigger por um Schedule Trigger a cada 1 minuto, ative, espere o alerta e desative.",
          "Se o site httpstat.us estiver fora do ar, use qualquer URL inválida, como `https://exemplo.invalido`.",
        ],
        checklist: [
          "O workflow de alerta usa Error Trigger",
          "O HTTP Request tentou de novo antes de falhar",
          "O alerta chegou com nome do workflow, erro e link",
          "Desativei o workflow de teste depois",
        ],
        tip: "Use o mesmo '00 - Alerta de erros' em todos os seus projetos. O '00' no nome faz ele aparecer no topo da lista.",
      },
    ],
  },
  {
    id: 11,
    title: "Arquitetura escalável",
    time: "2h",
    summary:
      "Organizar workflows para crescerem sem virar bagunça: sub-workflows, padrões e versionamento.",
    skills: [
      "Criar sub-workflows",
      "Padronizar nomes",
      "Documentar com sticky notes",
      "Centralizar configurações",
      "Exportar e versionar workflows",
    ],
    lesson: [
      "Um workflow gigante, com 60 nós, é difícil de entender, testar e corrigir. Workflows escaláveis seguem a regra: cada workflow tem uma responsabilidade.",
      "Sub-workflows: um workflow que começa com o trigger `When Executed by Another Workflow` pode ser chamado por outros, pelo nó `Execute Workflow`. Exemplo: 'Util - Enviar WhatsApp' recebe telefone e mensagem e é usado por 5 fluxos. Corrigiu num lugar, corrigiu em todos.",
      "Padrões que ajudam muito:",
      {
        list: [
          "Nomes de workflow: `Cliente | Área - Ação`, ex.: `Barbearia | Agenda - Lembrete diário`.",
          "Nomes de nó: verbo + objeto, ex.: `Buscar agendamentos de amanhã`.",
          "Sticky notes explicando cada parte do fluxo e as regras de negócio.",
          "Um Edit Fields `Config` no começo com valores que mudam (e-mail do dono, ID da planilha), em vez de espalhar pelo fluxo.",
          "Tags para agrupar por cliente.",
        ],
      },
      "Versionamento: exporte workflows em JSON (menu ... > Download) e guarde no Git. O JSON não leva os segredos das credenciais, só a referência a elas. Mesmo assim, revise antes de publicar: dados fixados e textos podem ter informação sensível.",
      "Ambientes: tenha uma versão de teste e uma de produção, com credenciais separadas. Nunca teste mudanças direto no fluxo que o cliente está usando.",
    ],
    exercises: [
      {
        id: "11.1",
        type: "choice",
        title: "A mesma lógica em 5 lugares",
        statement: [
          "Cinco workflows enviam WhatsApp com a mesma formatação de telefone, o mesmo template e o mesmo tratamento de erro. A Meta mudou um detalhe da API. Qual arquitetura teria evitado ajustar 5 lugares?",
        ],
        help: ["Pense em reaproveitar um workflow dentro de outros."],
        options: [
          {
            text: "Um único workflow gigante que faz tudo",
            feedback: "Isso só troca um problema por outro: fica difícil de entender e testar.",
          },
          {
            text: "Um sub-workflow 'Util - Enviar WhatsApp', chamado pelos 5 com Execute Workflow",
            feedback:
              "Exato. A lógica de envio fica num único lugar. Mudou a API, você ajusta uma vez.",
          },
          {
            text: "Copiar e colar os nós com cuidado",
            feedback: "É exatamente o que gerou o problema.",
          },
          {
            text: "Usar Code node em todos",
            feedback: "Continua duplicado em 5 lugares, só que em código.",
          },
        ],
        answer: 1,
        tip: "No trigger do sub-workflow, defina os campos de entrada (ex.: telefone, mensagem). Isso funciona como um 'contrato': quem chama sabe exatamente o que enviar.",
      },
      {
        id: "11.2",
        type: "choice",
        title: "Bons nomes",
        statement: ["Qual destes nomes de workflow segue um bom padrão?"],
        help: ["Um bom nome diz o cliente, a área e o que o fluxo faz."],
        options: [
          {
            text: "My workflow 7",
            feedback: "Não diz nada sobre o que o fluxo faz.",
          },
          {
            text: "teste final agora vai",
            feedback: "Engraçado, mas inútil daqui a uma semana.",
          },
          {
            text: "Loja de carros | Leads - Distribuir para vendedores",
            feedback:
              "Isso. Cliente, área e ação: dá para achar e entender sem abrir.",
          },
          {
            text: "Fluxo",
            feedback: "Genérico demais.",
          },
        ],
        answer: 2,
        tip: "Combine o padrão de nomes com tags por cliente. Quando você tiver 50 workflows, filtrar por tag vai salvar muito tempo.",
      },
      {
        id: "11.3",
        type: "choice",
        title: "O que vai no JSON exportado?",
        statement: [
          "Você exportou um workflow em JSON para guardar no GitHub. O que é verdade?",
        ],
        help: ["Pense no que o N8N criptografa e guarda separado."],
        options: [
          {
            text: "O JSON contém as senhas e chaves das credenciais em texto puro",
            feedback:
              "Não. O JSON tem só o nome e o ID da credencial. Os segredos ficam no banco do N8N, criptografados.",
          },
          {
            text: "O JSON não leva os segredos das credenciais, mas pode ter dados fixados e textos sensíveis, então precisa ser revisado",
            feedback:
              "Exato. Revise antes de publicar: pin data com dados de clientes, URLs internas e chaves coladas direto em campos (que você já sabe que não deve fazer).",
          },
          {
            text: "Não é possível exportar workflows",
            feedback: "É possível, pelo menu do workflow (Download).",
          },
          {
            text: "O JSON só funciona na mesma conta onde foi criado",
            feedback:
              "Pode ser importado em qualquer N8N. Basta recriar as credenciais lá.",
          },
        ],
        answer: 1,
        tip: "Como o seu repositório de estudos é público, crie uma pasta só para workflows exportados e revise cada um antes de fazer o commit.",
      },
      {
        id: "11.4",
        type: "practice",
        title: "Sub-workflow de notificação",
        statement: [
          "Crie um sub-workflow reutilizável para enviar notificações e use-o em dois fluxos.",
        ],
        steps: [
          "Crie o workflow `Util - Enviar notificação` com o trigger `When Executed by Another Workflow`, definindo as entradas `mensagem` (String) e `prioridade` (String).",
          "Adicione um IF: se prioridade = `alta`, prefixe a mensagem com '🚨 '. Depois envie pelo Telegram.",
          "Em dois workflows que você já fez (ex.: 05 e 06), troque o envio direto pelo nó `Execute Workflow` chamando o sub-workflow.",
          "Adicione sticky notes explicando o que cada parte dos fluxos faz.",
          "Crie um Edit Fields `Config` no começo de um dos fluxos e mova para ele um valor fixo (como o Chat ID).",
          "Exporte o sub-workflow em JSON e guarde numa pasta do seu computador.",
        ],
        help: [
          "No nó Execute Workflow, escolha 'From list' e selecione o sub-workflow. Os campos de entrada aparecem para você preencher com expressões.",
        ],
        checklist: [
          "O sub-workflow recebe mensagem e prioridade",
          "Dois workflows diferentes usam o mesmo sub-workflow",
          "Existem sticky notes explicando os fluxos",
          "Existe um nó Config com os valores fixos",
          "O JSON exportado foi revisado e não tem dados sensíveis",
        ],
        tip: "Com o tempo, você vai ter uma biblioteca de sub-workflows 'Util' (enviar notificação, formatar telefone, registrar log). Ela acelera muito cada projeto novo.",
      },
    ],
  },
  {
    id: 12,
    title: "IA no N8N",
    time: "2h30",
    summary:
      "Usar agentes de IA para entender mensagens, responder clientes e extrair dados.",
    skills: [
      "Configurar o AI Agent",
      "Escrever system messages",
      "Usar memória por cliente",
      "Dar ferramentas ao agente",
      "Extrair dados estruturados",
      "Saber quando não usar IA",
    ],
    lesson: [
      "Use IA onde a linguagem varia: entender a mensagem do cliente, classificar a intenção, resumir uma conversa, extrair dados de um texto livre. Não use IA para o que tem regra fixa: calcular preço, verificar horário livre, somar valores. Isso é trabalho de nós normais, que são previsíveis e baratos.",
      "O nó `AI Agent` é montado com peças conectadas:",
      {
        list: [
          "Chat Model: o modelo de IA (OpenAI, Anthropic Claude, Google Gemini...). Precisa de uma credencial com a chave de API do provedor.",
          "Memory: guarda o histórico da conversa. Use uma chave por cliente (session ID), como o telefone ou o chat ID, para não misturar conversas.",
          "Tools: ferramentas que o agente pode usar, como consultar a agenda, buscar no banco ou chamar outro workflow.",
          "System message: as instruções do agente. Quem ele é, o que pode e o que não pode fazer, o tom de voz e quando passar para um humano.",
        ],
      },
      "Para extrair dados num formato fixo (ex.: { interesse, modelo, orcamento }), ative 'Require Specific Output Format' e conecte um `Structured Output Parser` com o esquema desejado.",
      "Cuidados: a IA pode inventar informações. Nunca deixe preços, horários ou estoque 'na memória' do modelo: dê uma ferramenta que consulta o dado real e diga na system message para só responder com base nela. Sempre ofereça a opção de falar com um humano. E acompanhe o custo: cada mensagem consome tokens.",
    ],
    exercises: [
      {
        id: "12.1",
        type: "choice",
        title: "IA ou regra?",
        statement: ["Em qual destas tarefas a IA é a melhor escolha?"],
        help: ["A IA brilha onde o texto é livre e imprevisível."],
        options: [
          {
            text: "Calcular o valor total de um orçamento com 3 serviços",
            feedback: "Soma tem regra fixa. Um Edit Fields ou Code faz isso sem erro e sem custo.",
          },
          {
            text: "Verificar se o horário das 15h está livre na agenda",
            feedback: "Consulta exata: use o Google Calendar ou o banco, não a IA.",
          },
          {
            text: "Entender se a mensagem 'oi, vcs tem algum suv até 90 mil?' é sobre compra, financiamento ou troca",
            feedback:
              "Isso. Texto livre, com gírias e abreviações: é onde a IA é muito melhor que regras.",
          },
          {
            text: "Formatar uma data de 2026-12-20 para 20/12/2026",
            feedback: "Luxon faz isso com uma expressão, de forma previsível.",
          },
        ],
        answer: 2,
        tip: "Um bom padrão: a IA classifica e extrai, e os nós normais executam. Assim você aproveita a flexibilidade da IA sem deixar ela tomar decisões críticas.",
      },
      {
        id: "12.2",
        type: "choice",
        title: "Memória por cliente",
        statement: [
          "Seu agente de atendimento no Telegram está misturando conversas: responde para o João sobre o carro que a Maria perguntou. O que está errado?",
        ],
        help: ["Como a memória sabe de quem é cada conversa?"],
        options: [
          {
            text: "A memória está usando a mesma chave (session ID) para todos. Use o chat ID de cada cliente.",
            feedback:
              "Exato. Cada cliente precisa de uma chave própria para ter o seu histórico separado.",
          },
          {
            text: "O modelo de IA é fraco demais",
            feedback: "Mesmo o melhor modelo mistura conversas se a memória estiver compartilhada.",
          },
          {
            text: "Falta um nó Wait",
            feedback: "O Wait não tem relação com memória.",
          },
          {
            text: "O Telegram não suporta vários clientes",
            feedback: "Suporta. O problema está na configuração da memória.",
          },
        ],
        answer: 0,
        tip: "Em produção, use uma memória persistente (como Postgres Chat Memory), para o histórico não se perder quando o N8N reiniciar.",
      },
      {
        id: "12.3",
        type: "choice",
        title: "O agente inventou um preço",
        statement: [
          "O agente da loja de carros disse a um cliente que o Onix 2022 custa R$ 55 mil, mas o preço real é R$ 79.900. Qual é a melhor correção?",
        ],
        help: ["De onde o agente deveria tirar o preço?"],
        options: [
          {
            text: "Escrever todos os preços na system message",
            feedback:
              "Melhora, mas o estoque muda todo dia e a system message fica gigante e desatualizada.",
          },
          {
            text: "Dar ao agente uma ferramenta que consulta o estoque no banco e instruir: 'só informe preços retornados pela ferramenta; se não encontrar, diga que vai confirmar com um vendedor'",
            feedback:
              "Isso. O dado vem da fonte real e o agente tem uma saída segura quando não sabe.",
          },
          {
            text: "Trocar para um modelo mais caro",
            feedback: "Qualquer modelo pode inventar se não tiver o dado real.",
          },
          {
            text: "Desligar o agente",
            feedback: "Resolve o sintoma, mas perde todo o valor do atendimento automático.",
          },
        ],
        answer: 1,
        tip: "Antes de entregar um agente, teste perguntas difíceis de propósito: preços de carros que não existem, pedidos fora do escopo, ofensas. Anote as respostas e ajuste a system message.",
      },
      {
        id: "12.4",
        type: "fill",
        title: "Saída em formato fixo",
        statement: [
          "Qual é o nome do sub-nó que você conecta ao AI Agent para obrigar a resposta a seguir um esquema JSON? (em inglês)",
        ],
        help: ["São três palavras: algo como 'analisador de saída estruturada'."],
        placeholder: "Nome do sub-nó",
        accepted: ["structured output parser", "structuredoutputparser"],
        wrongFeedback: "Ainda não. Pense em 'Structured' + 'Output' + 'Parser'.",
        rightFeedback:
          "Isso, Structured Output Parser. Você define o esquema e o N8N valida a resposta da IA.",
        tip: "Com saída estruturada, a resposta da IA vira campos normais ($json.interesse, $json.orcamento) e pode alimentar um Switch, o banco ou um relatório.",
      },
      {
        id: "12.5",
        type: "practice",
        title: "Atendente virtual da barbearia",
        statement: [
          "Crie um bot no Telegram que responde dúvidas sobre a barbearia com IA, lembrando a conversa de cada cliente.",
        ],
        steps: [
          "Crie o workflow `12 - Atendente barbearia` com `Telegram Trigger` (On message).",
          "Adicione um `AI Agent` com um Chat Model (use a credencial do provedor que você escolher).",
          "Conecte uma `Simple Memory` com Session ID = `{{ $json.message.chat.id }}`.",
          "Escreva a system message com: nome da barbearia, horários (seg a sáb, 9h às 19h), serviços e preços (corte R$ 40, barba R$ 30, combo R$ 60), tom de voz e a regra 'se não souber, diga que vai chamar um atendente'.",
          "Responda com o nó Telegram `Send Message` para o mesmo chat ID, com o texto `{{ $json.output }}`.",
          "Teste 5 perguntas, incluindo uma fora do escopo (ex.: 'vocês vendem carro?').",
        ],
        help: [
          "Exemplo de começo de system message:",
          {
            code: "Você é o atendente virtual da Barbearia do Zé.\nResponda de forma curta, simpática e em português.\nUse apenas as informações abaixo. Se não souber, diga que vai chamar um atendente.\n\nHorários: segunda a sábado, das 9h às 19h.\nServiços: corte R$ 40 (30 min), barba R$ 30 (20 min), combo R$ 60 (50 min).",
          },
        ],
        checklist: [
          "O bot responde no Telegram",
          "Ele lembra o que eu disse na mensagem anterior",
          "Os preços informados batem com a system message",
          "Na pergunta fora do escopo, ele não inventou e ofereceu um atendente",
        ],
        tip: "Defina um limite de custo na conta do provedor de IA antes de abrir um bot para o público. Um usuário mal-intencionado pode mandar milhares de mensagens.",
      },
    ],
  },
  {
    id: 13,
    title: "Segurança e deploy",
    time: "2h30",
    summary:
      "Colocar automações em produção de forma segura, estável e de acordo com a LGPD.",
    skills: [
      "Proteger webhooks",
      "Cuidar da chave de criptografia",
      "Aplicar a LGPD nas automações",
      "Rodar o N8N com Docker",
      "Configurar variáveis de ambiente",
      "Planejar backups",
    ],
    lesson: [
      "Quando você vende uma automação, você passa a cuidar de dados de clientes de outra empresa. Segurança deixa de ser opcional.",
      {
        list: [
          "Webhooks públicos: proteja com autenticação (Header Auth com um segredo, Basic Auth ou JWT) e valide os dados recebidos.",
          "Credenciais: o N8N criptografa tudo com a chave `N8N_ENCRYPTION_KEY`. Guarde uma cópia segura dela: se perder, nenhuma credencial salva funciona mais.",
          "Acesso: senhas fortes, autenticação em dois fatores e um usuário por pessoa.",
          "LGPD: colete só o necessário, explique para que os dados servem, permita que a pessoa peça para apagar e não guarde dados pessoais em logs sem necessidade. Os dados são do cliente, não seus.",
        ],
      },
      "Cloud ou self-hosted? N8N Cloud: menos manutenção, você paga pelo uso. Self-hosted: mais barato em escala e com controle total, mas você cuida de servidor, atualizações, HTTPS e backups.",
      "Self-hosted com Docker, o básico de produção:",
      {
        list: [
          "Docker Compose com N8N e Postgres (no lugar do SQLite padrão).",
          "Um domínio com HTTPS, usando um proxy reverso como Caddy ou Traefik.",
          "Variáveis: `N8N_ENCRYPTION_KEY`, `WEBHOOK_URL` (a URL pública), `GENERIC_TIMEZONE=America/Sao_Paulo` e as de conexão com o Postgres.",
          "Backups automáticos do banco e exportação dos workflows.",
          "Limpeza de execuções antigas (`EXECUTIONS_DATA_PRUNE`), para o banco não crescer sem limite.",
        ],
      },
    ],
    exercises: [
      {
        id: "13.1",
        type: "choice",
        title: "Webhook recebendo spam",
        statement: [
          "O webhook de leads da loja de carros começou a receber centenas de pedidos falsos por dia. Qual é a melhor proteção?",
        ],
        help: ["Só quem conhece um segredo deveria conseguir chamar o webhook."],
        options: [
          {
            text: "Trocar o path do webhook de vez em quando",
            feedback: "Ajuda por alguns dias, mas não é proteção de verdade.",
          },
          {
            text: "Ativar Header Auth no webhook, com um segredo que só o site conhece, e validar os campos recebidos",
            feedback:
              "Isso. Sem o header correto, o N8N recusa o pedido. E a validação barra dados malformados.",
          },
          {
            text: "Desativar o workflow à noite",
            feedback: "Você perderia leads reais.",
          },
          {
            text: "Apagar os leads falsos manualmente todo dia",
            feedback: "Trata o sintoma e consome tempo para sempre.",
          },
        ],
        answer: 1,
        tip: "O segredo nunca deve ficar no código JavaScript do navegador, onde qualquer um vê. Se o formulário é público, o site deve chamar o webhook pelo servidor dele, ou use também captcha e limite de requisições.",
      },
      {
        id: "13.2",
        type: "choice",
        title: "A chave perdida",
        statement: [
          "Você migrou o N8N para um servidor novo, copiou o banco de dados, mas esqueceu a `N8N_ENCRYPTION_KEY` antiga. O que acontece?",
        ],
        help: ["É a chave que trava e destrava as credenciais."],
        options: [
          {
            text: "Nada, o N8N gera uma chave nova e tudo funciona",
            feedback:
              "Ele gera uma chave nova, mas ela não abre as credenciais criptografadas com a antiga.",
          },
          {
            text: "Os workflows somem",
            feedback: "Os workflows continuam no banco. O problema é outro.",
          },
          {
            text: "As credenciais salvas não podem ser descriptografadas e precisam ser recriadas uma a uma",
            feedback:
              "Exato. Por isso a chave deve estar guardada em local seguro, junto do plano de backup.",
          },
          {
            text: "O N8N não inicia mais",
            feedback: "Ele inicia, mas as credenciais ficam inutilizáveis.",
          },
        ],
        answer: 2,
        tip: "Faça um documento de 'recuperação' para cada cliente self-hosted: onde está o servidor, onde estão os backups e onde está a chave. Guarde num gerenciador de senhas.",
      },
      {
        id: "13.3",
        type: "choice",
        title: "LGPD na prática",
        statement: [
          "O formulário de agendamento do petshop pede: nome, telefone, nome do pet, CPF, renda mensal e data. Qual é o problema do ponto de vista da LGPD?",
        ],
        help: ["Para agendar um banho, quais dados são realmente necessários?"],
        options: [
          {
            text: "Nenhum, quanto mais dados melhor",
            feedback: "A LGPD diz o contrário: colete o mínimo necessário para a finalidade.",
          },
          {
            text: "CPF e renda não são necessários para agendar um banho: coletar sem necessidade aumenta o risco e fere o princípio da necessidade",
            feedback:
              "Exato. Menos dados guardados também significa menos estrago se algo vazar.",
          },
          {
            text: "Faltou pedir o endereço completo",
            feedback: "Também não é necessário para agendar um banho na loja.",
          },
          {
            text: "O problema é usar o Google Forms",
            feedback: "A ferramenta não é o problema. São os dados pedidos.",
          },
        ],
        answer: 1,
        tip: "Ofereça ao cliente, como parte do projeto, um fluxo 'apagar meus dados' (o titular pede, o workflow remove das planilhas e do banco). É um diferencial de profissionalismo.",
      },
      {
        id: "13.4",
        type: "fill",
        title: "Fuso horário no servidor",
        statement: [
          "No N8N self-hosted, qual variável de ambiente define o fuso horário padrão dos workflows?",
        ],
        help: ["Começa com GENERIC_."],
        placeholder: "NOME_DA_VARIAVEL",
        accepted: ["generic_timezone", "generic_timezone=america/sao_paulo"],
        wrongFeedback: "Ainda não. Ela começa com GENERIC_.",
        rightFeedback:
          "Isso: GENERIC_TIMEZONE=America/Sao_Paulo. Ela afeta o Schedule Trigger e as datas.",
        tip: "Configure também o TZ do container (TZ=America/Sao_Paulo) para os logs do sistema terem o mesmo horário.",
      },
      {
        id: "13.5",
        type: "practice",
        title: "N8N local com webhook protegido",
        statement: [
          "Rode o N8N com Docker, com as configurações básicas de produção, e proteja um webhook.",
        ],
        steps: [
          "Rode o N8N com Docker usando volume e as variáveis da Ajuda.",
          "Crie o workflow `13 - Webhook protegido` com um Webhook POST e Authentication = Header Auth.",
          "Crie a credencial Header Auth com o nome `X-Chave-Secreta` e um valor longo e aleatório.",
          "Responda com Respond to Webhook: `{ \"ok\": true }`.",
          "Teste com cURL sem o header (deve ser recusado) e com o header (deve responder ok).",
        ],
        help: [
          "Comando Docker com as variáveis principais (Git Bash; no PowerShell, troque as barras invertidas por crases ou escreva tudo numa linha):",
          {
            code: "docker run -it --rm --name n8n -p 5678:5678 \\\n  -e GENERIC_TIMEZONE=America/Sao_Paulo \\\n  -e TZ=America/Sao_Paulo \\\n  -v n8n_data:/home/node/.n8n \\\n  docker.n8n.io/n8nio/n8n",
          },
          "Teste com o header:",
          {
            code: 'curl -X POST "SUA_TEST_URL" -H "X-Chave-Secreta: SEU_VALOR"',
          },
        ],
        checklist: [
          "O N8N está rodando no Docker com volume (os dados não somem ao reiniciar)",
          "O timezone está configurado",
          "Sem o header, o webhook recusou o pedido",
          "Com o header correto, respondeu { ok: true }",
        ],
        tip: "Gere segredos com um gerador de senhas (32 caracteres ou mais) e nunca reaproveite o mesmo segredo entre clientes.",
      },
    ],
  },
  {
    id: 14,
    title: "Projeto real: barbearia",
    time: "3h",
    summary:
      "Um sistema completo de agendamento com confirmação, lembrete e tratamento de erros.",
    skills: [
      "Levantar requisitos com o cliente",
      "Desenhar a arquitetura da solução",
      "Verificar disponibilidade na agenda",
      "Montar fluxos de confirmação",
      "Documentar e entregar um projeto",
    ],
    lesson: [
      "Briefing: a Barbearia do Zé tem 3 barbeiros e atende de segunda a sábado, das 9h às 19h. Serviços: corte (30 min, R$ 40), barba (20 min, R$ 30) e combo (50 min, R$ 60). Hoje a agenda é num caderno, os clientes marcam pelo WhatsApp pessoal do Zé e 1 em cada 5 falta sem avisar.",
      "Objetivo do projeto: o cliente agenda sozinho, recebe confirmação, é lembrado no dia anterior e pode confirmar ou cancelar. O Zé vê tudo na agenda do Google e recebe um resumo diário.",
      "Arquitetura proposta (um workflow por responsabilidade):",
      {
        list: [
          "`Barbearia | Agenda - Novo agendamento`: formulário → valida → verifica horário livre → cria evento → confirma ao cliente.",
          "`Barbearia | Agenda - Lembrete`: todo dia às 18h → busca os horários de amanhã → envia lembrete com opção de confirmar ou cancelar.",
          "`Barbearia | Agenda - Resposta do cliente`: recebe a resposta → confirma ou cancela o evento → avisa o Zé.",
          "`Util - Enviar notificação` e `00 - Alerta de erros`: reaproveitados dos dias anteriores.",
        ],
      },
      "Nos exercícios práticos, use o Telegram para simular o WhatsApp do cliente. Para um cliente real, você trocaria só o nó de envio (que está num sub-workflow, lembra?).",
    ],
    exercises: [
      {
        id: "14.1",
        type: "choice",
        title: "Por onde começar",
        statement: [
          "Na primeira reunião com o Zé, qual é a pergunta mais importante antes de montar qualquer workflow?",
        ],
        help: ["O que vai mostrar o valor do projeto para ele?"],
        options: [
          {
            text: "Qual modelo de IA ele prefere",
            feedback: "Ele provavelmente não sabe e nem precisa saber. Ferramenta é escolha sua.",
          },
          {
            text: "Como funciona hoje o processo de agendamento e o que mais dá prejuízo (ex.: as faltas)",
            feedback:
              "Isso. Entender o processo atual e a dor principal define o escopo e o argumento de venda: 'reduzir faltas' vale dinheiro.",
          },
          {
            text: "Se ele quer o fluxo em Docker ou na nuvem",
            feedback: "Decisão técnica para depois. Primeiro entenda o problema.",
          },
          {
            text: "Quantos nós o workflow pode ter",
            feedback: "Isso não importa para o cliente.",
          },
        ],
        answer: 1,
        tip: "Peça números: quantos agendamentos por semana, quantas faltas, quanto custa um horário vazio. Com eles você calcula o retorno do projeto e justifica o preço.",
      },
      {
        id: "14.2",
        type: "practice",
        title: "Novo agendamento com verificação",
        statement: [
          "Monte o fluxo de agendamento que só aceita horários livres.",
        ],
        steps: [
          "Crie uma agenda no Google Calendar `Barbearia do Zé` (só para os testes).",
          "Crie `Barbearia | Agenda - Novo agendamento` com N8N Form: nome, telefone (ou chat ID do Telegram), serviço (dropdown), data e hora.",
          "Adicione um Edit Fields `Config` com a duração de cada serviço e calcule `inicio` e `fim` com Luxon.",
          "Valide: o horário está entre 9h e 19h e não é domingo? Se não, mostre uma mensagem de erro no formulário.",
          "Use o Google Calendar `Get Many` (eventos entre `inicio` e `fim`) para checar conflitos. Ative 'Always Output Data' nesse nó.",
          "IF sem conflito: crie o evento e envie a confirmação. Se houver conflito: avise que o horário está ocupado e sugira escolher outro.",
        ],
        help: [
          "O 'Always Output Data' (em Settings do nó) faz o nó devolver um item vazio quando não encontra eventos. Sem ele, o fluxo para ali quando a agenda está livre.",
          "Para saber se há conflito, teste se o item tem um `id` de evento: se `{{ $json.id }}` existe, o horário está ocupado.",
          "Dia da semana com Luxon: `{{ DateTime.fromISO($json.inicio).weekday }}` (1 = segunda, 7 = domingo).",
        ],
        checklist: [
          "Agendar num horário livre cria o evento e confirma",
          "Agendar no mesmo horário de novo é recusado",
          "Domingo ou fora do horário é recusado com mensagem clara",
          "A duração vem do Config, não está escrita em vários lugares",
        ],
        tip: "Escreva uma tabela de casos de teste (horário livre, ocupado, domingo, 18h50 com combo de 50 min...) e rode todos antes de entregar. O caso 'combo às 18h50' termina depois do horário: você pegou esse?",
      },
      {
        id: "14.3",
        type: "practice",
        title: "Lembrete com confirmação",
        statement: [
          "Reduza as faltas: lembrete no dia anterior com resposta do cliente.",
        ],
        steps: [
          "Crie `Barbearia | Agenda - Lembrete`: Schedule às 18h → Google Calendar `Get Many` dos eventos de amanhã.",
          "Guarde o telefone ou o chat ID do cliente na descrição do evento ao criar (ajuste o 14.2 se precisar).",
          "Envie: 'Olá! Lembrete do seu horário amanhã às HH:mm. Responda 1 para confirmar ou 2 para cancelar.'",
          "Crie `Barbearia | Agenda - Resposta do cliente` com Telegram Trigger. Se a resposta for 1, adicione '✅ Confirmado' ao título do evento. Se for 2, apague o evento e avise o Zé.",
          "Trate respostas inesperadas: responda explicando as opções.",
        ],
        help: [
          "Para achar o evento do cliente que respondeu, busque os eventos de amanhã e filtre pela descrição que contém o chat ID.",
        ],
        checklist: [
          "O lembrete sai só para os eventos de amanhã",
          "Responder 1 marca o evento como confirmado",
          "Responder 2 cancela e avisa o Zé",
          "Uma resposta inesperada recebe orientação",
          "Os workflows usam o Error Workflow '00 - Alerta de erros'",
        ],
        tip: "Meça o resultado: registre confirmações e cancelamentos. Depois de um mês, mostre ao Zé quantas faltas foram evitadas. Esse número é o que renova o contrato e gera indicações.",
      },
      {
        id: "14.4",
        type: "practice",
        title: "Entrega profissional",
        statement: [
          "Prepare o projeto para ser entregue ao cliente.",
        ],
        steps: [
          "Revise os nomes de todos os workflows e nós com o padrão do Dia 11.",
          "Adicione sticky notes explicando cada etapa e as regras de negócio.",
          "Escreva um documento de 1 página para o Zé: o que o sistema faz, como ele usa, o que fazer se algo parecer errado e como falar com você.",
          "Escreva um documento técnico para você: workflows, credenciais usadas, variáveis, agendamentos e casos de teste.",
          "Exporte os workflows em JSON e guarde numa pasta do projeto.",
        ],
        help: [
          "No documento do cliente, evite termos técnicos. Em vez de 'o webhook falhou', escreva 'se o cliente disser que não recebeu a confirmação, me avise'.",
        ],
        checklist: [
          "Todos os nomes seguem um padrão",
          "Existem sticky notes nos 3 workflows",
          "O documento do cliente está em linguagem simples",
          "O documento técnico lista credenciais e agendamentos",
          "Os JSONs exportados foram revisados",
        ],
        tip: "Documentação não é burocracia: é o que permite você atender 10 clientes sem esquecer como cada sistema funciona.",
      },
    ],
  },
  {
    id: 15,
    title: "Projeto real: loja de carros",
    time: "3h30",
    summary:
      "Um sistema de leads com IA, distribuição para vendedores, follow-up e relatório. E como vender o projeto.",
    skills: [
      "Centralizar leads de vários canais",
      "Classificar leads com IA",
      "Distribuir leads entre vendedores",
      "Automatizar follow-up",
      "Gerar relatórios agendados",
      "Precificar e propor um projeto",
    ],
    lesson: [
      "Briefing: a Auto Center Seminovos recebe leads pelo site, Instagram, portais de anúncio e e-mail. Cada canal cai num lugar diferente, os vendedores esquecem de retornar e o gerente não sabe quantos leads chegam nem quantos viram venda.",
      "Objetivo do projeto: todo lead chega num só lugar, é classificado, vai para um vendedor na hora, recebe follow-up automático se ficar parado e o gerente recebe um relatório semanal.",
      "Arquitetura proposta:",
      {
        list: [
          "`Loja | Leads - Entrada`: um webhook único e protegido → valida → normaliza telefone → upsert no Postgres.",
          "`Loja | Leads - Classificar e distribuir`: IA extrai interesse, modelo, orçamento e urgência → escolhe o vendedor (rodízio) → avisa o vendedor.",
          "`Loja | Leads - Follow-up`: agendado → leads sem contato há 1, 3 ou 7 dias → lembra o vendedor ou envia mensagem ao lead.",
          "`Loja | Relatórios - Semanal`: toda segunda → números da semana por canal, status e vendedor → e-mail ao gerente.",
        ],
      },
      "Como vender automações: comece pelo diagnóstico (processo atual, dor, números), proponha um escopo fechado (o que está incluído e o que não está), cobre uma implantação (setup) mais uma mensalidade de manutenção e suporte, entregue com documentação e treinamento e mostre os resultados medidos depois de 30 dias.",
    ],
    exercises: [
      {
        id: "15.1",
        type: "practice",
        title: "Entrada única de leads",
        statement: [
          "Crie a porta de entrada de todos os leads, segura e sem duplicados.",
        ],
        steps: [
          "No Supabase, amplie a tabela `leads` com: `canal`, `mensagem`, `vendedor`, `ultimo_contato` (timestamptz) e `classificacao` (jsonb).",
          "Crie `Loja | Leads - Entrada` com Webhook POST protegido por Header Auth.",
          "Valide: nome e telefone são obrigatórios. Se faltar algo, responda 400 com a lista do que falta.",
          "Normalize o telefone num Code node: só números, com 55 + DDD (ex.: 5511999990000).",
          "Faça upsert no Postgres pelo telefone, gravando o canal (site, instagram, portal ou email).",
          "Responda 200 com `{ \"recebido\": true }` e chame o próximo workflow com Execute Workflow.",
        ],
        help: [
          "Normalização de telefone (modo Each Item):",
          {
            code: "let telefone = String($json.telefone || '').replace(/\\D/g, '');\nif (telefone.length === 10 || telefone.length === 11) {\n  telefone = '55' + telefone;\n}\nreturn { json: { ...$json, telefone } };",
          },
        ],
        checklist: [
          "Sem o header de autenticação, o pedido é recusado",
          "Sem telefone, a resposta é 400 com mensagem clara",
          "'(11) 99999-0000' e '11999990000' viram o mesmo lead",
          "O canal fica registrado no banco",
        ],
        tip: "Cada canal (portal, Instagram) envia os dados num formato diferente. Faça um pequeno workflow adaptador por canal que converte para o formato padrão e chama a Entrada. A Entrada não muda nunca.",
      },
      {
        id: "15.2",
        type: "practice",
        title: "Classificação com IA e rodízio",
        statement: [
          "Classifique cada lead com IA e distribua entre os vendedores de forma justa.",
        ],
        steps: [
          "Crie `Loja | Leads - Classificar e distribuir` com o trigger `When Executed by Another Workflow`.",
          "Use um AI Agent (ou Basic LLM Chain) com Structured Output Parser para extrair: `interesse` (compra, financiamento, troca, outro), `modelo`, `orcamento` (número ou null) e `urgencia` (alta, media, baixa).",
          "Crie a tabela `vendedores` (nome, chat_id, ativo, ultimo_lead_em) com 3 vendedores.",
          "Escolha o vendedor ativo que recebeu lead há mais tempo (ORDER BY ultimo_lead_em ASC LIMIT 1) e atualize o ultimo_lead_em dele.",
          "Grave a classificação e o vendedor no lead e avise o vendedor pelo Telegram com um resumo.",
          "Teste com 5 mensagens bem diferentes, incluindo uma com gírias e erros de digitação.",
        ],
        help: [
          "Exemplo de esquema para o Structured Output Parser:",
          {
            code: '{\n  "interesse": "financiamento",\n  "modelo": "Onix",\n  "orcamento": 80000,\n  "urgencia": "alta"\n}',
          },
          "Na system message, diga o que significa cada urgência (ex.: alta = quer comprar esta semana).",
        ],
        checklist: [
          "A classificação sai sempre no formato do esquema",
          "Os leads são distribuídos em rodízio entre os 3 vendedores",
          "O vendedor recebe um resumo claro do lead",
          "Testei mensagens difíceis e a classificação fez sentido",
        ],
        tip: "Leads com urgência alta podem ir para o vendedor com melhor taxa de conversão, ou ter prioridade no aviso. Esse tipo de regra de negócio é onde você gera mais valor: proponha ao gerente.",
      },
      {
        id: "15.3",
        type: "practice",
        title: "Follow-up e relatório semanal",
        statement: [
          "Nenhum lead fica esquecido, e o gerente acompanha os números sem pedir.",
        ],
        steps: [
          "Crie `Loja | Leads - Follow-up` com Schedule às 9h (seg a sáb).",
          "Busque leads com status 'novo' ou 'em contato' e `ultimo_contato` há 1, 3 ou 7 dias.",
          "Para 1 e 3 dias, lembre o vendedor. Para 7 dias, mude o status para 'frio' e avise o gerente.",
          "Crie `Loja | Relatórios - Semanal` com Schedule toda segunda às 8h e uma consulta SQL que conta os leads da semana por canal, status e vendedor.",
          "Monte um e-mail em HTML simples (tabela) e envie pelo Gmail ao gerente.",
        ],
        help: [
          "Exemplo de consulta para o relatório:",
          {
            code: "select canal, status, count(*) as total\nfrom leads\nwhere created_at >= now() - interval '7 days'\ngroup by canal, status\norder by canal, status;",
          },
        ],
        checklist: [
          "O follow-up separa corretamente 1, 3 e 7 dias",
          "Leads com 7 dias viram 'frio' e o gerente é avisado",
          "O relatório chega por e-mail com os números da semana",
          "Os dois workflows usam timezone America/Sao_Paulo e o Error Workflow",
        ],
        tip: "O relatório semanal é o que o dono da empresa mais vê. Ele é a 'vitrine' do seu trabalho: capriche no visual e coloque um número que mostre resultado, como leads atendidos em menos de 5 minutos.",
      },
      {
        id: "15.4",
        type: "choice",
        title: "Como cobrar",
        statement: [
          "Qual modelo de cobrança costuma funcionar melhor para automações vendidas a pequenas e médias empresas?",
        ],
        help: ["Pense no trabalho que continua existindo depois da entrega."],
        options: [
          {
            text: "Um valor único, e depois o cliente se vira",
            feedback:
              "APIs mudam, tokens expiram e o negócio evolui. Sem manutenção, o sistema quebra e a culpa cai em você.",
          },
          {
            text: "Cobrar por hora, sem escopo definido",
            feedback:
              "O cliente não sabe quanto vai pagar e você fica sem previsibilidade. Gera atrito.",
          },
          {
            text: "Implantação (setup) com escopo fechado e uma mensalidade de manutenção e suporte",
            feedback:
              "Isso. O setup paga a construção, e a mensalidade cobre monitoramento, ajustes e custos de infraestrutura, além de gerar receita recorrente para você.",
          },
          {
            text: "Fazer de graça para ganhar portfólio, sempre",
            feedback:
              "Um ou dois projetos de portfólio podem fazer sentido, mas não é um modelo de negócio.",
          },
        ],
        answer: 2,
        tip: "Deixe claro na proposta quem paga os custos de terceiros (N8N Cloud ou servidor, API do WhatsApp, IA). Esses custos variam com o uso e não devem sair do seu bolso.",
      },
      {
        id: "15.5",
        type: "practice",
        title: "Proposta comercial",
        statement: [
          "Escreva a proposta que você enviaria para a Auto Center Seminovos.",
        ],
        steps: [
          "Diagnóstico: o problema atual em números (ex.: leads perdidos por falta de retorno).",
          "Solução: o que o sistema faz, em linguagem de negócio, sem termos técnicos.",
          "Escopo: o que está incluído e o que NÃO está (ex.: integração com o sistema de estoque fica para uma fase 2).",
          "Prazo e etapas: diagnóstico, construção, testes com a equipe, entrada em produção.",
          "Investimento: valor do setup, mensalidade e custos de terceiros estimados.",
          "Suporte: horário, prazo de resposta e o que a manutenção cobre.",
        ],
        help: [
          "Para estimar o preço, calcule as horas de construção e compare com o valor que o sistema gera: se a loja vende 2 carros a mais por mês por causa do follow-up, quanto isso representa de lucro?",
        ],
        checklist: [
          "O diagnóstico tem números",
          "O escopo diz claramente o que não está incluído",
          "Setup, mensalidade e custos de terceiros estão separados",
          "Um dono de loja entenderia a proposta sem ajuda",
        ],
        tip: "Parabéns por chegar até aqui! Agora use os Desafios para treinar sem roteiro e o Refrescar memória para revisar. E monte um portfólio com os projetos da barbearia e da loja (sem dados reais) para mostrar a clientes.",
      },
    ],
  },
);
