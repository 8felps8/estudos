/*
  Banco de desafios difíceis.
  "requires" é o último dia que precisa estar concluído para liberar o desafio.
  Todos são do tipo practice (tarefa no N8N com checklist).
*/

const CHALLENGES = [
  {
    id: "d1",
    requires: 3,
    title: "Triagem completa sem código",
    statement: [
      "Um petshop mandou uma lista bagunçada de 8 clientes. Sem usar o Code node, gere uma lista limpa e um resumo por tipo de serviço.",
    ],
    steps: [
      "Use a lista da Ajuda num Edit Fields (Array) e separe com Split Out.",
      "Descarte quem não tem telefone (Filter).",
      "Separe por serviço com Switch: banho, tosa, consulta e Fallback.",
      "Junte tudo de novo com Merge e crie o campo `prioridade`: alta para consulta, normal para o resto.",
    ],
    help: [
      { code: '[\n  { "nome": "Ana", "telefone": "11911112222", "servico": "banho" },\n  { "nome": "Bruno", "telefone": "", "servico": "tosa" },\n  { "nome": "Carla", "telefone": "11933334444", "servico": "consulta" },\n  { "nome": "Davi", "telefone": "11955556666", "servico": "hotel" },\n  { "nome": "Eva", "telefone": "11977778888", "servico": "tosa" },\n  { "nome": "Fábio", "servico": "banho" },\n  { "nome": "Gabi", "telefone": "11999990000", "servico": "consulta" },\n  { "nome": "Hugo", "telefone": "11912345678", "servico": "banho" }\n]' },
      "Dica: o Merge com várias entradas precisa do número certo de inputs. Confira nas opções do nó.",
    ],
    checklist: [
      "Bruno e Fábio foram descartados",
      "Davi (hotel) saiu no Fallback e não se perdeu",
      "Carla e Gabi estão com prioridade alta",
      "Nenhum Code node foi usado",
    ],
    tip: "Se o fluxo ficou com muitos nós, tudo bem: o objetivo era dominar os nós de lógica. Em um projeto real, compare com uma versão usando Code e escolha a mais fácil de manter.",
  },
  {
    id: "d2",
    requires: 4,
    title: "Alerta de cotação do dólar",
    statement: [
      "Uma loja que importa peças quer saber quando o dólar passar de um valor limite. Consulte uma API pública e decida se precisa alertar.",
    ],
    steps: [
      "Use um Edit Fields `Config` com `limite` (Number), ex.: 5.50.",
      "Chame `https://economia.awesomeapi.com.br/json/last/USD-BRL` com HTTP Request.",
      "Converta o campo `bid` para número e compare com o limite.",
      "Monte uma mensagem diferente para cada caso, com o valor formatado com 2 casas decimais.",
      "Trate o caso da API responder erro (Retry On Fail e uma saída de erro).",
    ],
    help: [
      "A resposta vem dentro de `USDBRL`: use `$json.USDBRL.bid`. Ele chega como texto, então converta com `Number(...)` ou `parseFloat(...)` na expressão.",
    ],
    checklist: [
      "A comparação usa número e não texto",
      "O limite está no Config, não espalhado",
      "Mudando o limite, a mensagem muda corretamente",
      "Existe tratamento para falha da API",
    ],
    tip: "Pense em como evitar alertas repetidos: se o dólar ficar acima do limite o dia todo, o cliente quer 1 alerta, não 50. Como você guardaria o último estado?",
  },
  {
    id: "d3",
    requires: 5,
    title: "API de pedidos com validação",
    statement: [
      "Crie uma 'mini API' para o petshop receber pedidos de ração pelo site, que valida tudo e responde como uma API profissional.",
    ],
    steps: [
      "Webhook POST `pedido`, respondendo pelo Respond to Webhook.",
      "Campos obrigatórios: cliente, telefone, produto e quantidade (número maior que 0).",
      "Se houver erros, responda status 400 com `{ \"erros\": [ ...lista de mensagens... ] }` listando TODOS os problemas de uma vez.",
      "Se estiver tudo certo, responda 201 com `{ \"protocolo\": \"PET-...\" }` usando data e hora para gerar o código.",
      "Teste com cURL pelo menos 4 casos diferentes.",
    ],
    help: [
      "Para juntar várias mensagens de erro, você pode montar a lista num Edit Fields com uma expressão em JavaScript, ou usar um Code node aqui (ele já foi visto se você fez o Dia 8, mas dá para fazer sem).",
      "Protocolo: `PET-{{ $now.toFormat('yyyyMMddHHmmss') }}`.",
    ],
    checklist: [
      "Pedido válido recebe 201 e protocolo",
      "Pedido com 2 problemas recebe os 2 na mesma resposta",
      "Quantidade 0 ou texto é recusada",
      "Os status HTTP estão corretos",
    ],
    tip: "Responder todos os erros de uma vez economiza idas e vindas para quem integra com você. É um detalhe que mostra profissionalismo.",
  },
  {
    id: "d4",
    requires: 6,
    title: "Cadastro sem duplicados e e-mail de boas-vindas",
    statement: [
      "Formulário de cadastro da barbearia: se o cliente é novo, salva e manda boas-vindas. Se já existe, só atualiza os dados e não manda nada.",
    ],
    steps: [
      "Form com nome, telefone e e-mail.",
      "Normalize o telefone (só números) e o e-mail (minúsculas, sem espaços).",
      "Busque o telefone na planilha antes de gravar.",
      "Novo: Append Row + e-mail de boas-vindas pelo Gmail. Existente: Update Row, sem e-mail.",
      "Avise o dono pelo Telegram só quando for cliente novo.",
    ],
    help: [
      "O Get Row(s) sem resultado pode parar o fluxo. Use 'Always Output Data' e um IF que testa se veio `row_number`.",
    ],
    checklist: [
      "Cliente novo recebe e-mail e o dono é avisado",
      "Cliente repetido não recebe e-mail de novo",
      "Telefones com formatação diferente são reconhecidos como o mesmo",
      "A planilha não tem linhas duplicadas",
    ],
    tip: "Este padrão 'buscar → decidir → criar ou atualizar' aparece em quase todo projeto. Domine-o.",
  },
  {
    id: "d5",
    requires: 7,
    title: "Sincronização planilha → banco",
    statement: [
      "A loja de carros mantém o estoque numa planilha, mas os outros fluxos leem do banco. Crie uma sincronização que pode rodar quantas vezes quiser sem estragar nada.",
    ],
    steps: [
      "Planilha `Estoque` com: placa, modelo, ano, km, preco, disponivel.",
      "Tabela `estoque` no Postgres com `placa` única.",
      "Leia a planilha, valide cada linha (placa no formato certo, preço número) e faça upsert por placa.",
      "Linhas inválidas vão para uma aba `Erros` da planilha, com o motivo.",
      "Carros que sumiram da planilha devem ficar com `disponivel = false` no banco (não apague).",
    ],
    help: [
      "Para achar os que sumiram: compare as placas do banco com as da planilha (Merge no modo 'Keep Non-Matches' ou uma consulta SQL com NOT IN e parâmetros).",
    ],
    checklist: [
      "Rodar 3 vezes seguidas não cria duplicados",
      "Linhas inválidas aparecem na aba Erros com o motivo",
      "Carros removidos da planilha ficam indisponíveis no banco",
      "Nenhum dado é apagado",
    ],
    tip: "'Não apagar, marcar como inativo' (soft delete) protege o histórico: os relatórios antigos continuam funcionando.",
  },
  {
    id: "d6",
    requires: 8,
    title: "Deduplicação inteligente de leads",
    statement: [
      "A loja importou 3 listas antigas de leads com muitos duplicados escritos de formas diferentes. Limpe a base com um Code node.",
    ],
    steps: [
      "Gere ou cole pelo menos 15 leads com duplicados: telefones com e sem máscara, nomes com maiúsculas diferentes, datas diferentes.",
      "Normalize telefone (55 + DDD + número) e nome (primeira letra maiúscula).",
      "Para cada telefone, mantenha o registro mais recente, mas preserve o e-mail se o mais recente não tiver.",
      "Gere um item extra de resumo: total recebido, total final e duplicados removidos.",
    ],
    help: [
      "Agrupe com um objeto: `const porTelefone = {};` e percorra os leads guardando o mais recente de cada telefone. Compare datas com `new Date(a) > new Date(b)`.",
    ],
    checklist: [
      "Não restou telefone repetido",
      "Ficou o registro mais recente de cada pessoa",
      "E-mails não se perderam na mesclagem",
      "O resumo bate com os números",
    ],
    tip: "Antes de rodar uma limpeza em dados reais, sempre exporte um backup. Deduplicação errada é difícil de desfazer.",
  },
  {
    id: "d7",
    requires: 9,
    title: "Relatório semanal de faturamento",
    statement: [
      "Toda segunda às 8h, o Zé quer receber por e-mail o faturamento da semana anterior da barbearia, por serviço e por barbeiro.",
    ],
    steps: [
      "Planilha de atendimentos: data, barbeiro, servico, valor (preencha com dados de 2 semanas).",
      "Calcule o intervalo da semana anterior (segunda a domingo) com Luxon.",
      "Filtre os atendimentos do intervalo e some por serviço e por barbeiro.",
      "Compare com a semana retrasada e mostre a variação em %.",
      "Envie um e-mail em HTML com tabelas e valores em reais.",
    ],
    help: [
      "Início da semana anterior: `$today.minus({ weeks: 1 }).startOf('week')`. Fim: `.endOf('week')`. No Luxon, a semana começa na segunda.",
    ],
    checklist: [
      "O intervalo de datas está correto (teste com a data de referência fixa)",
      "As somas por serviço e por barbeiro batem",
      "A variação em % aparece com sinal (+ ou -)",
      "O e-mail está legível no celular",
    ],
    tip: "Inclua uma frase de destaque no topo, como 'Semana 12% melhor que a anterior'. Donos de pequenos negócios leem a primeira linha e pouco mais.",
  },
  {
    id: "d8",
    requires: 10,
    title: "Coleta paginada à prova de falhas",
    statement: [
      "Busque todos os registros de uma API paginada, aguentando falhas no meio do caminho e sem perder nada.",
    ],
    steps: [
      "Use a PokeAPI: `https://pokeapi.co/api/v2/pokemon?limit=50` (ela devolve o campo `next` com a próxima página).",
      "Configure a paginação do HTTP Request para seguir o `next` até acabar.",
      "Para cada item, busque os detalhes (URL do próprio item) em lotes, com Retry On Fail.",
      "Items que falharem mesmo depois das tentativas vão para uma lista de 'reprocessar' (error output), sem parar o fluxo.",
      "Ao final, envie um resumo: sucesso, falhas e tempo total.",
    ],
    help: [
      "No HTTP Request, em Options > Pagination, escolha 'Response Contains Next URL' e use `{{ $response.body.next }}`. Defina como condição de parada quando `next` for nulo.",
      "Para não sobrecarregar a API, limite o total (ex.: as primeiras 200) enquanto testa.",
    ],
    checklist: [
      "A paginação percorre todas as páginas sozinha",
      "Os detalhes são buscados em lotes, com retry",
      "Falhas vão para a lista de reprocessar sem parar o fluxo",
      "O resumo final mostra os números",
    ],
    tip: "Este padrão (paginação + lotes + retry + lista de reprocessamento) é o mesmo para importar dados de qualquer CRM ou ERP de clientes.",
  },
  {
    id: "d9",
    requires: 11,
    title: "Refatoração em módulos",
    statement: [
      "Pegue o maior workflow que você já fez e reorganize-o como um profissional faria antes de entregar a um cliente.",
    ],
    steps: [
      "Identifique as partes com responsabilidades diferentes (entrada, validação, regra de negócio, saída).",
      "Extraia pelo menos 2 partes para sub-workflows com entradas bem definidas.",
      "Crie um nó Config e remova todos os valores fixos espalhados.",
      "Padronize os nomes e documente com sticky notes.",
      "Prove que o comportamento não mudou: rode os mesmos testes antes e depois.",
    ],
    help: [
      "Antes de começar, exporte o JSON do workflow original. Se algo der errado, você importa de volta.",
    ],
    checklist: [
      "Existem pelo menos 2 sub-workflows reaproveitáveis",
      "Não há valores fixos fora do Config",
      "Os testes dão o mesmo resultado antes e depois",
      "Outra pessoa entenderia o fluxo pelas sticky notes",
    ],
    tip: "Refatorar sem testes é apostar. Guarde os casos de teste de cada projeto como dados fixados ou como requisições cURL salvas.",
  },
  {
    id: "d10",
    requires: 12,
    title: "Vendedor virtual que não inventa",
    statement: [
      "Crie um agente de IA para a loja de carros que responde sobre o estoque real e passa para um humano quando deve.",
    ],
    steps: [
      "Agente no Telegram com memória por chat ID.",
      "Ferramenta 1: consulta o estoque no Postgres (por modelo, faixa de preço ou ano).",
      "Ferramenta 2: registra o lead interessado e avisa um vendedor (sub-workflow).",
      "Regras na system message: só informar preços que vieram da ferramenta, nunca prometer desconto, oferecer um vendedor quando pedirem negociação ou test drive.",
      "Teste 10 conversas, incluindo tentativas de fazer o agente inventar preço ou dar desconto.",
    ],
    help: [
      "Use o Postgres Tool (ou 'Call n8n Workflow Tool') e escreva uma boa descrição para cada ferramenta: é por ela que o agente decide quando usar.",
    ],
    checklist: [
      "Os preços informados batem com o banco",
      "Pedir desconto leva a um vendedor, sem promessas",
      "O lead é registrado e o vendedor avisado",
      "Em nenhum dos 10 testes o agente inventou dados",
    ],
    tip: "Guarde os 10 testes como uma 'bateria de avaliação'. Sempre que mudar a system message ou o modelo, rode todos de novo.",
  },
  {
    id: "d11",
    requires: 13,
    title: "Direitos do titular (LGPD)",
    statement: [
      "Crie o fluxo que atende um pedido 'quero ver / apagar meus dados', de forma segura.",
    ],
    steps: [
      "Formulário onde a pessoa informa o telefone e escolhe: ver meus dados ou apagar meus dados.",
      "Confirme a identidade: envie um código de 6 dígitos para o telefone (Telegram) e peça para digitar (use Wait com 'On Form Submitted' ou um segundo formulário).",
      "Ver: envie um resumo dos dados guardados. Apagar: remova das planilhas e do banco (ou anonimize) e confirme.",
      "Registre o pedido num log sem guardar os dados apagados (data, tipo, resultado).",
      "Proteja contra abuso: no máximo 3 tentativas de código.",
    ],
    help: [
      "Gerar código: `{{ Math.floor(100000 + Math.random() * 900000) }}`. Guarde o código com validade de 10 minutos.",
    ],
    checklist: [
      "Sem o código correto, nada é mostrado nem apagado",
      "Os dados somem de todos os lugares",
      "O log registra o pedido sem dados pessoais",
      "Depois de 3 tentativas erradas, o pedido é bloqueado",
    ],
    tip: "Anonimizar (trocar nome e telefone por valores genéricos) mantém os números dos relatórios e atende à LGPD. Combine com o cliente qual opção usar.",
  },
  {
    id: "d12",
    requires: 14,
    title: "Política anti-faltas",
    statement: [
      "O Zé quer uma regra: quem faltar 2 vezes sem avisar só pode agendar pagando um sinal, ou com confirmação obrigatória no mesmo dia.",
    ],
    steps: [
      "Registre faltas: o barbeiro marca no Telegram (ex.: comando /faltou TELEFONE).",
      "Guarde o histórico de faltas por cliente no banco ou planilha.",
      "No fluxo de agendamento, verifique o histórico antes de confirmar.",
      "Clientes com 2+ faltas recebem um fluxo diferente: confirmação obrigatória até as 10h do dia, senão o horário é liberado automaticamente.",
      "Avise o Zé quando um horário for liberado.",
    ],
    help: [
      "Para liberar automaticamente, crie uma rotina às 10h05 que procura agendamentos do dia não confirmados desses clientes.",
    ],
    checklist: [
      "O comando /faltou registra a falta",
      "Clientes com 2+ faltas caem no fluxo especial",
      "Horários não confirmados são liberados às 10h",
      "O Zé é avisado dos horários liberados",
    ],
    tip: "Regras que afetam clientes precisam ser comunicadas. Inclua um texto educado explicando a política na mensagem, para o Zé não perder clientes.",
  },
  {
    id: "d13",
    requires: 15,
    title: "Projeto livre: petshop completo",
    statement: [
      "Sem roteiro: projete e construa sozinho um sistema para um petshop, como se fosse um cliente real.",
    ],
    steps: [
      "Escreva o briefing: o petshop, os problemas e os números (você inventa, de forma realista).",
      "Desenhe a arquitetura: quais workflows, o que cada um faz e onde ficam os dados.",
      "Construa pelo menos: agendamento de banho e tosa, lembrete, aviso de 'seu pet está pronto' e pesquisa de satisfação no dia seguinte.",
      "Aplique tudo: validação, idempotência, Error Workflow, sub-workflows, Config, nomes e documentação.",
      "Escreva a proposta comercial como no Dia 15.",
    ],
    help: [
      "Use os seus projetos da barbearia e da loja como referência. Reaproveitar sub-workflows 'Util' é exatamente o objetivo.",
    ],
    checklist: [
      "O briefing tem problemas e números claros",
      "Os 4 fluxos funcionam de ponta a ponta",
      "Todos os padrões de robustez e organização foram aplicados",
      "A proposta comercial está pronta para enviar",
    ],
    tip: "Este projeto pode ir para o seu portfólio. Grave um vídeo curto mostrando o sistema funcionando: é a melhor forma de mostrar a um cliente o que você sabe fazer.",
  },
];
