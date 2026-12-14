const moduleTitles = [
  "A escola e a secretaria escolar",
  "Atendimento ao público e comunicação",
  "Matrícula e rematrícula",
  "Transferência, classificação e reclassificação",
  "Escrituração escolar: frequência e rendimento",
  "Documentos escolares: declarações, históricos e certificados",
  "Arquivo escolar e gestão de documentos",
  "Censo Escolar e sistemas de informação",
  "Proteção de dados, frequência e rede de proteção",
  "Rotinas, planejamento e ferramentas da secretaria",
]

const questionGroups = [
  [
    {
      text: "Quais são as etapas da educação básica no Brasil?",
      options: [
        "Ensino fundamental e ensino superior.",
        "Educação infantil, ensino fundamental e ensino médio.",
        "Creche, EJA e ensino técnico.",
        "Ensino médio e pós-graduação.",
      ],
    },
    {
      text: "Qual lei organiza a educação nacional e trata de frequência, documentos e transferência?",
      options: [
        "Código Civil.",
        "CLT.",
        "Lei de Arquivos.",
        "LDB (Lei nº 9.394/1996).",
      ],
    },
    {
      text: "Uma mãe quer entender por que a filha ficou de recuperação. A secretaria deve:",
      options: [
        "Acolher, registrar e encaminhar à coordenação pedagógica.",
        "Explicar o conteúdo da prova.",
        "Alterar a nota no sistema.",
        "Dizer que não é assunto da escola.",
      ],
    },
    {
      text: "O documento com as \"regras da casa\" da escola, como avaliação, frequência, direitos e deveres, é:",
      options: [
        "O boletim.",
        "O protocolo.",
        "O regimento escolar.",
        "A ficha de matrícula.",
      ],
    },
    {
      text: "Uma vizinha pergunta a Thiago sobre um aluno. Ele deve:",
      options: [
        "Contar só o básico.",
        "Dizer que não pode falar sobre alunos.",
        "Mostrar a ficha do aluno.",
        "Pedir que ela volte à secretaria para saber mais.",
      ],
    },
  ],
  [
    {
      text: "Qual é a ordem correta de um bom atendimento?",
      options: [
        "Resolver, ouvir, acolher.",
        "Encaminhar, confirmar, ouvir.",
        "Acolher, ouvir, confirmar, resolver ou encaminhar e informar o próximo passo.",
        "Ouvir, encaminhar e encerrar.",
      ],
    },
    {
      text: "Para que serve o protocolo?",
      options: [
        "Registrar o pedido com número, data e prazo, protegendo a família e a escola.",
        "Substituir o histórico escolar.",
        "Controlar a merenda.",
        "Registrar notas.",
      ],
    },
    {
      text: "A comunicação oficial da escola com o Conselho Tutelar ou com a secretaria de educação é feita por:",
      options: [
        "Áudio no WhatsApp.",
        "Bilhete.",
        "Recado verbal.",
        "Ofício.",
      ],
    },
    {
      text: "A avó de um aluno, que não é a responsável cadastrada, pede o boletim. O correto é:",
      options: [
        "Entregar, porque é da família.",
        "Entregar só ao responsável cadastrado ou a quem ele autorizar por escrito.",
        "Enviar o boletim por WhatsApp para ela.",
        "Ler o boletim em voz alta.",
      ],
    },
    {
      text: "Diante de uma família em situação delicada, como luto ou violência, a secretaria deve:",
      options: [
        "Atender no balcão, na frente de todos.",
        "Pedir que volte outro dia.",
        "Contar aos colegas para pedir ajuda.",
        "Atender em local reservado e acionar a direção.",
      ],
    },
  ],
  [
    {
      text: "Para a matrícula no 1º ano do ensino fundamental, a criança deve ter 6 anos completos ou a completar até:",
      options: [
        "31 de março.",
        "30 de junho.",
        "31 de dezembro.",
        "1º de fevereiro.",
      ],
    },
    {
      text: "Uma criança nasceu em 10/04/2021. Em 2027, ela será matriculada:",
      options: [
        "No 2º ano.",
        "No 1º ano.",
        "Na pré-escola.",
        "Na creche.",
      ],
    },
    {
      text: "Uma família chega sem comprovante de residência. A secretaria deve:",
      options: [
        "Negar a matrícula.",
        "Fazer a matrícula, registrar a pendência e orientar a família.",
        "Pedir que volte só quando tiver o documento.",
        "Cobrar uma taxa.",
      ],
    },
    {
      text: "Recusar a matrícula de um aluno por causa de sua deficiência é:",
      options: [
        "Permitido se a escola não tiver estrutura.",
        "Permitido nas escolas particulares.",
        "Uma decisão da direção.",
        "Crime, previsto na Lei nº 7.853/1989.",
      ],
    },
    {
      text: "Ao preencher a ficha de matrícula, o nome da mãe deve ser escrito:",
      options: [
        "Exatamente como está no documento, sem abreviações.",
        "Abreviado, para caber no campo.",
        "Só com o primeiro nome.",
        "Como a família costuma chamá-la.",
      ],
    },
  ],
  [
    {
      text: "Qual documento permite a matrícula imediata do aluno em outra escola, enquanto o histórico não fica pronto?",
      options: [
        "Boletim.",
        "Ata de resultados finais.",
        "Ficha de matrícula.",
        "Declaração de transferência.",
      ],
    },
    {
      text: "Uma escola particular pode reter o histórico de um aluno por mensalidades atrasadas?",
      options: [
        "Sim, até a dívida ser paga.",
        "Não, a Lei nº 9.870/1999 proíbe a retenção de documentos.",
        "Sim, se o contrato permitir.",
        "Só no ensino médio.",
      ],
    },
    {
      text: "Um aluno sem nenhum documento escolar chega à escola. Ele pode ser classificado:",
      options: [
        "Só no 1º ano.",
        "Na série que a família escolher.",
        "Independentemente de escolarização anterior, mediante avaliação da escola.",
        "Só depois de conseguir os documentos.",
      ],
    },
    {
      text: "A mudança de ano ou série de um aluno já matriculado, com base em avaliação, chama-se:",
      options: [
        "Reclassificação.",
        "Rematrícula.",
        "Enturmação.",
        "Transferência.",
      ],
    },
    {
      text: "Quem decide a classificação ou a reclassificação de um aluno?",
      options: [
        "A secretaria, sozinha.",
        "A família.",
        "A equipe pedagógica da escola, com registro em ata.",
        "O Conselho Tutelar.",
      ],
    },
  ],
  [
    {
      text: "Qual é a frequência mínima exigida pela LDB para aprovação no ensino fundamental?",
      options: [
        "50%.",
        "75% do total de horas letivas.",
        "60%.",
        "90%.",
      ],
    },
    {
      text: "A carga horária mínima anual do ensino fundamental é de:",
      options: [
        "800 horas, em pelo menos 200 dias letivos.",
        "600 horas, em 180 dias.",
        "1.200 horas, em 220 dias.",
        "400 horas, em 100 dias.",
      ],
    },
    {
      text: "Um aluno esteve presente em 580 de 800 horas. Sua frequência foi de:",
      options: [
        "58%.",
        "75%.",
        "80%.",
        "72,5%.",
      ],
    },
    {
      text: "Em um ano com 200 dias letivos no ensino fundamental, a escola deve notificar o Conselho Tutelar quando o aluno passar de:",
      options: [
        "50 faltas.",
        "5 faltas.",
        "15 faltas.",
        "100 faltas.",
      ],
    },
    {
      text: "Como corrigir um erro em uma ata física?",
      options: [
        "Com corretivo.",
        "Com \"em tempo\" ou \"digo\", com data e assinatura.",
        "Raspando o papel.",
        "Rasgando a página.",
      ],
    },
  ],
  [
    {
      text: "O documento com o registro completo da vida escolar do aluno é:",
      options: [
        "A declaração de matrícula.",
        "O boletim.",
        "O histórico escolar.",
        "O protocolo.",
      ],
    },
    {
      text: "Para preencher o histórico, a secretaria deve usar:",
      options: [
        "A memória dos professores.",
        "Informações dadas pela família.",
        "As notas do último bimestre.",
        "Fichas individuais, atas de resultados finais e documentos de outras escolas.",
      ],
    },
    {
      text: "Um aluno pede uma declaração dizendo que estuda à noite, mas estuda de manhã. A secretaria deve:",
      options: [
        "Recusar, porque a declaração precisa dizer a verdade.",
        "Atender para ajudar no emprego.",
        "Atender se a direção assinar.",
        "Atender com uma observação a lápis.",
      ],
    },
    {
      text: "Um ex-aluno pede um novo histórico, anos depois. Esse documento é:",
      options: [
        "Proibido.",
        "Emitido como 2ª via, com base nos registros arquivados.",
        "Feito com as informações que ele lembrar.",
        "Emitido só pela secretaria de educação.",
      ],
    },
    {
      text: "Antes de assinar um histórico, deve-se conferir:",
      options: [
        "Nome igual à certidão, datas, notas e carga horária, dados da escola e assinaturas.",
        "Só a assinatura do diretor.",
        "Só o nome do aluno.",
        "Apenas a data de emissão.",
      ],
    },
  ],
  [
    {
      text: "As pastas dos alunos matriculados, em uso frequente, ficam no arquivo:",
      options: [
        "Corrente.",
        "Morto.",
        "Permanente.",
        "Intermediário.",
      ],
    },
    {
      text: "O instrumento que define por quanto tempo cada documento deve ser guardado é:",
      options: [
        "O regimento escolar.",
        "O calendário escolar.",
        "A tabela de temporalidade.",
        "O PPP.",
      ],
    },
    {
      text: "Qual destes documentos é, em geral, de guarda permanente?",
      options: [
        "Bilhetes de recados.",
        "Atas de resultados finais.",
        "Provas bimestrais.",
        "Cardápio da merenda.",
      ],
    },
    {
      text: "Depois de digitalizar documentos escolares:",
      options: [
        "O papel deve ser jogado fora imediatamente.",
        "O papel pode ser doado para reciclagem.",
        "Basta salvar no celular.",
        "A eliminação do papel segue a tabela de temporalidade, e documentos de valor histórico são preservados.",
      ],
    },
    {
      text: "Qual é um cuidado correto com o arquivo?",
      options: [
        "Guardar caixas no chão.",
        "Deixar o arquivo aberto para todos.",
        "Guardar alimentos junto aos documentos.",
        "Manter o local seco, trancado e com prateleiras altas.",
      ],
    },
  ],
  [
    {
      text: "Quem coordena o Censo Escolar da Educação Básica?",
      options: [
        "O IBGE.",
        "O Conselho Tutelar.",
        "A Receita Federal.",
        "O Inep.",
      ],
    },
    {
      text: "A data de referência do Censo Escolar é:",
      options: [
        "O primeiro dia de aula.",
        "A última quarta-feira de maio.",
        "31 de março.",
        "O último dia letivo.",
      ],
    },
    {
      text: "A 2ª etapa do Censo, chamada Situação do Aluno, informa:",
      options: [
        "Se o aluno foi aprovado, reprovado, transferido ou deixou de frequentar.",
        "A renda da família.",
        "As notas de cada bimestre.",
        "O cardápio da escola.",
      ],
    },
    {
      text: "Um aluno foi matriculado depois da data de referência. Na 1ª etapa do Censo daquele ano, ele:",
      options: [
        "Deve ser incluído com data falsa.",
        "Substitui um aluno transferido.",
        "Não é informado, mas é registrado no sistema da rede.",
        "Deve ser excluído da escola.",
      ],
    },
    {
      text: "Por que é importante informar todos os alunos corretamente no Censo?",
      options: [
        "Porque define o uniforme.",
        "Porque escolhe o diretor.",
        "Porque os dados são usados para indicadores e para distribuir recursos como Fundeb, merenda e livros.",
        "Porque substitui o histórico.",
      ],
    },
  ],
  [
    {
      text: "Segundo a LGPD, o tratamento de dados de crianças e adolescentes deve ser feito:",
      options: [
        "Livremente pela escola.",
        "No seu melhor interesse.",
        "Só com autorização do Conselho Tutelar.",
        "Apenas em papel.",
      ],
    },
    {
      text: "Um professor pede por WhatsApp a lista da turma com endereço e telefone dos pais. Thiago deve:",
      options: [
        "Enviar a lista completa.",
        "Enviar só os endereços.",
        "Não enviar os dados pessoais e oferecer outra forma de ajudar.",
        "Postar no grupo da escola.",
      ],
    },
    {
      text: "Qual é a frequência mínima mensal do Bolsa Família para alunos de 6 a 18 anos incompletos?",
      options: [
        "50%.",
        "60%.",
        "90%.",
        "75%.",
      ],
    },
    {
      text: "A frequência dos alunos do Bolsa Família é registrada no:",
      options: [
        "Sistema Presença, do MEC.",
        "Educacenso.",
        "Diário Oficial.",
        "CadÚnico, pela escola.",
      ],
    },
    {
      text: "Ao perceber sinais de maus-tratos em um aluno, quem trabalha na secretaria deve:",
      options: [
        "Investigar sozinho.",
        "Avisar a direção, que faz a comunicação ao Conselho Tutelar.",
        "Falar com os vizinhos da família.",
        "Ignorar, porque não é assunto da secretaria.",
      ],
    },
  ],
  [
    {
      text: "Em que período costuma acontecer a 1ª etapa do Censo Escolar?",
      options: [
        "Janeiro.",
        "Dezembro.",
        "Maio a julho.",
        "Março.",
      ],
    },
    {
      text: "Uma planilha de controle de protocolos deve ter, por exemplo:",
      options: [
        "Nº, data, solicitante, pedido, prazo, situação e entrega.",
        "Só o nome do aluno.",
        "As notas do bimestre.",
        "A senha do sistema.",
      ],
    },
    {
      text: "No padrão ofício, o fecho para uma autoridade de hierarquia superior é:",
      options: [
        "Atenciosamente.",
        "Abraços.",
        "Cordialmente.",
        "Respeitosamente.",
      ],
    },
    {
      text: "Uma lei nova muda uma regra de matrícula. O correto é:",
      options: [
        "Continuar como sempre foi feito.",
        "Ler a norma, confirmar com a rede como aplicá-la e atualizar as rotinas.",
        "Esperar alguém reclamar.",
        "Aplicar só no ano seguinte, sem avisar.",
      ],
    },
    {
      text: "Onde devem ser salvas as planilhas com dados pessoais de alunos?",
      options: [
        "Na pasta oficial da escola, com acesso restrito.",
        "No celular pessoal.",
        "Em um pen drive sem senha.",
        "No grupo de WhatsApp dos funcionários.",
      ],
    },
  ],
]

export const secretariaEscolarQuiz = {
  title: "Secretaria Escolar",
  modules: moduleTitles.map((title, index) => ({ number: index + 1, title })),
  questions: questionGroups.flatMap((questions, moduleIndex) => questions.map((question) => ({
    moduleNumber: moduleIndex + 1,
    moduleTitle: moduleTitles[moduleIndex],
    category: 'Questionário do Módulo ' + (moduleIndex + 1),
    text: question.text,
    options: question.options.map((text, index) => ({ key: String.fromCharCode(65 + index), text })),
  }))),
}
