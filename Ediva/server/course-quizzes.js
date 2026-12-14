import { auxiliarFinanceiroQuiz } from './finance-quiz.js'
import { inteligenciaArtificialQuiz } from './ia-quiz.js'
import { aprenderAprenderQuiz } from './learning-quiz.js'
import { psicologiaTrabalhoQuiz } from './psychology-quiz.js'
import { marketingDigitalQuiz } from './marketing-quiz.js'
import { atendimentoAoClienteQuiz } from './customer-service-quiz.js'
import { politicaCidadaniaQuiz } from './politics-quiz.js'
import { primeiroEmpregoQuiz } from './first-job-quiz.js'
import { culturaBrasileiraQuiz } from './brazilian-culture-quiz.js'
import { empreendedorismoMeiQuiz } from './entrepreneurship-quiz.js'
import { redacaoNaPraticaQuiz } from './writing-quiz.js'
import { secretariaEscolarQuiz } from './school-secretary-quiz.js'

export const courseQuizzes = {
  'auxiliar-financeiro': auxiliarFinanceiroQuiz,
  'inteligencia-artificial': inteligenciaArtificialQuiz,
  'aprender-a-aprender': aprenderAprenderQuiz,
  'psicologia-no-trabalho': psicologiaTrabalhoQuiz,
  'marketing-digital': marketingDigitalQuiz,
  'atendimento-ao-cliente': atendimentoAoClienteQuiz,
  politica: politicaCidadaniaQuiz,
  'primeiro-emprego': primeiroEmpregoQuiz,
  'cultura-brasileira': culturaBrasileiraQuiz,
  'empreendedorismo-e-mei': empreendedorismoMeiQuiz,
  'redacao-na-pratica': redacaoNaPraticaQuiz,
  'secretaria-escolar': secretariaEscolarQuiz,
  "adm": {
    "title": "Administra\u00e7\u00e3o",
    "modules": [
      {
        "number": 1,
        "title": "FUNDAMENTOS DA ADMINISTRAÇÃO"
      },
      {
        "number": 2,
        "title": "ORGANIZAÇÃO E ROTINAS ADMINISTRATIVAS"
      },
      {
        "number": 3,
        "title": "COMUNICAÇÃO PROFISSIONAL"
      },
      {
        "number": 4,
        "title": "INFORMÁTICA PARA O ADMINISTRATIVO"
      },
      {
        "number": 5,
        "title": "NOÇÕES FINANCEIRAS PARA O ADMINISTRATIVO"
      },
      {
        "number": 6,
        "title": "COMPRAS, ESTOQUE E PROCESSOS"
      },
      {
        "number": 7,
        "title": "RECURSOS HUMANOS PARA O ADMINISTRATIVO"
      },
      {
        "number": 8,
        "title": "ATENDIMENTO AO CLIENTE E RECEPÇÃO"
      },
      {
        "number": 9,
        "title": "PREPARAÇÃO PARA O PRIMEIRO EMPREGO"
      },
      {
        "number": 10,
        "title": "DESAFIO FINAL: SIMULAÇÃO ADMINISTRATIVA"
      }
    ],
    "questions": [
      {
        "moduleNumber": 1,
        "moduleTitle": "FUNDAMENTOS DA ADMINISTRAÇÃO",
        "category": "Conceitos fundamentais",
        "text": "Administração é o processo de:",
        "options": [
          {
            "key": "A",
            "text": "Apenas fiscalizar o trabalho dos colegas."
          },
          {
            "key": "B",
            "text": "Planejar, organizar, dirigir e controlar recursos e atividades para alcançar objetivos."
          },
          {
            "key": "C",
            "text": "Tomar decisões sem registrar informações."
          },
          {
            "key": "D",
            "text": "Executar tarefas sem planejamento."
          }
        ]
      },
      {
        "moduleNumber": 1,
        "moduleTitle": "FUNDAMENTOS DA ADMINISTRAÇÃO",
        "category": "Conceitos fundamentais",
        "text": "Eficiência significa:",
        "options": [
          {
            "key": "A",
            "text": "Utilizar bem os recursos disponíveis, evitando desperdícios."
          },
          {
            "key": "B",
            "text": "Alcançar o resultado sem se preocupar com o uso de recursos."
          },
          {
            "key": "C",
            "text": "Realizar a tarefa o mais rápido possível, mesmo com erros."
          },
          {
            "key": "D",
            "text": "Concluir apenas as tarefas mais fáceis."
          }
        ]
      },
      {
        "moduleNumber": 1,
        "moduleTitle": "FUNDAMENTOS DA ADMINISTRAÇÃO",
        "category": "Conceitos fundamentais",
        "text": "Um funcionário organiza uma planilha rapidamente, mas insere informações incorretas. Nesse caso, a tarefa foi:",
        "options": [
          {
            "key": "A",
            "text": "Eficaz, pois foi concluída com rapidez."
          },
          {
            "key": "B",
            "text": "Rápida, mas não alcançou o resultado esperado."
          },
          {
            "key": "C",
            "text": "Eficiente e eficaz ao mesmo tempo."
          },
          {
            "key": "D",
            "text": "Adequada, pois a velocidade é o único critério."
          }
        ]
      },
      {
        "moduleNumber": 1,
        "moduleTitle": "FUNDAMENTOS DA ADMINISTRAÇÃO",
        "category": "Recursos, funções e áreas",
        "text": "Computadores, programas e sistemas de gestão são exemplos de recursos:",
        "options": [
          {
            "key": "A",
            "text": "Humanos."
          },
          {
            "key": "B",
            "text": "Tecnológicos."
          },
          {
            "key": "C",
            "text": "Financeiros."
          },
          {
            "key": "D",
            "text": "Físicos."
          }
        ]
      },
      {
        "moduleNumber": 1,
        "moduleTitle": "FUNDAMENTOS DA ADMINISTRAÇÃO",
        "category": "Recursos, funções e áreas",
        "text": "Definir antecipadamente o que precisa ser feito, os recursos necessários e o prazo corresponde à função de:",
        "options": [
          {
            "key": "A",
            "text": "Planejar."
          },
          {
            "key": "B",
            "text": "Controlar."
          },
          {
            "key": "C",
            "text": "Dirigir."
          },
          {
            "key": "D",
            "text": "Arquivar."
          }
        ]
      },
      {
        "moduleNumber": 1,
        "moduleTitle": "FUNDAMENTOS DA ADMINISTRAÇÃO",
        "category": "Recursos, funções e áreas",
        "text": "Em uma empresa, a área responsável por controlar pagamentos, recebimentos e registros financeiros é:",
        "options": [
          {
            "key": "A",
            "text": "O Estoque."
          },
          {
            "key": "B",
            "text": "O Financeiro."
          },
          {
            "key": "C",
            "text": "A Tecnologia da Informação."
          },
          {
            "key": "D",
            "text": "O Atendimento ao Cliente."
          }
        ]
      },
      {
        "moduleNumber": 1,
        "moduleTitle": "FUNDAMENTOS DA ADMINISTRAÇÃO",
        "category": "Papel do assistente e rotina",
        "text": "Um fornecedor pede confirmação imediata de uma compra e o assistente não tem autorização para aprová-la. O correto é:",
        "options": [
          {
            "key": "A",
            "text": "Confirmar a compra para encerrar a ligação."
          },
          {
            "key": "B",
            "text": "Ignorar o pedido."
          },
          {
            "key": "C",
            "text": "Explicar que verificará a solicitação com o responsável."
          },
          {
            "key": "D",
            "text": "Prometer um prazo de entrega por conta própria."
          }
        ]
      },
      {
        "moduleNumber": 1,
        "moduleTitle": "FUNDAMENTOS DA ADMINISTRAÇÃO",
        "category": "Papel do assistente e rotina",
        "text": "Qual atitude NÃO é adequada ao lidar com documentos confidenciais?",
        "options": [
          {
            "key": "A",
            "text": "Compartilhá-los com pessoas não autorizadas."
          },
          {
            "key": "B",
            "text": "Guardá-los em local apropriado."
          },
          {
            "key": "C",
            "text": "Evitar deixá-los expostos."
          },
          {
            "key": "D",
            "text": "Seguir as regras de guarda e descarte da empresa."
          }
        ]
      },
      {
        "moduleNumber": 1,
        "moduleTitle": "FUNDAMENTOS DA ADMINISTRAÇÃO",
        "category": "Papel do assistente e rotina",
        "text": "Uma atividade deve ser classificada como alta prioridade quando:",
        "options": [
          {
            "key": "A",
            "text": "Alguém a solicita de maneira insistente."
          },
          {
            "key": "B",
            "text": "O prazo é próximo ou o impacto do atraso é significativo."
          },
          {
            "key": "C",
            "text": "É a mais simples de executar."
          },
          {
            "key": "D",
            "text": "Foi recebida por último."
          }
        ]
      },
      {
        "moduleNumber": 2,
        "moduleTitle": "ORGANIZAÇÃO E ROTINAS ADMINISTRATIVAS",
        "category": "Rotinas e planejamento",
        "text": "A padronização das rotinas administrativas ajuda a:",
        "options": [
          {
            "key": "A",
            "text": "Aumentar o número de retrabalhos."
          },
          {
            "key": "B",
            "text": "Impedir qualquer registro."
          },
          {
            "key": "C",
            "text": "Eliminar a necessidade de prazos."
          },
          {
            "key": "D",
            "text": "Reduzir dúvidas e manter a qualidade do trabalho."
          }
        ]
      },
      {
        "moduleNumber": 2,
        "moduleTitle": "ORGANIZAÇÃO E ROTINAS ADMINISTRATIVAS",
        "category": "Rotinas e planejamento",
        "text": "Qual é uma boa prática ao iniciar o expediente?",
        "options": [
          {
            "key": "A",
            "text": "Responder apenas às mensagens de conhecidos."
          },
          {
            "key": "B",
            "text": "Deixar para organizar as tarefas no fim do dia."
          },
          {
            "key": "C",
            "text": "Consultar a agenda e identificar tarefas com prazo próximo ou vencido."
          },
          {
            "key": "D",
            "text": "Ignorar demandas urgentes de outros setores."
          }
        ]
      },
      {
        "moduleNumber": 2,
        "moduleTitle": "ORGANIZAÇÃO E ROTINAS ADMINISTRATIVAS",
        "category": "Rotinas e planejamento",
        "text": "Se duas tarefas de alta prioridade entram em conflito, o assistente deve:",
        "options": [
          {
            "key": "A",
            "text": "Escolher sozinho a que prefere."
          },
          {
            "key": "B",
            "text": "Abandonar as duas."
          },
          {
            "key": "C",
            "text": "Executar a mais fácil e esquecer a outra."
          },
          {
            "key": "D",
            "text": "Comunicar o gestor e confirmar qual atender primeiro."
          }
        ]
      },
      {
        "moduleNumber": 2,
        "moduleTitle": "ORGANIZAÇÃO E ROTINAS ADMINISTRATIVAS",
        "category": "Solicitações, documentos e reuniões",
        "text": "Protocolo é um registro utilizado para:",
        "options": [
          {
            "key": "A",
            "text": "Substituir a necessidade de arquivar documentos."
          },
          {
            "key": "B",
            "text": "Autorizar compras sem aprovação."
          },
          {
            "key": "C",
            "text": "Apagar registros antigos."
          },
          {
            "key": "D",
            "text": "Identificar e acompanhar o recebimento, o envio ou a movimentação de documentos e solicitações."
          }
        ]
      },
      {
        "moduleNumber": 2,
        "moduleTitle": "ORGANIZAÇÃO E ROTINAS ADMINISTRATIVAS",
        "category": "Solicitações, documentos e reuniões",
        "text": "Fazer uma cópia de segurança (backup) significa:",
        "options": [
          {
            "key": "A",
            "text": "Excluir o arquivo original."
          },
          {
            "key": "B",
            "text": "Criar uma cópia dos dados para ajudar na recuperação em caso de perda ou falha."
          },
          {
            "key": "C",
            "text": "Compartilhar o arquivo com qualquer pessoa."
          },
          {
            "key": "D",
            "text": "Mudar o nome do documento."
          }
        ]
      },
      {
        "moduleNumber": 2,
        "moduleTitle": "ORGANIZAÇÃO E ROTINAS ADMINISTRATIVAS",
        "category": "Solicitações, documentos e reuniões",
        "text": "A pauta de uma reunião é:",
        "options": [
          {
            "key": "A",
            "text": "O documento que registra as decisões tomadas depois da reunião."
          },
          {
            "key": "B",
            "text": "A relação dos assuntos que serão discutidos."
          },
          {
            "key": "C",
            "text": "A lista de presença assinada."
          },
          {
            "key": "D",
            "text": "O comprovante de pagamento da sala."
          }
        ]
      },
      {
        "moduleNumber": 2,
        "moduleTitle": "ORGANIZAÇÃO E ROTINAS ADMINISTRATIVAS",
        "category": "Cotações, conferência e fluxos",
        "text": "Ao solicitar cotações a diferentes fornecedores, o assistente deve:",
        "options": [
          {
            "key": "A",
            "text": "Pedir condições diferentes a cada fornecedor."
          },
          {
            "key": "B",
            "text": "Enviar informações claras e iguais, permitindo uma comparação adequada."
          },
          {
            "key": "C",
            "text": "Escolher o fornecedor antes de receber as propostas."
          },
          {
            "key": "D",
            "text": "Aprovar a compra diretamente."
          }
        ]
      },
      {
        "moduleNumber": 2,
        "moduleTitle": "ORGANIZAÇÃO E ROTINAS ADMINISTRATIVAS",
        "category": "Cotações, conferência e fluxos",
        "text": "Uma lista de conferência serve para:",
        "options": [
          {
            "key": "A",
            "text": "Substituir o planejamento."
          },
          {
            "key": "B",
            "text": "Dispensar a revisão de documentos."
          },
          {
            "key": "C",
            "text": "Verificar, item a item, se as etapas de uma atividade foram realizadas."
          },
          {
            "key": "D",
            "text": "Registrar apenas reclamações."
          }
        ]
      },
      {
        "moduleNumber": 2,
        "moduleTitle": "ORGANIZAÇÃO E ROTINAS ADMINISTRATIVAS",
        "category": "Cotações, conferência e fluxos",
        "text": "Quando uma etapa de um fluxo de trabalho atrasa, o assistente deve:",
        "options": [
          {
            "key": "A",
            "text": "Esperar sem registrar nada."
          },
          {
            "key": "B",
            "text": "Alterar o prazo no sistema sem comunicar."
          },
          {
            "key": "C",
            "text": "Verificar o registro da demanda, acompanhar e comunicar o responsável se houver risco ao prazo."
          },
          {
            "key": "D",
            "text": "Cancelar a demanda por conta própria."
          }
        ]
      },
      {
        "moduleNumber": 3,
        "moduleTitle": "COMUNICAÇÃO PROFISSIONAL",
        "category": "Fundamentos da comunicação",
        "text": "Na comunicação, o canal é:",
        "options": [
          {
            "key": "A",
            "text": "Quem recebe a mensagem."
          },
          {
            "key": "B",
            "text": "O meio utilizado para transmitir a mensagem, como e-mail ou telefone."
          },
          {
            "key": "C",
            "text": "A resposta que confirma a compreensão."
          },
          {
            "key": "D",
            "text": "O conteúdo transmitido."
          }
        ]
      },
      {
        "moduleNumber": 3,
        "moduleTitle": "COMUNICAÇÃO PROFISSIONAL",
        "category": "Fundamentos da comunicação",
        "text": "Escuta ativa envolve:",
        "options": [
          {
            "key": "A",
            "text": "Prestar atenção, fazer perguntas pertinentes e confirmar o entendimento."
          },
          {
            "key": "B",
            "text": "Preparar a resposta enquanto a pessoa fala."
          },
          {
            "key": "C",
            "text": "Interromper para corrigir cada frase."
          },
          {
            "key": "D",
            "text": "Evitar qualquer pergunta."
          }
        ]
      },
      {
        "moduleNumber": 3,
        "moduleTitle": "COMUNICAÇÃO PROFISSIONAL",
        "category": "Fundamentos da comunicação",
        "text": "Qual é uma característica de uma boa comunicação profissional?",
        "options": [
          {
            "key": "A",
            "text": "Usar gírias e abreviações excessivas."
          },
          {
            "key": "B",
            "text": "Ser longa e repetitiva."
          },
          {
            "key": "C",
            "text": "Omitir o objetivo do contato."
          },
          {
            "key": "D",
            "text": "Ser clara, objetiva e respeitosa."
          }
        ]
      },
      {
        "moduleNumber": 3,
        "moduleTitle": "COMUNICAÇÃO PROFISSIONAL",
        "category": "E-mail e mensagens",
        "text": "Um bom assunto de e-mail deve:",
        "options": [
          {
            "key": "A",
            "text": "Ficar em branco."
          },
          {
            "key": "B",
            "text": "Ser escrito somente com letras maiúsculas."
          },
          {
            "key": "C",
            "text": "Indicar de forma objetiva o conteúdo da mensagem."
          },
          {
            "key": "D",
            "text": "Ser genérico, como “Oi”."
          }
        ]
      },
      {
        "moduleNumber": 3,
        "moduleTitle": "COMUNICAÇÃO PROFISSIONAL",
        "category": "E-mail e mensagens",
        "text": "Antes de usar “Responder a todos”, é importante:",
        "options": [
          {
            "key": "A",
            "text": "Incluir mais pessoas para garantir que todos vejam."
          },
          {
            "key": "B",
            "text": "Apagar o assunto original."
          },
          {
            "key": "C",
            "text": "Verificar quem realmente precisa receber a informação."
          },
          {
            "key": "D",
            "text": "Enviar sem revisar."
          }
        ]
      },
      {
        "moduleNumber": 3,
        "moduleTitle": "COMUNICAÇÃO PROFISSIONAL",
        "category": "E-mail e mensagens",
        "text": "Em grupos de trabalho de mensagens instantâneas, deve-se evitar:",
        "options": [
          {
            "key": "A",
            "text": "Usar linguagem respeitosa."
          },
          {
            "key": "B",
            "text": "Escrever mensagens claras e curtas."
          },
          {
            "key": "C",
            "text": "Confirmar o recebimento de orientações."
          },
          {
            "key": "D",
            "text": "Compartilhar dados confidenciais em canais inadequados."
          }
        ]
      },
      {
        "moduleNumber": 3,
        "moduleTitle": "COMUNICAÇÃO PROFISSIONAL",
        "category": "Telefone, erros e atendimento",
        "text": "Ao atender uma ligação, após cumprimentar, o profissional deve:",
        "options": [
          {
            "key": "A",
            "text": "Identificar a empresa ou o setor e ouvir o motivo da ligação."
          },
          {
            "key": "B",
            "text": "Desligar caso não conheça a pessoa."
          },
          {
            "key": "C",
            "text": "Pedir que a pessoa ligue mais tarde sem explicar."
          },
          {
            "key": "D",
            "text": "Começar a falar de assuntos pessoais."
          }
        ]
      },
      {
        "moduleNumber": 3,
        "moduleTitle": "COMUNICAÇÃO PROFISSIONAL",
        "category": "Telefone, erros e atendimento",
        "text": "Ao perceber que cometeu um erro, a atitude correta é:",
        "options": [
          {
            "key": "A",
            "text": "Apagar os registros para esconder o problema."
          },
          {
            "key": "B",
            "text": "Esperar que ninguém perceba."
          },
          {
            "key": "C",
            "text": "Comunicar o responsável e seguir as orientações para corrigir."
          },
          {
            "key": "D",
            "text": "Culpar outro colega."
          }
        ]
      },
      {
        "moduleNumber": 3,
        "moduleTitle": "COMUNICAÇÃO PROFISSIONAL",
        "category": "Telefone, erros e atendimento",
        "text": "Ao receber uma reclamação de um cliente, o profissional deve:",
        "options": [
          {
            "key": "A",
            "text": "Prometer uma solução imediata."
          },
          {
            "key": "B",
            "text": "Ouvir, compreender, registrar e informar o próximo passo sem criar expectativas que não possam ser garantidas."
          },
          {
            "key": "C",
            "text": "Discutir com o cliente."
          },
          {
            "key": "D",
            "text": "Ignorar a reclamação."
          }
        ]
      },
      {
        "moduleNumber": 4,
        "moduleTitle": "INFORMÁTICA PARA O ADMINISTRATIVO",
        "category": "Fundamentos de informática",
        "text": "Hardware é:",
        "options": [
          {
            "key": "A",
            "text": "O conjunto de programas do computador."
          },
          {
            "key": "B",
            "text": "A parte física do equipamento, como monitor, teclado e mouse."
          },
          {
            "key": "C",
            "text": "Apenas a internet."
          },
          {
            "key": "D",
            "text": "O conteúdo dos documentos."
          }
        ]
      },
      {
        "moduleNumber": 4,
        "moduleTitle": "INFORMÁTICA PARA O ADMINISTRATIVO",
        "category": "Fundamentos de informática",
        "text": "Um editor de texto, uma planilha eletrônica e um navegador são exemplos de:",
        "options": [
          {
            "key": "A",
            "text": "Software."
          },
          {
            "key": "B",
            "text": "Hardware."
          },
          {
            "key": "C",
            "text": "Periféricos."
          },
          {
            "key": "D",
            "text": "Cabos."
          }
        ]
      },
      {
        "moduleNumber": 4,
        "moduleTitle": "INFORMÁTICA PARA O ADMINISTRATIVO",
        "category": "Fundamentos de informática",
        "text": "Para criar uma pasta com organização, é recomendável:",
        "options": [
          {
            "key": "A",
            "text": "Dar a ela um nome claro e conferir se foi criada no local correto."
          },
          {
            "key": "B",
            "text": "Usar nomes genéricos como “novo”."
          },
          {
            "key": "C",
            "text": "Salvar tudo na área de trabalho."
          },
          {
            "key": "D",
            "text": "Evitar identificar o assunto."
          }
        ]
      },
      {
        "moduleNumber": 4,
        "moduleTitle": "INFORMÁTICA PARA O ADMINISTRATIVO",
        "category": "Arquivos e documentos",
        "text": "A opção “Salvar como” permite:",
        "options": [
          {
            "key": "A",
            "text": "Apagar o arquivo original."
          },
          {
            "key": "B",
            "text": "Criar uma cópia com outro nome, em outro local ou formato."
          },
          {
            "key": "C",
            "text": "Enviar o arquivo por e-mail automaticamente."
          },
          {
            "key": "D",
            "text": "Imprimir o documento."
          }
        ]
      },
      {
        "moduleNumber": 4,
        "moduleTitle": "INFORMÁTICA PARA O ADMINISTRATIVO",
        "category": "Arquivos e documentos",
        "text": "Qual nome de arquivo é mais adequado?",
        "options": [
          {
            "key": "A",
            "text": "`Relatorio_Atendimento_2026-10`"
          },
          {
            "key": "B",
            "text": "`arquivo novo`"
          },
          {
            "key": "C",
            "text": "`documento final final`"
          },
          {
            "key": "D",
            "text": "`teste1`"
          }
        ]
      },
      {
        "moduleNumber": 4,
        "moduleTitle": "INFORMÁTICA PARA O ADMINISTRATIVO",
        "category": "Arquivos e documentos",
        "text": "O backup (cópia de segurança) serve para:",
        "options": [
          {
            "key": "A",
            "text": "Substituir o arquivo oficial."
          },
          {
            "key": "B",
            "text": "Ajudar a recuperar informações em caso de perda ou falha."
          },
          {
            "key": "C",
            "text": "Aumentar o espaço da área de trabalho."
          },
          {
            "key": "D",
            "text": "Compartilhar arquivos sem autorização."
          }
        ]
      },
      {
        "moduleNumber": 4,
        "moduleTitle": "INFORMÁTICA PARA O ADMINISTRATIVO",
        "category": "Planilhas, PDF e compartilhamento",
        "text": "Em muitas planilhas, as fórmulas começam com o sinal de:",
        "options": [
          {
            "key": "A",
            "text": "Igual (=)."
          },
          {
            "key": "B",
            "text": "Mais (+) apenas."
          },
          {
            "key": "C",
            "text": "Interrogação (?)."
          },
          {
            "key": "D",
            "text": "Arroba (@)."
          }
        ]
      },
      {
        "moduleNumber": 4,
        "moduleTitle": "INFORMÁTICA PARA O ADMINISTRATIVO",
        "category": "Planilhas, PDF e compartilhamento",
        "text": "A fórmula `=SOMA(B2:B4)`, em uma planilha que utiliza essa sintaxe, serve para:",
        "options": [
          {
            "key": "A",
            "text": "Multiplicar B2 por B4."
          },
          {
            "key": "B",
            "text": "Dividir B2 por B4."
          },
          {
            "key": "C",
            "text": "Excluir as células B2 a B4."
          },
          {
            "key": "D",
            "text": "Somar os valores de B2 até B4."
          }
        ]
      },
      {
        "moduleNumber": 4,
        "moduleTitle": "INFORMÁTICA PARA O ADMINISTRATIVO",
        "category": "Planilhas, PDF e compartilhamento",
        "text": "Para compartilhar uma versão final de um documento apenas para leitura, o formato que pode ser adequado é:",
        "options": [
          {
            "key": "A",
            "text": "PDF."
          },
          {
            "key": "B",
            "text": "Documento editável, sempre."
          },
          {
            "key": "C",
            "text": "Planilha, sempre."
          },
          {
            "key": "D",
            "text": "Imagem de baixa qualidade."
          }
        ]
      },
      {
        "moduleNumber": 5,
        "moduleTitle": "NOÇÕES FINANCEIRAS PARA O ADMINISTRATIVO",
        "category": "Conceitos financeiros",
        "text": "Receita e recebimento:",
        "options": [
          {
            "key": "A",
            "text": "Sempre ocorrem no mesmo momento."
          },
          {
            "key": "B",
            "text": "Significam pagar uma conta."
          },
          {
            "key": "C",
            "text": "São o mesmo que custo."
          },
          {
            "key": "D",
            "text": "Não são sinônimos: a receita pode existir antes de o dinheiro ser recebido."
          }
        ]
      },
      {
        "moduleNumber": 5,
        "moduleTitle": "NOÇÕES FINANCEIRAS PARA O ADMINISTRATIVO",
        "category": "Conceitos financeiros",
        "text": "Um gasto diretamente relacionado à produção de um produto ou à realização de um serviço é chamado de:",
        "options": [
          {
            "key": "A",
            "text": "Receita."
          },
          {
            "key": "B",
            "text": "Custo."
          },
          {
            "key": "C",
            "text": "Saldo."
          },
          {
            "key": "D",
            "text": "Recebimento."
          }
        ]
      },
      {
        "moduleNumber": 5,
        "moduleTitle": "NOÇÕES FINANCEIRAS PARA O ADMINISTRATIVO",
        "category": "Conceitos financeiros",
        "text": "Lucro e dinheiro disponível:",
        "options": [
          {
            "key": "A",
            "text": "Sempre têm o mesmo valor."
          },
          {
            "key": "B",
            "text": "Significam apenas despesas."
          },
          {
            "key": "C",
            "text": "Servem apenas para vendas à vista."
          },
          {
            "key": "D",
            "text": "Não são a mesma coisa."
          }
        ]
      },
      {
        "moduleNumber": 5,
        "moduleTitle": "NOÇÕES FINANCEIRAS PARA O ADMINISTRATIVO",
        "category": "Contas e fluxo de caixa",
        "text": "Contas a pagar são:",
        "options": [
          {
            "key": "A",
            "text": "Compromissos financeiros que a empresa precisa quitar."
          },
          {
            "key": "B",
            "text": "Valores que a empresa espera receber dos clientes."
          },
          {
            "key": "C",
            "text": "O saldo do caixa."
          },
          {
            "key": "D",
            "text": "Documentos fiscais emitidos."
          }
        ]
      },
      {
        "moduleNumber": 5,
        "moduleTitle": "NOÇÕES FINANCEIRAS PARA O ADMINISTRATIVO",
        "category": "Contas e fluxo de caixa",
        "text": "Uma empresa começa o dia com R$ 1.500,00, recebe R$ 700,00 e paga R$ 450,00. O saldo final calculado é:",
        "options": [
          {
            "key": "A",
            "text": "R$ 1.250,00."
          },
          {
            "key": "B",
            "text": "R$ 2.650,00."
          },
          {
            "key": "C",
            "text": "R$ 1.750,00."
          },
          {
            "key": "D",
            "text": "R$ 700,00."
          }
        ]
      },
      {
        "moduleNumber": 5,
        "moduleTitle": "NOÇÕES FINANCEIRAS PARA O ADMINISTRATIVO",
        "category": "Contas e fluxo de caixa",
        "text": "O fluxo de caixa previsto:",
        "options": [
          {
            "key": "A",
            "text": "Mostra apenas o que já foi pago."
          },
          {
            "key": "B",
            "text": "Dispensa o acompanhamento."
          },
          {
            "key": "C",
            "text": "É igual ao realizado em qualquer situação."
          },
          {
            "key": "D",
            "text": "Apresenta movimentações esperadas, que não devem ser confundidas com dinheiro já recebido."
          }
        ]
      },
      {
        "moduleNumber": 5,
        "moduleTitle": "NOÇÕES FINANCEIRAS PARA O ADMINISTRATIVO",
        "category": "Documentos, conferência e responsabilidade",
        "text": "Antes de encaminhar um boleto para pagamento, é importante conferir:",
        "options": [
          {
            "key": "A",
            "text": "Beneficiário, valor, vencimento e compatibilidade com o documento correspondente."
          },
          {
            "key": "B",
            "text": "Apenas a cor do boleto."
          },
          {
            "key": "C",
            "text": "Somente o nome do banco."
          },
          {
            "key": "D",
            "text": "Nada, se o boleto veio por mensagem."
          }
        ]
      },
      {
        "moduleNumber": 5,
        "moduleTitle": "NOÇÕES FINANCEIRAS PARA O ADMINISTRATIVO",
        "category": "Documentos, conferência e responsabilidade",
        "text": "A cobrança recebida é de R$ 480,00, mas o pedido aprovado registra R$ 450,00. O profissional deve:",
        "options": [
          {
            "key": "A",
            "text": "Alterar o registro para que os valores coincidam."
          },
          {
            "key": "B",
            "text": "Pagar sem conferir."
          },
          {
            "key": "C",
            "text": "Ignorar a diferença."
          },
          {
            "key": "D",
            "text": "Verificar os documentos e comunicar o responsável antes de prosseguir."
          }
        ]
      },
      {
        "moduleNumber": 5,
        "moduleTitle": "NOÇÕES FINANCEIRAS PARA O ADMINISTRATIVO",
        "category": "Documentos, conferência e responsabilidade",
        "text": "Ao identificar uma cobrança suspeita, o profissional deve:",
        "options": [
          {
            "key": "A",
            "text": "Preservar as informações e comunicar o responsável indicado pela empresa."
          },
          {
            "key": "B",
            "text": "Pagar para evitar problemas."
          },
          {
            "key": "C",
            "text": "Modificar registros para disfarçar."
          },
          {
            "key": "D",
            "text": "Acusar alguém sem elementos."
          }
        ]
      },
      {
        "moduleNumber": 6,
        "moduleTitle": "COMPRAS, ESTOQUE E PROCESSOS",
        "category": "Processo de compras",
        "text": "A solicitação de compra:",
        "options": [
          {
            "key": "A",
            "text": "É o registro formal de uma necessidade de aquisição e não representa autorização automática para comprar."
          },
          {
            "key": "B",
            "text": "Autoriza a compra imediatamente."
          },
          {
            "key": "C",
            "text": "Dispensa a aprovação."
          },
          {
            "key": "D",
            "text": "Serve apenas para reclamações."
          }
        ]
      },
      {
        "moduleNumber": 6,
        "moduleTitle": "COMPRAS, ESTOQUE E PROCESSOS",
        "category": "Processo de compras",
        "text": "Na comparação de propostas, o assistente deve considerar:",
        "options": [
          {
            "key": "A",
            "text": "Apenas o menor preço do produto."
          },
          {
            "key": "B",
            "text": "Somente o nome do fornecedor."
          },
          {
            "key": "C",
            "text": "Apenas a data da proposta."
          },
          {
            "key": "D",
            "text": "O custo total e as condições relevantes, como frete e prazo."
          }
        ]
      },
      {
        "moduleNumber": 6,
        "moduleTitle": "COMPRAS, ESTOQUE E PROCESSOS",
        "category": "Processo de compras",
        "text": "Antes de avançar para etapas que dependem de aprovação, o assistente deve:",
        "options": [
          {
            "key": "A",
            "text": "Interpretar o silêncio do responsável como aprovação."
          },
          {
            "key": "B",
            "text": "Verificar se a autorização necessária foi concedida."
          },
          {
            "key": "C",
            "text": "Assumir que está tudo aprovado."
          },
          {
            "key": "D",
            "text": "Contratar o fornecedor por conta própria."
          }
        ]
      },
      {
        "moduleNumber": 6,
        "moduleTitle": "COMPRAS, ESTOQUE E PROCESSOS",
        "category": "Fornecedores e recebimento",
        "text": "Em um exemplo, o Fornecedor A cobra R$ 300,00 pelos produtos e R$ 20,00 de frete; o B cobra R$ 280,00 e R$ 45,00. O menor custo total é:",
        "options": [
          {
            "key": "A",
            "text": "Do Fornecedor A (R$ 320,00)."
          },
          {
            "key": "B",
            "text": "Do Fornecedor B (R$ 325,00)."
          },
          {
            "key": "C",
            "text": "Do Fornecedor B (R$ 280,00)."
          },
          {
            "key": "D",
            "text": "Dos dois, pois são iguais."
          }
        ]
      },
      {
        "moduleNumber": 6,
        "moduleTitle": "COMPRAS, ESTOQUE E PROCESSOS",
        "category": "Fornecedores e recebimento",
        "text": "Ao receber uma entrega, é importante:",
        "options": [
          {
            "key": "A",
            "text": "Conferir quantidade, descrição, embalagens e documentos com o pedido."
          },
          {
            "key": "B",
            "text": "Registrar a entrada sem conferir."
          },
          {
            "key": "C",
            "text": "Descartar a nota fiscal."
          },
          {
            "key": "D",
            "text": "Assinar sem olhar os itens."
          }
        ]
      },
      {
        "moduleNumber": 6,
        "moduleTitle": "COMPRAS, ESTOQUE E PROCESSOS",
        "category": "Fornecedores e recebimento",
        "text": "Se a entrega chega com produtos faltando, o profissional deve:",
        "options": [
          {
            "key": "A",
            "text": "Alterar o registro para esconder a diferença."
          },
          {
            "key": "B",
            "text": "Ignorar a falta."
          },
          {
            "key": "C",
            "text": "Cancelar o pedido sem autorização."
          },
          {
            "key": "D",
            "text": "Registrar a divergência e comunicar o responsável."
          }
        ]
      },
      {
        "moduleNumber": 6,
        "moduleTitle": "COMPRAS, ESTOQUE E PROCESSOS",
        "category": "Estoque e processos",
        "text": "O estoque mínimo é:",
        "options": [
          {
            "key": "A",
            "text": "Uma autorização automática de compra."
          },
          {
            "key": "B",
            "text": "Uma referência que sinaliza a necessidade de atenção para possível reposição."
          },
          {
            "key": "C",
            "text": "A quantidade máxima possível."
          },
          {
            "key": "D",
            "text": "Um valor igual para todas as empresas."
          }
        ]
      },
      {
        "moduleNumber": 6,
        "moduleTitle": "COMPRAS, ESTOQUE E PROCESSOS",
        "category": "Estoque e processos",
        "text": "Um estoque começa com 20 unidades, recebe 15 e tem saída de 8. O saldo registrado é:",
        "options": [
          {
            "key": "A",
            "text": "43 unidades."
          },
          {
            "key": "B",
            "text": "13 unidades."
          },
          {
            "key": "C",
            "text": "27 unidades."
          },
          {
            "key": "D",
            "text": "35 unidades."
          }
        ]
      },
      {
        "moduleNumber": 6,
        "moduleTitle": "COMPRAS, ESTOQUE E PROCESSOS",
        "category": "Estoque e processos",
        "text": "A diferença entre processo e procedimento é que:",
        "options": [
          {
            "key": "A",
            "text": "Processo é o conjunto de etapas relacionadas e procedimento descreve como executar uma atividade."
          },
          {
            "key": "B",
            "text": "São exatamente a mesma coisa."
          },
          {
            "key": "C",
            "text": "Procedimento é só para o estoque."
          },
          {
            "key": "D",
            "text": "Processo é apenas um formulário."
          }
        ]
      },
      {
        "moduleNumber": 7,
        "moduleTitle": "RECURSOS HUMANOS PARA O ADMINISTRATIVO",
        "category": "Fundamentos de RH",
        "text": "Qual atividade pode fazer parte do apoio administrativo ao RH?",
        "options": [
          {
            "key": "A",
            "text": "Decidir quem será contratado."
          },
          {
            "key": "B",
            "text": "Aplicar medidas disciplinares."
          },
          {
            "key": "C",
            "text": "Organizar documentos, agendar entrevistas e preparar listas de presença."
          },
          {
            "key": "D",
            "text": "Interpretar questões trabalhistas por conta própria."
          }
        ]
      },
      {
        "moduleNumber": 7,
        "moduleTitle": "RECURSOS HUMANOS PARA O ADMINISTRATIVO",
        "category": "Fundamentos de RH",
        "text": "O Departamento Pessoal (DP) atua principalmente em:",
        "options": [
          {
            "key": "A",
            "text": "Campanhas de vendas."
          },
          {
            "key": "B",
            "text": "Compras de materiais."
          },
          {
            "key": "C",
            "text": "Procedimentos administrativos e legais do vínculo de trabalho, como admissão, folha e férias."
          },
          {
            "key": "D",
            "text": "Suporte de TI."
          }
        ]
      },
      {
        "moduleNumber": 7,
        "moduleTitle": "RECURSOS HUMANOS PARA O ADMINISTRATIVO",
        "category": "Fundamentos de RH",
        "text": "Temas trabalhistas e de folha de pagamento devem:",
        "options": [
          {
            "key": "A",
            "text": "Ser interpretados pelo assistente conforme sua opinião."
          },
          {
            "key": "B",
            "text": "Ser discutidos em redes sociais."
          },
          {
            "key": "C",
            "text": "Seguir a orientação de profissionais ou setores competentes."
          },
          {
            "key": "D",
            "text": "Ser ignorados."
          }
        ]
      },
      {
        "moduleNumber": 7,
        "moduleTitle": "RECURSOS HUMANOS PARA O ADMINISTRATIVO",
        "category": "Recrutamento, admissão e integração",
        "text": "Recrutamento é o processo de:",
        "options": [
          {
            "key": "A",
            "text": "Demitir colaboradores."
          },
          {
            "key": "B",
            "text": "Calcular férias."
          },
          {
            "key": "C",
            "text": "Divulgar uma oportunidade e atrair pessoas com o perfil necessário."
          },
          {
            "key": "D",
            "text": "Arquivar currículos sem uso."
          }
        ]
      },
      {
        "moduleNumber": 7,
        "moduleTitle": "RECURSOS HUMANOS PARA O ADMINISTRATIVO",
        "category": "Recrutamento, admissão e integração",
        "text": "Sobre os documentos de admissão, o assistente deve:",
        "options": [
          {
            "key": "A",
            "text": "Pedir os documentos que achar necessários."
          },
          {
            "key": "B",
            "text": "Compartilhar por contas pessoais."
          },
          {
            "key": "C",
            "text": "Solicitar apenas o que o RH ou o DP orientar oficialmente."
          },
          {
            "key": "D",
            "text": "Definir sozinho a lista de exigências."
          }
        ]
      },
      {
        "moduleNumber": 7,
        "moduleTitle": "RECURSOS HUMANOS PARA O ADMINISTRATIVO",
        "category": "Recrutamento, admissão e integração",
        "text": "Integração (onboarding) é:",
        "options": [
          {
            "key": "A",
            "text": "O encerramento do contrato."
          },
          {
            "key": "B",
            "text": "A avaliação de candidatos."
          },
          {
            "key": "C",
            "text": "O processo de acolhimento e orientação de quem está começando na empresa."
          },
          {
            "key": "D",
            "text": "A conferência de notas fiscais."
          }
        ]
      },
      {
        "moduleNumber": 7,
        "moduleTitle": "RECURSOS HUMANOS PARA O ADMINISTRATIVO",
        "category": "Informações, jornada e sigilo",
        "text": "Ao perceber que o registro de ponto de um colaborador está divergente, o assistente deve:",
        "options": [
          {
            "key": "A",
            "text": "Alterar o horário para corrigir."
          },
          {
            "key": "B",
            "text": "Ignorar o pedido."
          },
          {
            "key": "C",
            "text": "Orientar o colaborador sobre seus direitos trabalhistas."
          },
          {
            "key": "D",
            "text": "Encaminhar a solicitação ao responsável, sem alterar horários sem autorização."
          }
        ]
      },
      {
        "moduleNumber": 7,
        "moduleTitle": "RECURSOS HUMANOS PARA O ADMINISTRATIVO",
        "category": "Informações, jornada e sigilo",
        "text": "Informações de saúde são:",
        "options": [
          {
            "key": "A",
            "text": "Dados que podem ser compartilhados livremente."
          },
          {
            "key": "B",
            "text": "Irrelevantes para o RH."
          },
          {
            "key": "C",
            "text": "Sempre públicos."
          },
          {
            "key": "D",
            "text": "Dados pessoais sensíveis que exigem proteção reforçada."
          }
        ]
      },
      {
        "moduleNumber": 7,
        "moduleTitle": "RECURSOS HUMANOS PARA O ADMINISTRATIVO",
        "category": "Informações, jornada e sigilo",
        "text": "Ao enviar um documento à pessoa errada, o profissional deve:",
        "options": [
          {
            "key": "A",
            "text": "Ocultar o ocorrido."
          },
          {
            "key": "B",
            "text": "Reenviar o documento a outras pessoas."
          },
          {
            "key": "C",
            "text": "Comunicar o responsável pelo canal interno definido."
          },
          {
            "key": "D",
            "text": "Tentar resolver sozinho uma situação complexa."
          }
        ]
      },
      {
        "moduleNumber": 8,
        "moduleTitle": "ATENDIMENTO AO CLIENTE E RECEPÇÃO",
        "category": "Atendimento e postura",
        "text": "Um bom atendimento envolve:",
        "options": [
          {
            "key": "A",
            "text": "Apenas ser educado."
          },
          {
            "key": "B",
            "text": "Responder qualquer pergunta, mesmo sem saber."
          },
          {
            "key": "C",
            "text": "Encerrar o contato o mais rápido possível."
          },
          {
            "key": "D",
            "text": "Compreender a necessidade, transmitir informações corretas e encaminhar ao setor responsável."
          }
        ]
      },
      {
        "moduleNumber": 8,
        "moduleTitle": "ATENDIMENTO AO CLIENTE E RECEPÇÃO",
        "category": "Atendimento e postura",
        "text": "Quando o profissional não souber uma informação, deve:",
        "options": [
          {
            "key": "A",
            "text": "Inventar uma resposta."
          },
          {
            "key": "B",
            "text": "Dizer que o cliente está errado."
          },
          {
            "key": "C",
            "text": "Ignorar a pergunta."
          },
          {
            "key": "D",
            "text": "Confirmá-la com a fonte adequada ou encaminhar ao setor responsável."
          }
        ]
      },
      {
        "moduleNumber": 8,
        "moduleTitle": "ATENDIMENTO AO CLIENTE E RECEPÇÃO",
        "category": "Atendimento e postura",
        "text": "Qual é uma expressão adequada de atendimento?",
        "options": [
          {
            "key": "A",
            "text": "“Isso não é comigo.”"
          },
          {
            "key": "B",
            "text": "“Vou encaminhar sua solicitação ao setor responsável.”"
          },
          {
            "key": "C",
            "text": "“Não sei e não vou procurar.”"
          },
          {
            "key": "D",
            "text": "“Volte outro dia.”"
          }
        ]
      },
      {
        "moduleNumber": 8,
        "moduleTitle": "ATENDIMENTO AO CLIENTE E RECEPÇÃO",
        "category": "Presencial, telefone e canais digitais",
        "text": "Quando a pessoa procurada não está disponível, o recepcionista deve:",
        "options": [
          {
            "key": "A",
            "text": "Informar a localização do funcionário a qualquer visitante."
          },
          {
            "key": "B",
            "text": "Oferecer registrar um recado ou verificar a possibilidade de agendamento, sem prometer retorno não confirmado."
          },
          {
            "key": "C",
            "text": "Prometer que ele ligará em um horário."
          },
          {
            "key": "D",
            "text": "Dizer que não vai anotar nada."
          }
        ]
      },
      {
        "moduleNumber": 8,
        "moduleTitle": "ATENDIMENTO AO CLIENTE E RECEPÇÃO",
        "category": "Presencial, telefone e canais digitais",
        "text": "Em um recado telefônico, deve-se registrar:",
        "options": [
          {
            "key": "A",
            "text": "Nome, contato, destinatário, assunto, data e horário e encaminhamento."
          },
          {
            "key": "B",
            "text": "Apenas o horário."
          },
          {
            "key": "C",
            "text": "Opiniões pessoais sobre o cliente."
          },
          {
            "key": "D",
            "text": "Dados sem relação com o assunto."
          }
        ]
      },
      {
        "moduleNumber": 8,
        "moduleTitle": "ATENDIMENTO AO CLIENTE E RECEPÇÃO",
        "category": "Presencial, telefone e canais digitais",
        "text": "Nos canais digitais, deve-se:",
        "options": [
          {
            "key": "A",
            "text": "Enviar documentos por contas pessoais."
          },
          {
            "key": "B",
            "text": "Compartilhar capturas de tela sem autorização."
          },
          {
            "key": "C",
            "text": "Usar muitas gírias e abreviações."
          },
          {
            "key": "D",
            "text": "Usar somente canais autorizados e conferir destinatário e anexos."
          }
        ]
      },
      {
        "moduleNumber": 8,
        "moduleTitle": "ATENDIMENTO AO CLIENTE E RECEPÇÃO",
        "category": "Reclamações, ética e dados",
        "text": "A primeira conduta ao receber uma reclamação é:",
        "options": [
          {
            "key": "A",
            "text": "Discutir com a pessoa."
          },
          {
            "key": "B",
            "text": "Manter a calma e ouvir a pessoa explicar o ocorrido."
          },
          {
            "key": "C",
            "text": "Culpar outro setor."
          },
          {
            "key": "D",
            "text": "Prometer o que não pode garantir."
          }
        ]
      },
      {
        "moduleNumber": 8,
        "moduleTitle": "ATENDIMENTO AO CLIENTE E RECEPÇÃO",
        "category": "Reclamações, ética e dados",
        "text": "Em caso de ameaça ou agressão, o profissional deve:",
        "options": [
          {
            "key": "A",
            "text": "Enfrentar a pessoa."
          },
          {
            "key": "B",
            "text": "Ignorar a situação."
          },
          {
            "key": "C",
            "text": "Encaminhar ao responsável e seguir o protocolo de segurança, sem tentar resolver sozinho."
          },
          {
            "key": "D",
            "text": "Divulgar nas redes sociais."
          }
        ]
      },
      {
        "moduleNumber": 8,
        "moduleTitle": "ATENDIMENTO AO CLIENTE E RECEPÇÃO",
        "category": "Reclamações, ética e dados",
        "text": "No atendimento inclusivo, é adequado:",
        "options": [
          {
            "key": "A",
            "text": "Dirigir-se a outra pessoa em vez da pessoa atendida."
          },
          {
            "key": "B",
            "text": "Fazer comentários sobre características pessoais."
          },
          {
            "key": "C",
            "text": "Perguntar se a pessoa precisa de apoio, em vez de presumir a necessidade."
          },
          {
            "key": "D",
            "text": "Ignorar procedimentos de acessibilidade."
          }
        ]
      },
      {
        "moduleNumber": 9,
        "moduleTitle": "PREPARAÇÃO PARA O PRIMEIRO EMPREGO",
        "category": "Competências e currículo",
        "text": "A falta de experiência formal:",
        "options": [
          {
            "key": "A",
            "text": "Impede qualquer candidatura."
          },
          {
            "key": "B",
            "text": "Não significa ausência de habilidades; atividades acadêmicas e voluntárias podem demonstrar competências."
          },
          {
            "key": "C",
            "text": "Permite inventar experiências."
          },
          {
            "key": "D",
            "text": "Dispensa o currículo."
          }
        ]
      },
      {
        "moduleNumber": 9,
        "moduleTitle": "PREPARAÇÃO PARA O PRIMEIRO EMPREGO",
        "category": "Competências e currículo",
        "text": "O currículo para o primeiro emprego deve:",
        "options": [
          {
            "key": "A",
            "text": "Incluir documentos pessoais e endereço completo."
          },
          {
            "key": "B",
            "text": "Conter informações exageradas."
          },
          {
            "key": "C",
            "text": "Ser objetivo e verdadeiro, sem informações desnecessárias."
          },
          {
            "key": "D",
            "text": "Ser igual para qualquer vaga, sem revisão."
          }
        ]
      },
      {
        "moduleNumber": 9,
        "moduleTitle": "PREPARAÇÃO PARA O PRIMEIRO EMPREGO",
        "category": "Competências e currículo",
        "text": "Um curso que ainda está em andamento deve ser apresentado como:",
        "options": [
          {
            "key": "A",
            "text": "Em andamento."
          },
          {
            "key": "B",
            "text": "Concluído."
          },
          {
            "key": "C",
            "text": "Omitido sempre."
          },
          {
            "key": "D",
            "text": "Certificado."
          }
        ]
      },
      {
        "moduleNumber": 9,
        "moduleTitle": "PREPARAÇÃO PARA O PRIMEIRO EMPREGO",
        "category": "Busca de vagas e candidatura",
        "text": "Para verificar se uma vaga é legítima, deve-se:",
        "options": [
          {
            "key": "A",
            "text": "Pagar uma taxa para garantir a contratação."
          },
          {
            "key": "B",
            "text": "Conferir se a empresa existe e se o anúncio está em um canal oficial."
          },
          {
            "key": "C",
            "text": "Enviar senhas ao recrutador."
          },
          {
            "key": "D",
            "text": "Enviar documentos imediatamente."
          }
        ]
      },
      {
        "moduleNumber": 9,
        "moduleTitle": "PREPARAÇÃO PARA O PRIMEIRO EMPREGO",
        "category": "Busca de vagas e candidatura",
        "text": "Ao adaptar o currículo a uma vaga, o candidato deve:",
        "options": [
          {
            "key": "A",
            "text": "Copiar palavras do anúncio sem entendê-las."
          },
          {
            "key": "B",
            "text": "Inventar experiências."
          },
          {
            "key": "C",
            "text": "Remover a formação."
          },
          {
            "key": "D",
            "text": "Destacar competências verdadeiras relacionadas às atividades anunciadas."
          }
        ]
      },
      {
        "moduleNumber": 9,
        "moduleTitle": "PREPARAÇÃO PARA O PRIMEIRO EMPREGO",
        "category": "Busca de vagas e candidatura",
        "text": "Antes de enviar o e-mail de candidatura, deve-se conferir:",
        "options": [
          {
            "key": "A",
            "text": "Apenas o tamanho da fonte."
          },
          {
            "key": "B",
            "text": "Se o assunto está vazio."
          },
          {
            "key": "C",
            "text": "Nada além do nome."
          },
          {
            "key": "D",
            "text": "Se o currículo está anexado, o destinatário está correto e o arquivo abre."
          }
        ]
      },
      {
        "moduleNumber": 9,
        "moduleTitle": "PREPARAÇÃO PARA O PRIMEIRO EMPREGO",
        "category": "Entrevista, postura e contratação",
        "text": "Para se preparar para uma entrevista, é recomendável:",
        "options": [
          {
            "key": "A",
            "text": "Pesquisar informações públicas sobre a empresa e preparar exemplos verdadeiros."
          },
          {
            "key": "B",
            "text": "Decorar respostas que não correspondem à realidade."
          },
          {
            "key": "C",
            "text": "Não ler o anúncio da vaga."
          },
          {
            "key": "D",
            "text": "Chegar sem os documentos."
          }
        ]
      },
      {
        "moduleNumber": 9,
        "moduleTitle": "PREPARAÇÃO PARA O PRIMEIRO EMPREGO",
        "category": "Entrevista, postura e contratação",
        "text": "Em uma entrevista on-line, deve-se:",
        "options": [
          {
            "key": "A",
            "text": "Gravar a conversa sem autorização."
          },
          {
            "key": "B",
            "text": "Deixar a câmera desligada sem avisar."
          },
          {
            "key": "C",
            "text": "Ignorar problemas técnicos."
          },
          {
            "key": "D",
            "text": "Verificar conexão, câmera e microfone e entrar com antecedência."
          }
        ]
      },
      {
        "moduleNumber": 9,
        "moduleTitle": "PREPARAÇÃO PARA O PRIMEIRO EMPREGO",
        "category": "Entrevista, postura e contratação",
        "text": "Antes de assinar documentos de contratação, é recomendável:",
        "options": [
          {
            "key": "A",
            "text": "Ler os documentos e esclarecer dúvidas sobre as condições."
          },
          {
            "key": "B",
            "text": "Assinar sem ler."
          },
          {
            "key": "C",
            "text": "Compartilhar senhas."
          },
          {
            "key": "D",
            "text": "Aceitar sem perguntar nada."
          }
        ]
      },
      {
        "moduleNumber": 10,
        "moduleTitle": "DESAFIO FINAL: SIMULAÇÃO ADMINISTRATIVA",
        "category": "Expediente e atendimento",
        "text": "Antes de começar as tarefas do dia, o assistente deve:",
        "options": [
          {
            "key": "A",
            "text": "Executar a primeira que aparecer."
          },
          {
            "key": "B",
            "text": "Ignorar prazos."
          },
          {
            "key": "C",
            "text": "Deixar as pendências sem registro."
          },
          {
            "key": "D",
            "text": "Compreender cada demanda, verificar prazos e identificar prioridades."
          }
        ]
      },
      {
        "moduleNumber": 10,
        "moduleTitle": "DESAFIO FINAL: SIMULAÇÃO ADMINISTRATIVA",
        "category": "Expediente e atendimento",
        "text": "Ao receber uma solicitação de confirmação de agendamento, o assistente deve:",
        "options": [
          {
            "key": "A",
            "text": "Confirmar sem consultar."
          },
          {
            "key": "B",
            "text": "Prometer um horário qualquer."
          },
          {
            "key": "C",
            "text": "Verificar a agenda autorizada antes de confirmar."
          },
          {
            "key": "D",
            "text": "Ignorar o contato."
          }
        ]
      },
      {
        "moduleNumber": 10,
        "moduleTitle": "DESAFIO FINAL: SIMULAÇÃO ADMINISTRATIVA",
        "category": "Expediente e atendimento",
        "text": "Quando não há informação suficiente para confirmar algo, deve-se:",
        "options": [
          {
            "key": "A",
            "text": "Inventar uma resposta."
          },
          {
            "key": "B",
            "text": "Não responder."
          },
          {
            "key": "C",
            "text": "Verificar o registro com o setor responsável antes de dar retorno definitivo."
          },
          {
            "key": "D",
            "text": "Enviar a confirmação para agradar."
          }
        ]
      },
      {
        "moduleNumber": 10,
        "moduleTitle": "DESAFIO FINAL: SIMULAÇÃO ADMINISTRATIVA",
        "category": "Compras, estoque e financeiro",
        "text": "A quantidade mínima de referência de um material:",
        "options": [
          {
            "key": "A",
            "text": "Não autoriza automaticamente uma compra."
          },
          {
            "key": "B",
            "text": "Autoriza a compra automática."
          },
          {
            "key": "C",
            "text": "Dispensa aprovação."
          },
          {
            "key": "D",
            "text": "É igual para todos os materiais."
          }
        ]
      },
      {
        "moduleNumber": 10,
        "moduleTitle": "DESAFIO FINAL: SIMULAÇÃO ADMINISTRATIVA",
        "category": "Compras, estoque e financeiro",
        "text": "No exemplo da simulação, as canetas pedidas (10) chegam em quantidade menor (8). O assistente deve:",
        "options": [
          {
            "key": "A",
            "text": "Registrar a divergência e informar o responsável."
          },
          {
            "key": "B",
            "text": "Alterar o registro para 10."
          },
          {
            "key": "C",
            "text": "Ignorar a diferença."
          },
          {
            "key": "D",
            "text": "Cancelar o pedido."
          }
        ]
      },
      {
        "moduleNumber": 10,
        "moduleTitle": "DESAFIO FINAL: SIMULAÇÃO ADMINISTRATIVA",
        "category": "Compras, estoque e financeiro",
        "text": "Registrar uma despesa e autorizar um pagamento:",
        "options": [
          {
            "key": "A",
            "text": "São exatamente a mesma coisa."
          },
          {
            "key": "B",
            "text": "São atividades diferentes; a autorização depende da alçada definida pela organização."
          },
          {
            "key": "C",
            "text": "Podem ser feitas por qualquer pessoa."
          },
          {
            "key": "D",
            "text": "Dispensam documentos."
          }
        ]
      },
      {
        "moduleNumber": 10,
        "moduleTitle": "DESAFIO FINAL: SIMULAÇÃO ADMINISTRATIVA",
        "category": "RH, comunicação e melhoria",
        "text": "Os documentos admissionais devem ser:",
        "options": [
          {
            "key": "A",
            "text": "Compartilhados em grupos informais."
          },
          {
            "key": "B",
            "text": "Guardados em qualquer pasta."
          },
          {
            "key": "C",
            "text": "Tratados conforme a orientação do RH e guardados em local de acesso restrito."
          },
          {
            "key": "D",
            "text": "Definidos pelo assistente."
          }
        ]
      },
      {
        "moduleNumber": 10,
        "moduleTitle": "DESAFIO FINAL: SIMULAÇÃO ADMINISTRATIVA",
        "category": "RH, comunicação e melhoria",
        "text": "Ao registrar pendências, deve-se:",
        "options": [
          {
            "key": "A",
            "text": "Marcar tudo como concluído."
          },
          {
            "key": "B",
            "text": "Apagar pendências antigas."
          },
          {
            "key": "C",
            "text": "Deixar sem próximo passo."
          },
          {
            "key": "D",
            "text": "Refletir o que realmente aconteceu, sem marcar como concluída antes de confirmar."
          }
        ]
      },
      {
        "moduleNumber": 10,
        "moduleTitle": "DESAFIO FINAL: SIMULAÇÃO ADMINISTRATIVA",
        "category": "RH, comunicação e melhoria",
        "text": "Uma sugestão de melhoria deve ser:",
        "options": [
          {
            "key": "A",
            "text": "Implementada imediatamente por conta própria."
          },
          {
            "key": "B",
            "text": "Guardada sem registro."
          },
          {
            "key": "C",
            "text": "Apresentada ao responsável e implementada somente conforme a autorização da empresa."
          },
          {
            "key": "D",
            "text": "Divulgada a clientes."
          }
        ]
      }
    ]
  },
  "rh": {
    "title": "Gest\u00e3o de Recursos Humanos",
    "modules": [
      {
        "number": 1,
        "title": "Fundamentos da Gestão de Recursos Humanos"
      },
      {
        "number": 2,
        "title": "Recrutamento e Seleção de Pessoas"
      },
      {
        "number": 3,
        "title": "Currículo, Entrevistas e Primeiro Emprego"
      },
      {
        "number": 4,
        "title": "Admissão e Documentação de Funcionários"
      },
      {
        "number": 5,
        "title": "Departamento Pessoal: Rotinas Básicas"
      },
      {
        "number": 6,
        "title": "Treinamento, Integração e Desenvolvimento"
      },
      {
        "number": 7,
        "title": "Comunicação, Ética e Relações de Trabalho"
      },
      {
        "number": 8,
        "title": "Clima Organizacional e Gestão de Conflitos"
      },
      {
        "number": 9,
        "title": "Informática e Organização Administrativa em RH"
      },
      {
        "number": 10,
        "title": "Prática Profissional e Preparação para o Mercado"
      }
    ],
    "questions": [
      {
        "moduleNumber": 1,
        "moduleTitle": "Fundamentos da Gestão de Recursos Humanos",
        "category": "### Questionário do Módulo 1",
        "text": "Qual é a principal diferença entre Recursos Humanos (RH) e Departamento Pessoal (DP)?",
        "options": [
          {
            "key": "A",
            "text": "O Departamento Pessoal é responsável pelas rotinas administrativas e legais relacionadas ao vínculo empregatício."
          },
          {
            "key": "B",
            "text": "O Departamento Pessoal cuida exclusivamente da divulgação de produtos e do relacionamento com clientes."
          },
          {
            "key": "C",
            "text": "O Departamento Pessoal não trabalha com documentos dos funcionários, atuando apenas em treinamentos."
          },
          {
            "key": "D",
            "text": "O Departamento Pessoal só atua quando o funcionário se aposenta ou deixa a empresa."
          }
        ]
      },
      {
        "moduleNumber": 1,
        "moduleTitle": "Fundamentos da Gestão de Recursos Humanos",
        "category": "### Questionário do Módulo 1",
        "text": "Comunicação clara e organização são exemplos de competências:",
        "options": [
          {
            "key": "A",
            "text": "Exclusivamente técnicas, relacionadas a programas e equipamentos."
          },
          {
            "key": "B",
            "text": "Comportamentais."
          },
          {
            "key": "C",
            "text": "Proibidas na área de Recursos Humanos por exigirem sigilo."
          },
          {
            "key": "D",
            "text": "Necessárias apenas para gestores e diretores."
          }
        ]
      },
      {
        "moduleNumber": 1,
        "moduleTitle": "Fundamentos da Gestão de Recursos Humanos",
        "category": "### Questionário do Módulo 1",
        "text": "Ao trabalhar com informações dos funcionários, o profissional de RH deve:",
        "options": [
          {
            "key": "A",
            "text": "Compartilhar os casos com colegas de outros setores para pedir opiniões."
          },
          {
            "key": "B",
            "text": "Divulgar os salários dos funcionários para toda a equipe, garantindo transparência."
          },
          {
            "key": "C",
            "text": "Preservar a confidencialidade e compartilhar informações somente com pessoas autorizadas."
          },
          {
            "key": "D",
            "text": "Enviar dados por aplicativos pessoais para agilizar o atendimento."
          }
        ]
      },
      {
        "moduleNumber": 2,
        "moduleTitle": "Recrutamento e Seleção de Pessoas",
        "category": "### Questionário do Módulo 2",
        "text": "Qual documento formaliza a solicitação de contratação de um funcionário antes da abertura do processo seletivo?",
        "options": [
          {
            "key": "A",
            "text": "Declaração de vínculo empregatício do funcionário."
          },
          {
            "key": "B",
            "text": "Ata da reunião semanal do setor solicitante."
          },
          {
            "key": "C",
            "text": "Ficha de controle de ponto do mês anterior."
          },
          {
            "key": "D",
            "text": "Requisição de pessoal."
          }
        ]
      },
      {
        "moduleNumber": 2,
        "moduleTitle": "Recrutamento e Seleção de Pessoas",
        "category": "### Questionário do Módulo 2",
        "text": "O que são requisitos obrigatórios em uma vaga de emprego?",
        "options": [
          {
            "key": "A",
            "text": "Diferenciais que valorizam a candidatura, mas não são indispensáveis."
          },
          {
            "key": "B",
            "text": "Qualidades que o recrutador escolhe livremente para cada candidato."
          },
          {
            "key": "C",
            "text": "Exigências aplicáveis apenas às vagas de recrutamento interno."
          },
          {
            "key": "D",
            "text": "Condições indispensáveis para o exercício da função."
          }
        ]
      },
      {
        "moduleNumber": 2,
        "moduleTitle": "Recrutamento e Seleção de Pessoas",
        "category": "### Questionário do Módulo 2",
        "text": "Durante uma entrevista de emprego, perguntar a uma candidata se ela pretende ter filhos é:",
        "options": [
          {
            "key": "A",
            "text": "Adequado, pois permite à empresa planejar antecipadamente a equipe."
          },
          {
            "key": "B",
            "text": "Obrigatório em todas as entrevistas realizadas pelo RH."
          },
          {
            "key": "C",
            "text": "Inadequado, pois não está relacionado às competências profissionais e pode gerar discriminação."
          },
          {
            "key": "D",
            "text": "Permitido, desde que a resposta seja registrada em ata."
          }
        ]
      },
      {
        "moduleNumber": 3,
        "moduleTitle": "Currículo, Entrevistas e Primeiro Emprego",
        "category": "### Questionário do Módulo 3",
        "text": "Qual é o principal objetivo de um currículo profissional?",
        "options": [
          {
            "key": "A",
            "text": "Garantir a contratação imediata do candidato."
          },
          {
            "key": "B",
            "text": "Despertar o interesse da empresa e possibilitar um convite para entrevista."
          },
          {
            "key": "C",
            "text": "Apresentar todos os documentos pessoais do candidato, incluindo CPF e RG."
          },
          {
            "key": "D",
            "text": "Substituir a entrevista e eliminar as demais etapas do processo seletivo."
          }
        ]
      },
      {
        "moduleNumber": 3,
        "moduleTitle": "Currículo, Entrevistas e Primeiro Emprego",
        "category": "### Questionário do Módulo 3",
        "text": "Em uma entrevista de emprego on-line, o candidato deve:",
        "options": [
          {
            "key": "A",
            "text": "Utilizar o celular para realizar outras atividades enquanto o entrevistador fala."
          },
          {
            "key": "B",
            "text": "Manter a câmera desligada durante toda a conversa, independentemente das orientações recebidas."
          },
          {
            "key": "C",
            "text": "Testar a conexão com a internet, a câmera e o microfone e escolher um ambiente silencioso."
          },
          {
            "key": "D",
            "text": "Entrar no link da entrevista sem conferir o horário combinado."
          }
        ]
      },
      {
        "moduleNumber": 3,
        "moduleTitle": "Currículo, Entrevistas e Primeiro Emprego",
        "category": "### Questionário do Módulo 3",
        "text": "Como deve ser encarada uma empresa que cobra uma taxa para permitir a participação em um processo seletivo?",
        "options": [
          {
            "key": "A",
            "text": "Com confiança, pois a cobrança demonstra que o processo é sério."
          },
          {
            "key": "B",
            "text": "Com desconfiança, pois a exigência de pagamento para participar de uma seleção pode indicar uma fraude."
          },
          {
            "key": "C",
            "text": "Com indiferença, pois essa cobrança é uma prática comum em todas as empresas."
          },
          {
            "key": "D",
            "text": "Como prioridade, pois processos pagos costumam ser mais rápidos."
          }
        ]
      },
      {
        "moduleNumber": 4,
        "moduleTitle": "Admissão e Documentação de Funcionários",
        "category": "### Questionário do Módulo 4",
        "text": "Quando deve ser realizado o exame médico admissional, com emissão do Atestado de Saúde Ocupacional (ASO)?",
        "options": [
          {
            "key": "A",
            "text": "Antes de o empregado iniciar suas atividades, conforme as exigências aplicáveis."
          },
          {
            "key": "B",
            "text": "Somente depois de seis meses de trabalho na empresa."
          },
          {
            "key": "C",
            "text": "Apenas quando o empregado solicitar o exame por escrito."
          },
          {
            "key": "D",
            "text": "No último dia do contrato de trabalho."
          }
        ]
      },
      {
        "moduleNumber": 4,
        "moduleTitle": "Admissão e Documentação de Funcionários",
        "category": "### Questionário do Módulo 4",
        "text": "Quem deve ser responsável pelo envio das informações ao eSocial?",
        "options": [
          {
            "key": "A",
            "text": "Qualquer funcionário, mesmo sem autorização ou orientação."
          },
          {
            "key": "B",
            "text": "Uma pessoa autorizada e habilitada, geralmente vinculada ao Departamento Pessoal ou à contabilidade."
          },
          {
            "key": "C",
            "text": "O próprio candidato, de sua residência, antes de ser admitido."
          },
          {
            "key": "D",
            "text": "O recepcionista da empresa, mesmo sem orientação técnica."
          }
        ]
      },
      {
        "moduleNumber": 4,
        "moduleTitle": "Admissão e Documentação de Funcionários",
        "category": "### Questionário do Módulo 4",
        "text": "O princípio da necessidade, previsto na Lei Geral de Proteção de Dados Pessoais (LGPD), significa que a empresa deve:",
        "options": [
          {
            "key": "A",
            "text": "Coletar somente os dados pessoais necessários para a finalidade pretendida."
          },
          {
            "key": "B",
            "text": "Coletar o maior número possível de informações sobre o empregado."
          },
          {
            "key": "C",
            "text": "Armazenar todos os dados por tempo indeterminado, sem revisão."
          },
          {
            "key": "D",
            "text": "Compartilhar os dados com qualquer setor que os solicitar."
          }
        ]
      },
      {
        "moduleNumber": 5,
        "moduleTitle": "Departamento Pessoal: Rotinas Básicas",
        "category": "### Questionário do Módulo 5",
        "text": "O que significa salário líquido?",
        "options": [
          {
            "key": "A",
            "text": "O valor total dos rendimentos antes dos descontos."
          },
          {
            "key": "B",
            "text": "O valor que a empresa deposita mensalmente no FGTS."
          },
          {
            "key": "C",
            "text": "O valor recebido exclusivamente como décimo terceiro salário."
          },
          {
            "key": "D",
            "text": "O valor que o funcionário recebe após a aplicação dos descontos pertinentes."
          }
        ]
      },
      {
        "moduleNumber": 5,
        "moduleTitle": "Departamento Pessoal: Rotinas Básicas",
        "category": "### Questionário do Módulo 5",
        "text": "Como funciona, em regra, o depósito do Fundo de Garantia do Tempo de Serviço (FGTS)?",
        "options": [
          {
            "key": "A",
            "text": "A empresa realiza o depósito, sem descontar esse valor diretamente do salário do empregado."
          },
          {
            "key": "B",
            "text": "O valor é integralmente descontado do salário líquido do trabalhador."
          },
          {
            "key": "C",
            "text": "O empregado realiza o pagamento diretamente ao banco."
          },
          {
            "key": "D",
            "text": "O benefício existe somente para contratos de experiência."
          }
        ]
      },
      {
        "moduleNumber": 5,
        "moduleTitle": "Departamento Pessoal: Rotinas Básicas",
        "category": "### Questionário do Módulo 5",
        "text": "Quem deve realizar ou conferir os cálculos oficiais da folha de pagamento e da rescisão contratual?",
        "options": [
          {
            "key": "A",
            "text": "Qualquer pessoa, utilizando valores lembrados de memória."
          },
          {
            "key": "B",
            "text": "O próprio funcionário, utilizando apenas uma calculadora."
          },
          {
            "key": "C",
            "text": "Um estagiário, sem necessidade de conferência posterior."
          },
          {
            "key": "D",
            "text": "Um profissional responsável ou sistema adequado, considerando as regras vigentes e a conferência necessária."
          }
        ]
      },
      {
        "moduleNumber": 6,
        "moduleTitle": "Treinamento, Integração e Desenvolvimento",
        "category": "### Questionário do Módulo 6",
        "text": "Qual é o principal objetivo da integração de novos funcionários, também chamada de onboarding?",
        "options": [
          {
            "key": "A",
            "text": "Receber o novo funcionário e ajudá-lo a se adaptar à empresa, à equipe e às atividades profissionais."
          },
          {
            "key": "B",
            "text": "Avaliar se o funcionário deve ser desligado ao final da primeira semana."
          },
          {
            "key": "C",
            "text": "Calcular o décimo terceiro salário e as férias proporcionais do empregado."
          },
          {
            "key": "D",
            "text": "Substituir todo o treinamento técnico por uma única palestra."
          }
        ]
      },
      {
        "moduleNumber": 6,
        "moduleTitle": "Treinamento, Integração e Desenvolvimento",
        "category": "### Questionário do Módulo 6",
        "text": "Qual é a principal diferença entre treinamento e desenvolvimento profissional?",
        "options": [
          {
            "key": "A",
            "text": "O desenvolvimento busca preparar o profissional para o crescimento e para responsabilidades futuras, em uma perspectiva de prazo mais amplo."
          },
          {
            "key": "B",
            "text": "O desenvolvimento trata exclusivamente das tarefas que serão executadas no dia seguinte."
          },
          {
            "key": "C",
            "text": "O desenvolvimento não envolve aprendizagem nem aprimoramento de competências."
          },
          {
            "key": "D",
            "text": "O desenvolvimento é destinado obrigatoriamente apenas a gestores e diretores."
          }
        ]
      },
      {
        "moduleNumber": 6,
        "moduleTitle": "Treinamento, Integração e Desenvolvimento",
        "category": "### Questionário do Módulo 6",
        "text": "Ao avaliar o desempenho de um funcionário, o gestor deve:",
        "options": [
          {
            "key": "A",
            "text": "Utilizar critérios claros, relacionados às atividades da função, com base em exemplos observáveis."
          },
          {
            "key": "B",
            "text": "Avaliar o funcionário conforme a simpatia pessoal que sente por ele."
          },
          {
            "key": "C",
            "text": "Comparar o desempenho profissional com a vida pessoal de outros colegas."
          },
          {
            "key": "D",
            "text": "Basear a avaliação em boatos e comentários informais."
          }
        ]
      },
      {
        "moduleNumber": 7,
        "moduleTitle": "Comunicação, Ética e Relações de Trabalho",
        "category": "### Questionário do Módulo 7",
        "text": "Antes de enviar um e-mail profissional com arquivos anexados, o funcionário deve:",
        "options": [
          {
            "key": "A",
            "text": "Copiar todos os setores da empresa, independentemente do assunto."
          },
          {
            "key": "B",
            "text": "Enviar a mensagem sem revisão para economizar tempo."
          },
          {
            "key": "C",
            "text": "Conferir o destinatário, o conteúdo da mensagem e os arquivos anexados."
          },
          {
            "key": "D",
            "text": "Utilizar gírias e abreviações para tornar a comunicação mais rápida."
          }
        ]
      },
      {
        "moduleNumber": 7,
        "moduleTitle": "Comunicação, Ética e Relações de Trabalho",
        "category": "### Questionário do Módulo 7",
        "text": "Como deve ser tratado um comentário preconceituoso feito no ambiente de trabalho?",
        "options": [
          {
            "key": "A",
            "text": "Deve ser ignorado, pois situações desse tipo são comuns no cotidiano."
          },
          {
            "key": "B",
            "text": "Deve ser repetido em tom de brincadeira para aliviar o ambiente."
          },
          {
            "key": "C",
            "text": "Deve ser tratado com seriedade, acolhendo a pessoa afetada e encaminhando a situação ao responsável adequado."
          },
          {
            "key": "D",
            "text": "Deve ser utilizado como critério para avaliar negativamente a pessoa ofendida."
          }
        ]
      },
      {
        "moduleNumber": 7,
        "moduleTitle": "Comunicação, Ética e Relações de Trabalho",
        "category": "### Questionário do Módulo 7",
        "text": "Qual situação corresponde à definição de assédio moral apresentada no questionário?",
        "options": [
          {
            "key": "A",
            "text": "Uma cobrança respeitosa e pontual sobre o cumprimento de um prazo."
          },
          {
            "key": "B",
            "text": "Uma discordância isolada sobre a forma de executar uma atividade."
          },
          {
            "key": "C",
            "text": "Um feedback respeitoso sobre um erro profissional."
          },
          {
            "key": "D",
            "text": "A exposição repetida de uma pessoa a situações humilhantes ou constrangedoras."
          }
        ]
      },
      {
        "moduleNumber": 8,
        "moduleTitle": "Clima Organizacional e Gestão de Conflitos",
        "category": "### Questionário do Módulo 8",
        "text": "O que significa engajamento profissional?",
        "options": [
          {
            "key": "A",
            "text": "Apenas a satisfação do funcionário com o valor do salário."
          },
          {
            "key": "B",
            "text": "O envolvimento e o comprometimento do profissional com o trabalho e a organização."
          },
          {
            "key": "C",
            "text": "A ausência completa de conflitos entre todos os colegas."
          },
          {
            "key": "D",
            "text": "A quantidade de horas trabalhadas além da jornada habitual."
          }
        ]
      },
      {
        "moduleNumber": 8,
        "moduleTitle": "Clima Organizacional e Gestão de Conflitos",
        "category": "### Questionário do Módulo 8",
        "text": "Como os conflitos devem ser compreendidos no ambiente de trabalho?",
        "options": [
          {
            "key": "A",
            "text": "Como sinais de má-fé em todas as situações."
          },
          {
            "key": "B",
            "text": "Como situações que podem ocorrer naturalmente, cuja condução e resolução são importantes."
          },
          {
            "key": "C",
            "text": "Como acontecimentos sempre proibidos por lei e que exigem punição imediata."
          },
          {
            "key": "D",
            "text": "Como problemas que devem ser resolvidos exclusivamente ignorando os envolvidos."
          }
        ]
      },
      {
        "moduleNumber": 8,
        "moduleTitle": "Clima Organizacional e Gestão de Conflitos",
        "category": "### Questionário do Módulo 8",
        "text": "Após a realização de uma pesquisa de clima organizacional, qual deve ser uma das principais providências?",
        "options": [
          {
            "key": "A",
            "text": "Guardar os resultados e não compartilhar nenhuma conclusão."
          },
          {
            "key": "B",
            "text": "Punir os funcionários que atribuíram notas baixas."
          },
          {
            "key": "C",
            "text": "Apresentar os resultados de forma adequada e elaborar um plano de ação com responsáveis e prazos."
          },
          {
            "key": "D",
            "text": "Aplicar outra pesquisa sem analisar os resultados anteriores."
          }
        ]
      },
      {
        "moduleNumber": 9,
        "moduleTitle": "Informática e Organização Administrativa em RH",
        "category": "### Questionário do Módulo 9",
        "text": "Qual é a principal vantagem de padronizar os nomes de arquivos e pastas digitais?",
        "options": [
          {
            "key": "A",
            "text": "Ocultar documentos importantes de pessoas que não têm autorização."
          },
          {
            "key": "B",
            "text": "Facilitar a localização dos documentos e reduzir a possibilidade de erros."
          },
          {
            "key": "C",
            "text": "Aumentar o tamanho dos arquivos e a capacidade de armazenamento."
          },
          {
            "key": "D",
            "text": "Eliminar a necessidade de realizar cópias de segurança."
          }
        ]
      },
      {
        "moduleNumber": 9,
        "moduleTitle": "Informática e Organização Administrativa em RH",
        "category": "### Questionário do Módulo 9",
        "text": "Quais informações são importantes para organizar uma agenda de entrevistas de emprego?",
        "options": [
          {
            "key": "A",
            "text": "Apenas o nome do candidato."
          },
          {
            "key": "B",
            "text": "Somente o telefone do gestor e o ramal do RH."
          },
          {
            "key": "C",
            "text": "A lista de salários e benefícios de cada vaga."
          },
          {
            "key": "D",
            "text": "A data, o horário, o local, o nome do candidato e o responsável pela entrevista."
          }
        ]
      },
      {
        "moduleNumber": 9,
        "moduleTitle": "Informática e Organização Administrativa em RH",
        "category": "### Questionário do Módulo 9",
        "text": "Ao receber um e-mail suspeito com um link para atualizar dados profissionais, o assistente de RH deve:",
        "options": [
          {
            "key": "A",
            "text": "Evitar clicar no link e comunicar a situação ao responsável pela área de Tecnologia da Informação ou segurança."
          },
          {
            "key": "B",
            "text": "Clicar no link para verificar se a página é verdadeira."
          },
          {
            "key": "C",
            "text": "Encaminhar a mensagem para todos os funcionários sem verificar sua origem."
          },
          {
            "key": "D",
            "text": "Preencher os dados solicitados para evitar um possível bloqueio."
          }
        ]
      },
      {
        "moduleNumber": 10,
        "moduleTitle": "Prática Profissional e Preparação para o Mercado",
        "category": "### Questionário do Módulo 10",
        "text": "Qual é uma boa maneira de organizar as atividades durante o expediente?",
        "options": [
          {
            "key": "A",
            "text": "Atender somente às pessoas que fizerem solicitações primeiro, sem planejamento."
          },
          {
            "key": "B",
            "text": "Adiar todas as tarefas que apresentarem maior dificuldade."
          },
          {
            "key": "C",
            "text": "Listar as prioridades, organizar as tarefas e revisar o trabalho realizado ao final do dia."
          },
          {
            "key": "D",
            "text": "Trabalhar sem agenda ou registro de atividades para manter a flexibilidade."
          }
        ]
      },
      {
        "moduleNumber": 10,
        "moduleTitle": "Prática Profissional e Preparação para o Mercado",
        "category": "### Questionário do Módulo 10",
        "text": "Como devem ser elaboradas e emitidas declarações oficiais da empresa?",
        "options": [
          {
            "key": "A",
            "text": "Podem ser assinadas por qualquer pessoa que tenha acesso ao modelo."
          },
          {
            "key": "B",
            "text": "Devem seguir o modelo e as autorizações da empresa, utilizando informações verdadeiras e devidamente conferidas."
          },
          {
            "key": "C",
            "text": "Podem conter informações aproximadas quando os dados exatos não estiverem disponíveis."
          },
          {
            "key": "D",
            "text": "Devem ser emitidas sem conferência para acelerar o atendimento."
          }
        ]
      },
      {
        "moduleNumber": 10,
        "moduleTitle": "Prática Profissional e Preparação para o Mercado",
        "category": "### Questionário do Módulo 10",
        "text": "Ao se candidatar a uma vaga na área de Recursos Humanos, o candidato deve:",
        "options": [
          {
            "key": "A",
            "text": "Utilizar exatamente o mesmo currículo para todas as oportunidades, sem revisões."
          },
          {
            "key": "B",
            "text": "Incluir informações inventadas para aumentar as chances de contratação."
          },
          {
            "key": "C",
            "text": "Adaptar o currículo à vaga, destacando as competências e qualificações relacionadas à função."
          },
          {
            "key": "D",
            "text": "Omitir os cursos realizados para apresentar um currículo mais simples."
          }
        ]
      }
    ]
  }
}
