const moduleTitles = [
  'Empreendedorismo e perfil empreendedor',
  'Da ideia ao modelo de negócio',
  'MEI: o que é e como se formalizar',
  'Obrigações e direitos do MEI',
  'Custos e formação de preço',
  'Finanças do negócio: caixa e controles',
  'Vendas, negociação e atendimento',
  'Marketing para pequenos negócios',
  'Meios de pagamento, bancos e crédito',
  'Planejamento, crescimento e próximos passos',
]

const questionGroups = [
  [
    {
      text: 'Rosângela começou a vender marmitas porque o restaurante onde trabalhava fechou. Esse é um exemplo de empreendedorismo por:',
      options: [
        'Oportunidade',
        'Necessidade',
        'Herança',
        'Intraempreendedorismo',
      ],
    },
    {
      text: 'O funcionário que propõe melhorias e cria projetos dentro da empresa onde trabalha é um:',
      options: [
        'Autônomo',
        'Empreendedor social',
        'Intraempreendedor',
        'MEI',
      ],
    },
    {
      text: 'Qual atitude mostra "riscos calculados"?',
      options: [
        'Gastar toda a rescisão em estoque antes de abrir',
        'Começar com poucas peças e testar as vendas antes de investir mais',
        'Fazer um empréstimo alto sem pesquisar',
        'Copiar o negócio do vizinho',
      ],
    },
    {
      text: 'Diego fatura R$ 5.200 e gasta R$ 1.300 com o trabalho por mês. Quanto sobra?',
      options: [
        'R$ 6.500',
        'R$ 3.900',
        'R$ 4.200',
        'R$ 1.300',
      ],
    },
    {
      text: 'Sobre o comportamento empreendedor, é correto afirmar que:',
      options: [
        'É um dom que só alguns têm',
        'Não pode ser desenvolvido',
        'Depende só de ter dinheiro',
        'São comportamentos que se aprendem com a prática',
      ],
    },
  ],
  [
    {
      text: 'O MVP (produto mínimo viável) serve para:',
      options: [
        'Testar a ideia com o menor gasto possível',
        'Registrar a marca',
        'Calcular impostos',
        'Contratar funcionários',
      ],
    },
    {
      text: 'Por que é arriscado basear a pesquisa só na opinião dos parentes?',
      options: [
        'Parentes não compram nada',
        'Tendem a elogiar para não magoar e podem não ser clientes de verdade',
        'É proibido por lei',
        'Parentes sempre criticam',
      ],
    },
    {
      text: 'Em uma enquete, 12 de 40 pessoas comprariam a marmita fit. Isso representa:',
      options: [
        '12%',
        '40%',
        '30%',
        '28%',
      ],
    },
    {
      text: 'No Canvas, o bloco "Proposta de valor" responde:',
      options: [
        'Quais são os custos?',
        'Quem são os fornecedores?',
        'Que problema eu resolvo e qual o meu diferencial?',
        'Como o cliente paga?',
      ],
    },
    {
      text: 'O diferencial escolhido por Diego foi:',
      options: [
        'Ser o mais barato da região',
        'Resposta rápida, horário marcado e limpeza do local',
        'Ter uma van nova',
        'Não emitir nota fiscal',
      ],
    },
  ],
  [
    {
      text: 'Qual é o limite anual de faturamento do MEI em 2026?',
      options: [
        'R$ 81.000',
        'R$ 130.000',
        'R$ 60.000',
        'R$ 360.000',
      ],
    },
    {
      text: 'Diego abriu o MEI em abril de 2026. Qual o limite de faturamento até dezembro?',
      options: [
        'R$ 81.000',
        'R$ 54.000',
        'R$ 67.500',
        'R$ 60.750',
      ],
    },
    {
      text: 'Quem NÃO pode ser MEI?',
      options: [
        'Eletricista',
        'Quem é sócio de outra empresa',
        'Quem vende marmitas',
        'Manicure',
      ],
    },
    {
      text: 'Abrir o MEI pelo Portal do Empreendedor custa:',
      options: [
        'R$ 297,00 de taxa',
        'Um salário mínimo',
        'Nada: é gratuito',
        'R$ 86,05',
      ],
    },
    {
      text: 'Qual será o limite anual do MEI em 2027, pela Lei Complementar nº 238/2026?',
      options: [
        'R$ 81.000',
        'R$ 110.000',
        'R$ 140.000',
        'R$ 200.000',
      ],
    },
  ],
  [
    {
      text: 'Qual o valor do DAS de um MEI de serviços em 2026?',
      options: [
        'R$ 82,05',
        'R$ 86,05',
        'R$ 87,05',
        'R$ 75,90',
      ],
    },
    {
      text: 'O DAS vence:',
      options: [
        'No dia 20 de cada mês, mesmo sem faturamento',
        'Só nos meses com venda',
        'Uma vez por ano',
        'No dia 5 de cada mês',
      ],
    },
    {
      text: 'A declaração anual do MEI (DASN-SIMEI) deve ser entregue até:',
      options: [
        '31 de dezembro',
        '30 de abril',
        '31 de maio',
        '20 de janeiro',
      ],
    },
    {
      text: 'Rosângela faturou R$ 92.000 em 2026. O que acontece?',
      options: [
        'Nada muda',
        'Desenquadramento retroativo a janeiro',
        'Cancelamento do CNPJ',
        'Fica dentro da tolerância de 20%: paga DAS complementar sobre o excesso',
      ],
    },
    {
      text: 'Ao prestar serviço para um condomínio (pessoa jurídica), o MEI:',
      options: [
        'Está dispensado de nota',
        'Deve emitir nota fiscal',
        'Só emite se o síndico pedir',
        'Emite recibo simples',
      ],
    },
  ],
  [
    {
      text: 'Qual destes é um custo variável da marmitaria?',
      options: [
        'Embalagem',
        'Celular',
        'DAS',
        'Pró-labore',
      ],
    },
    {
      text: 'Custo de R$ 10,00, taxa de 3% e lucro desejado de 10%. O preço pelo markup é:',
      options: [
        'R$ 11,30',
        'R$ 11,49',
        'R$ 13,00',
        'R$ 10,13',
      ],
    },
    {
      text: 'Custos fixos de R$ 3.117,05 e margem de contribuição de R$ 12,34. O ponto de equilíbrio é de cerca de:',
      options: [
        '120 unidades',
        '330 unidades',
        '253 unidades',
        '312 unidades',
      ],
    },
    {
      text: 'Por que incluir o pró-labore nos custos?',
      options: [
        'Porque é exigido pelo banco',
        'Porque seu trabalho também tem custo; sem ele, o "lucro" é seu salário',
        'Para pagar menos DAS',
        'Não se deve incluir',
      ],
    },
    {
      text: 'Um concorrente vende a marmita a R$ 17. O custo da Rosângela é R$ 18,45. Ela deve:',
      options: [
        'Vender a R$ 16 para ganhar clientes',
        'Fechar o negócio',
        'Manter o preço e reforçar o diferencial',
        'Copiar o preço do concorrente',
      ],
    },
  ],
  [
    {
      text: 'A regra número 1 das finanças do negócio é:',
      options: [
        'Separar o dinheiro pessoal do dinheiro do negócio',
        'Usar o cheque especial',
        'Não anotar gastos pequenos',
        'Guardar tudo em dinheiro vivo',
      ],
    },
    {
      text: 'Entradas de R$ 7.500 e saídas de R$ 6.267,05 no mês. O resultado é:',
      options: [
        'R$ 1.232,95',
        'R$ 13.767,05',
        'R$ 1.320,95',
        'R$ 2.432,95',
      ],
    },
    {
      text: 'Capital de giro é:',
      options: [
        'O lucro do ano',
        'O dinheiro para o negócio funcionar enquanto as vendas não viram caixa',
        'O valor do DAS',
        'O preço de venda',
      ],
    },
    {
      text: 'Para não precisar de capital de giro em um serviço grande, Diego:',
      options: [
        'Usou o cheque especial',
        'Pediu um sinal de 40% na contratação',
        'Não comprou o material',
        'Cobrou em 12 vezes',
      ],
    },
    {
      text: 'O método PEPS no estoque significa:',
      options: [
        'Primeiro que entra, primeiro que sai',
        'Produtos em promoção sempre',
        'Pagar em parcelas',
        'Pedir estoque por semana',
      ],
    },
  ],
  [
    {
      text: 'Diego fechou 11 de 20 orçamentos. A taxa de conversão é:',
      options: [
        '11%',
        '20%',
        '45%',
        '55%',
      ],
    },
    {
      text: 'Ao negociar desconto, o ideal é:',
      options: [
        'Dar desconto sempre que pedirem',
        'Pedir uma contrapartida, como pagamento à vista ou pedido maior',
        'Vender abaixo do custo',
        'Nunca negociar',
      ],
    },
    {
      text: 'Nas compras feitas pelo WhatsApp ou pela internet, o direito de arrependimento é de:',
      options: [
        '7 dias',
        '30 dias',
        '90 dias',
        'Não existe',
      ],
    },
    {
      text: 'Salvo combinado diferente, o orçamento de um serviço vale por:',
      options: [
        '3 dias',
        '10 dias',
        '30 dias',
        '1 ano',
      ],
    },
    {
      text: 'Follow-up é:',
      options: [
        'Um tipo de nota fiscal',
        'Uma taxa da maquininha',
        'O acompanhamento do cliente depois do orçamento ou da venda',
        'Um anúncio pago',
      ],
    },
  ],
  [
    {
      text: 'O canal gratuito que mostra o negócio quando alguém procura "eletricista perto de mim" é:',
      options: [
        'Lista de transmissão',
        'Perfil da Empresa no Google',
        'E-mail pessoal',
        'Panfleto',
      ],
    },
    {
      text: 'Rosângela gastou R$ 70 em anúncio e conquistou 9 clientes novos. O CAC é:',
      options: [
        'R$ 7,78',
        'R$ 3,04',
        'R$ 9,00',
        'R$ 70,00',
      ],
    },
    {
      text: 'Pela LGPD, as mensagens de divulgação devem ser enviadas:',
      options: [
        'Para listas compradas',
        'Para todos os contatos do celular',
        'Só para quem autorizou receber',
        'Para qualquer número do bairro',
      ],
    },
    {
      text: 'Pedir à família que publique avaliações como se fossem clientes é:',
      options: [
        'Uma boa estratégia',
        'Avaliação falsa, que engana o consumidor',
        'Obrigatório para começar',
        'Permitido se forem só 5',
      ],
    },
    {
      text: 'Em relação à frequência de posts, o mais importante é:',
      options: [
        'Postar 10 vezes em um dia',
        'Postar só quando houver promoção',
        'Regularidade, com um calendário simples',
        'Não postar',
      ],
    },
  ],
  [
    {
      text: 'No parcelado "sem juros" no cartão, quem paga o custo financeiro é:',
      options: [
        'O cliente',
        'O banco',
        'O governo',
        'O vendedor',
      ],
    },
    {
      text: 'Para comparar empréstimos, o indicador mais completo é o:',
      options: [
        'CET',
        'DAS',
        'CNPJ',
        'PIX',
      ],
    },
    {
      text: 'Uma oferta de empréstimo pede R$ 380 de "taxa de cadastro" antes de liberar o dinheiro. Isso é:',
      options: [
        'Normal no mercado',
        'Exigência do Banco Central',
        'Sinal de golpe',
        'Obrigatório para MEI',
      ],
    },
    {
      text: 'Um empréstimo de R$ 6.000 em 12 parcelas de R$ 590 tem um total de juros de:',
      options: [
        'R$ 590',
        'R$ 1.080',
        'R$ 7.080',
        'R$ 708',
      ],
    },
    {
      text: 'Antes de entregar o produto pago por Pix, o vendedor deve:',
      options: [
        'Confiar no comprovante da tela do cliente',
        'Pedir foto do documento',
        'Conferir no extrato se o valor entrou',
        'Esperar 30 dias',
      ],
    },
  ],
  [
    {
      text: 'Qual é uma meta SMART?',
      options: [
        'Vender mais',
        'Crescer bastante este ano',
        'Ser o melhor do bairro',
        'Aumentar o faturamento médio de R$ 5.200 para R$ 6.000 por mês até junho',
      ],
    },
    {
      text: 'Faturamento de R$ 5.850 em 13 serviços. O tíquete médio é:',
      options: [
        'R$ 450',
        'R$ 585',
        'R$ 418',
        'R$ 13',
      ],
    },
    {
      text: 'Para que a saída do MEI por opção valha desde 1º de janeiro do mesmo ano, a comunicação deve ser feita:',
      options: [
        'Em dezembro do ano anterior',
        'Em janeiro',
        'Até 31 de maio',
        'A qualquer momento',
      ],
    },
    {
      text: 'Ao passar de MEI para microempresa, qual NÃO é um custo novo comum?',
      options: [
        'Imposto como percentual do faturamento',
        'INSS sobre o pró-labore',
        'Contador',
        'Taxa para abrir o MEI',
      ],
    },
    {
      text: 'Rosângela percebe que já faturou R$ 85.000 em setembro de 2026. O correto é:',
      options: [
        'Esconder vendas para continuar MEI',
        'Parar de emitir notas',
        'Procurar um contador para planejar impostos e a mudança de regime',
        'Fechar o CNPJ e abrir outro',
      ],
    },
  ],
]

export const empreendedorismoMeiQuiz = {
  title: 'Empreendedorismo e MEI',
  modules: moduleTitles.map((title, index) => ({ number: index + 1, title })),
  questions: questionGroups.flatMap((questions, moduleIndex) => questions.map((question) => ({
    moduleNumber: moduleIndex + 1,
    moduleTitle: moduleTitles[moduleIndex],
    category: 'Questionário do Módulo ' + (moduleIndex + 1),
    text: question.text,
    options: question.options.map((text, index) => ({ key: String.fromCharCode(65 + index), text })),
  }))),
}
