const moduleTitles = [
  "Fundamentos da boa escrita",
  "O texto dissertativo-argumentativo",
  "Redação do Enem: competências e proposta de intervenção",
  "Escrita profissional",
  "Revisão, reescrita e textos do dia a dia",
]

const questionGroups = [
  [
    {
      text: "Antes de começar a escrever, a primeira coisa a fazer é:",
      options: [
        "Escolher palavras difíceis",
        "Pensar no objetivo do texto e em quem vai ler",
        "Escrever direto na versão final",
        "Copiar um modelo pronto",
      ],
    },
    {
      text: "Qual frase está em ordem direta e é mais clara?",
      options: [
        "As inscrições, pela escola, foram abertas",
        "Foram, pela escola, abertas as inscrições",
        "Abertas foram as inscrições pela escola",
        "A escola abriu as inscrições",
      ],
    },
    {
      text: "A palavra que completa corretamente a frase \"Estudei, ___ não consegui terminar a lista\" é:",
      options: [
        "mas",
        "mais",
        "mau",
        "mal",
      ],
    },
    {
      text: "Na frase \"A reunião foi cancelada, ___ o diretor viajou\", o conectivo que indica causa é:",
      options: [
        "porém",
        "além disso",
        "já que",
        "portanto",
      ],
    },
    {
      text: "\"Elo de ligação\" e \"subir para cima\" são exemplos de:",
      options: [
        "Linguagem técnica",
        "Repetição desnecessária (pleonasmo vicioso)",
        "Conectivos",
        "Pontuação correta",
      ],
    },
  ],
  [
    {
      text: "Qual é a diferença entre tema e tese?",
      options: [
        "Não há diferença",
        "O tema é a opinião; a tese é o assunto",
        "O tema é o assunto proposto; a tese é a posição defendida sobre ele",
        "A tese é sempre a conclusão do texto",
      ],
    },
    {
      text: "A estrutura mais comum da redação do Enem, em até 30 linhas, tem:",
      options: [
        "Introdução, dois parágrafos de desenvolvimento e conclusão",
        "Apenas um parágrafo longo",
        "Título, diálogo e desfecho",
        "Introdução e conclusão, sem desenvolvimento",
      ],
    },
    {
      text: "O tema pede \"desafios para o acesso à leitura no Brasil\". Escrever só sobre \"a importância da leitura\":",
      options: [
        "É a melhor estratégia",
        "Garante nota máxima na Competência 2",
        "Não tem problema",
        "Desrespeita o recorte do tema",
      ],
    },
    {
      text: "Um repertório sociocultural \"produtivo\" é aquele que:",
      options: [
        "É citado no início sem explicação",
        "É explicado e ligado ao argumento",
        "Vem de qualquer fonte, mesmo inventada",
        "Aparece só na conclusão",
      ],
    },
    {
      text: "Se Ana Clara não lembra um dado exato, o melhor a fazer é:",
      options: [
        "Inventar um número aproximado",
        "Atribuir o dado ao IBGE",
        "Usar outra estratégia, como causa e consequência ou exemplo",
        "Deixar o parágrafo em branco",
      ],
    },
  ],
  [
    {
      text: "Quantos pontos vale cada uma das cinco competências da redação do Enem?",
      options: [
        "100",
        "1.000",
        "50",
        "200",
      ],
    },
    {
      text: "Qual destas situações leva à nota zero na redação inteira?",
      options: [
        "Escrever o próprio nome ou assinar a folha de redação",
        "Usar um conectivo repetido",
        "Ter um erro de acentuação",
        "Fazer uma proposta de intervenção sem detalhamento",
      ],
    },
    {
      text: "Uma proposta de intervenção que desrespeita os direitos humanos:",
      options: [
        "Zera a redação inteira",
        "Não perde pontos",
        "Recebe zero na Competência 5",
        "Perde pontos só na Competência 1",
      ],
    },
    {
      text: "Na proposta \"O Ministério da Educação deve ampliar as bolsas de permanência...\", o Ministério da Educação é o:",
      options: [
        "Meio",
        "Agente",
        "Finalidade",
        "Detalhamento",
      ],
    },
    {
      text: "Uma redação recebeu 680 pontos de um corretor e 720 do outro, sem necessidade de terceira correção. A nota final é:",
      options: [
        "700",
        "680",
        "720",
        "1.400",
      ],
    },
  ],
  [
    {
      text: "Qual é o melhor assunto para um e-mail sobre documentos pendentes da matrícula?",
      options: [
        "Urgente!!!",
        "Matrícula 2027 – documentos pendentes do aluno João Lima",
        "Oi",
        "Assunto importante",
      ],
    },
    {
      text: "O documento usado para registrar o que aconteceu e o que foi decidido em uma reunião é:",
      options: [
        "O requerimento",
        "A declaração",
        "O currículo",
        "A ata",
      ],
    },
    {
      text: "Segundo o Manual de Redação da Presidência, o fecho para autoridades de hierarquia superior é:",
      options: [
        "Atenciosamente",
        "Abraços",
        "Respeitosamente",
        "Cordialmente",
      ],
    },
    {
      text: "Qual frase usa corretamente o pronome de tratamento?",
      options: [
        "Vossa Senhoria receberá o documento",
        "Vossa Senhoria recebereis o documento",
        "Vossa Senhoria recebeis o documento",
        "Vós Senhoria receberá o documento",
      ],
    },
    {
      text: "A expressão \"Nestes termos, pede deferimento\" é o fecho típico de:",
      options: [
        "Uma ata",
        "Um e-mail informal",
        "Um relatório",
        "Um requerimento",
      ],
    },
  ],
  [
    {
      text: "Qual destas é uma boa prática em mensagens profissionais por WhatsApp?",
      options: [
        "Mandar várias mensagens curtas: \"oi\", \"tudo bem?\", \"então...\"",
        "Enviar áudios longos sem combinar",
        "Identificar-se e mandar uma mensagem completa",
        "Escrever de madrugada para adiantar",
      ],
    },
    {
      text: "Um bom resumo:",
      options: [
        "Inclui a opinião de quem resume",
        "Apresenta as ideias principais sem opinião e sem mudar o sentido",
        "Copia trechos inteiros do original",
        "Acrescenta informações novas",
      ],
    },
    {
      text: "Ao usar uma ferramenta de inteligência artificial para escrever um aviso, o correto é:",
      options: [
        "Conferir fatos, datas e tom antes de enviar",
        "Enviar sem ler",
        "Colar dados pessoais de alunos para a IA organizar",
        "Usar a IA durante a prova do Enem",
      ],
    },
    {
      text: "Qual destes NÃO é um truque útil de revisão?",
      options: [
        "Ler em voz alta",
        "Revisar depois de um intervalo",
        "Pedir para alguém ler",
        "Enviar sem reler para ganhar tempo",
      ],
    },
    {
      text: "No roteiro de revisão, verificar se cada parágrafo tem uma ideia e se a ordem faz sentido corresponde ao olhar de:",
      options: [
        "Correção",
        "Apresentação",
        "Organização",
        "Conteúdo",
      ],
    },
  ],
]

export const redacaoNaPraticaQuiz = {
  title: "Redação na Prática",
  modules: moduleTitles.map((title, index) => ({ number: index + 1, title })),
  questions: questionGroups.flatMap((questions, moduleIndex) => questions.map((question) => ({
    moduleNumber: moduleIndex + 1,
    moduleTitle: moduleTitles[moduleIndex],
    category: 'Questionário do Módulo ' + (moduleIndex + 1),
    text: question.text,
    options: question.options.map((text, index) => ({ key: String.fromCharCode(65 + index), text })),
  }))),
}
