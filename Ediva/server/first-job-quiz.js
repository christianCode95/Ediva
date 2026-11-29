const moduleTitles = [
  'Conhecendo o Mercado de Trabalho',
  'Currículo Profissional do Zero',
  'Entrevistas e Processos Seletivos',
  'Comportamento e Comunicação no Trabalho',
  'Busca de Vagas e Plano de Carreira',
]

const questionGroups = [
  [
    {
      text: 'Qual é a principal diferença entre jovem aprendiz e estágio, segundo o módulo?',
      options: [
        'O aprendiz tem contrato especial com carteira assinada e curso teórico; o estágio é ato educativo para estudantes, sem vínculo de emprego.',
        'O aprendiz é sempre autônomo e emite nota fiscal; o estágio exige carteira assinada e todos os direitos do emprego.',
        'Os dois são idênticos, mudando só o nome, e ambos garantem FGTS de 8% e direito a seguro-desemprego.',
        'O aprendiz só pode ter mais de 30 anos, enquanto o estágio é exclusivo de quem já concluiu a faculdade.',
      ],
    },
    {
      text: 'Para quem está começando, o módulo afirma que as competências comportamentais:',
      options: [
        'têm pouca importância, pois as empresas contratam apenas pelo diploma e pelos cursos técnicos que a pessoa já fez.',
        'só são avaliadas depois da contratação, e por isso não precisam ser consideradas durante o processo seletivo.',
        'são exclusivas de cargos de chefia e não fazem diferença nas funções de entrada, como auxiliar e atendente.',
        'costumam pesar muito, porque as técnicas podem ser ensinadas no treinamento, enquanto a atitude é mais difícil de mudar.',
      ],
    },
    {
      text: 'Camila não está na faculdade e viu uma vaga de estágio que exige estar cursando o ensino superior. Como classificá-la?',
      options: [
        'Prioridade 1, porque o ideal é se candidatar a todas as vagas e ignorar os requisitos obrigatórios do anúncio.',
        'Prioridade 1, porque o estágio é sempre aberto a quem concluiu o ensino médio e procura a primeira experiência.',
        'Prioridade 3 por ora, pois ela não atende a um requisito obrigatório; a vaga pode voltar a ser opção no futuro.',
        'Descartar como golpe, pois vagas de estágio nunca exigem que a pessoa esteja cursando algum nível de ensino.',
      ],
    },
  ],
  [
    {
      text: 'Como o módulo recomenda descrever uma experiência informal no currículo?',
      options: [
        'Com um cargo inventado de aparência profissional, como “Gerente comercial”, para impressionar o recrutador na triagem.',
        'Com verbo de ação, o que foi feito e o resultado, de forma honesta, como “Atendi clientes e operei o caixa na loja familiar (informal)”.',
        'De forma genérica e curta, como “ajudei na loja”, para não dar margem a perguntas durante a entrevista com a empresa.',
        'Omitindo a experiência, pois apenas trabalhos com carteira assinada devem aparecer em qualquer currículo profissional.',
      ],
    },
    {
      text: 'Qual destas informações, em geral, NÃO precisa constar no currículo?',
      options: [
        'CPF, RG, estado civil e outros dados que a empresa só pede na admissão ou que não ajudam a avaliar o trabalho.',
        'Telefone com WhatsApp e e-mail profissional, necessários para a empresa entrar em contato com a pessoa candidata.',
        'A formação e os cursos feitos, com a instituição, a carga horária e o ano de conclusão de cada um deles.',
        'Um resumo de duas ou três linhas dizendo a área que a pessoa procura e o que ela pode oferecer à empresa.',
      ],
    },
    {
      text: 'Ao se candidatar a vagas diferentes, o módulo orienta:',
      options: [
        'usar sempre o mesmo currículo para todas as vagas, pois mudá-lo mostra falta de segurança do candidato.',
        'acrescentar as habilidades que a vaga pede, mesmo que a pessoa ainda não as tenha, para aumentar as chances.',
        'enviar vários currículos diferentes na mesma mensagem, para que o recrutador escolha o que preferir.',
        'manter uma versão-base e ajustar o resumo e os destaques à vaga, sem mudar a verdade das informações.',
      ],
    },
  ],
  [
    {
      text: 'Para responder “Fale um pouco sobre você”, a fórmula do módulo organiza a resposta em:',
      options: [
        'infância, adolescência e vida adulta, contando toda a história pessoal em ordem cronológica e sem pular etapas.',
        'qualidades, defeitos e pretensão salarial, para que o recrutador já conheça todas as expectativas da pessoa.',
        'presente, passado e futuro: quem a pessoa é hoje, o que já aprendeu ou fez e o que busca nesta vaga.',
        'família, religião e estado civil, pois são os dados que mais ajudam o recrutador a decidir pela contratação.',
      ],
    },
    {
      text: 'Ao falar de um aspecto a desenvolver, o módulo recomenda:',
      options: [
        'citar um aspecto real, que não seja essencial à vaga, e dizer o que se está fazendo para melhorar.',
        'responder que não existe nenhum ponto fraco, para passar uma imagem de pessoa perfeita ao recrutador.',
        'usar a resposta pronta “sou perfeccionista demais”, que sempre agrada a qualquer pessoa que entrevista.',
        'citar um defeito que atrapalha a função, como chegar atrasado, para mostrar que a pessoa é sincera.',
      ],
    },
    {
      text: 'Se perguntarem sobre planos de gravidez ou estado civil, o módulo orienta:',
      options: [
        'responder com todos os detalhes, pois recusar mostraria falta de transparência e prejudicaria a candidatura.',
        'responder com educação, voltar o foco às qualificações para a vaga e, se necessário, buscar orientação, pois a lei proíbe a discriminação.',
        'encerrar a entrevista na hora e acusar a empresa publicamente, sem registrar nada do que foi dito antes.',
        'inventar uma resposta que agrade ao recrutador, já que nenhuma regra protege o candidato nessa etapa.',
      ],
    },
  ],
  [
    {
      text: 'Ao perceber que enviou uma informação errada ao cliente, a atitude indicada é:',
      options: [
        'esperar o cliente reclamar para só então contar à supervisora o que aconteceu com a informação enviada.',
        'corrigir em silêncio e torcer para que ninguém tenha percebido, evitando causar preocupação à equipe.',
        'explicar que o erro foi de um colega, para proteger a própria imagem diante da chefia e do cliente.',
        'avisar a supervisora logo, explicar o que ocorreu, propor a correção e criar um jeito de não repetir o erro.',
      ],
    },
    {
      text: 'Diante de uma crítica construtiva do chefe, o módulo recomenda:',
      options: [
        'discordar na hora, diante dos colegas, para deixar claro que a crítica não se aplica ao seu caso.',
        'aceitar calado, sem fazer perguntas, mesmo que não tenha entendido o que precisa melhorar no trabalho.',
        'ouvir até o fim, anotar, confirmar o que entendeu, agradecer e ajustar o trabalho no que for necessário.',
        'considerar a crítica uma ofensa pessoal e responder no mesmo tom, como forma de se defender do chefe.',
      ],
    },
    {
      text: 'Sobre a postura no WhatsApp e nas redes sociais, o módulo orienta:',
      options: [
        'usar os grupos de trabalho para correntes e debates políticos, já que todos os colegas gostam de opinar.',
        'não divulgar dados de clientes ou da empresa, evitar críticas públicas a colegas e chefia e revisar o que está público no perfil.',
        'postar fotos do local e de documentos de clientes, pois isso mostra transparência no trabalho de todos.',
        'mandar áudios longos a qualquer hora para o chefe, porque isso costuma ser mais rápido do que escrever.',
      ],
    },
  ],
  [
    {
      text: 'Qual destes é um sinal clássico de golpe em vaga de emprego?',
      options: [
        'divulgar a vaga no site oficial da empresa, com descrição das atividades e dos requisitos exigidos.',
        'pedir o currículo em PDF para um e-mail corporativo e informar as etapas previstas do processo seletivo.',
        'pedir pagamento de taxa, kit ou curso para participar da seleção ou começar a trabalhar na empresa.',
        'marcar a entrevista em horário comercial, no endereço da empresa, com o nome da pessoa responsável.',
      ],
    },
    {
      text: 'Para organizar as candidaturas, o módulo sugere:',
      options: [
        'registrar em uma planilha a data, a empresa, o status e o próximo passo, atualizando toda semana.',
        'guardar tudo de cabeça, pois anotar prejudica a espontaneidade na hora de conversar com recrutadores.',
        'enviar o currículo a todas as vagas e só olhar as respostas quando a empresa entrar em contato.',
        'apagar os anúncios depois de se candidatar, para não confundir as vagas já respondidas com as novas.',
      ],
    },
    {
      text: 'Sobre o exame médico admissional na contratação com carteira assinada, o módulo informa que ele:',
      options: [
        'é pago pelo candidato, que deve apresentá-lo já na entrevista, antes de qualquer aprovação da empresa.',
        'deve ser feito antes de começar as atividades, e o custo é da empresa.',
        'só é exigido de quem tem mais de 40 anos, e o candidato escolhe o médico e o valor da consulta.',
        'pode ser dispensado sempre que a pessoa tiver boa aparência, a critério de quem faz a entrevista.',
      ],
    },
  ],
]

export const primeiroEmpregoQuiz = {
  title: 'Primeiro Emprego',
  modules: moduleTitles.map((title, index) => ({ number: index + 1, title })),
  questions: questionGroups.flatMap((questions, moduleIndex) => questions.map((question) => ({
    moduleNumber: moduleIndex + 1,
    moduleTitle: moduleTitles[moduleIndex],
    category: 'Questionário do Módulo ' + (moduleIndex + 1),
    text: question.text,
    options: question.options.map((text, index) => ({ key: String.fromCharCode(65 + index), text })),
  }))),
}
