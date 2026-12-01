const moduleTitles = [
  'Raízes: indígenas, africanos e europeus',
  'Colônia e Império: fé, arte e língua',
  'Modernismo, rádio e música popular',
  'Cultura popular e regional',
  'Brasil contemporâneo e patrimônio',
]

const questionGroups = [
  [
    {
      text: 'Segundo o Censo 2022 do IBGE, quantas etnias indígenas existem no Brasil?',
      options: [
        '391',
        '50',
        '1.000',
        '12',
      ],
    },
    {
      text: 'Qual destas palavras tem origem tupi?',
      options: [
        'Saudade',
        'Cafuné',
        'Capivara',
        'Igreja',
      ],
    },
    {
      text: 'O Dia Nacional de Zumbi e da Consciência Negra, feriado nacional, é comemorado em:',
      options: [
        '13 de maio',
        '7 de setembro',
        '21 de abril',
        '20 de novembro',
      ],
    },
    {
      text: 'A ideia de que o Brasil nasceu de uma "mistura harmoniosa de três raças":',
      options: [
        'É totalmente verdadeira',
        'Esconde a violência da escravidão e da perda de terras indígenas',
        'Foi comprovada pelo Censo',
        'Não tem relação com a história',
      ],
    },
    {
      text: 'O candomblé é:',
      options: [
        'Uma religião de matriz africana, parte da cultura brasileira',
        'Uma dança indígena',
        'Um prato típico',
        'Uma festa portuguesa',
      ],
    },
  ],
  [
    {
      text: 'Qual artista é conhecido pelos profetas de pedra-sabão de Congonhas (MG)?',
      options: [
        'Tarsila do Amaral',
        'Aleijadinho',
        'Di Cavalcanti',
        'Pedro Américo',
      ],
    },
    {
      text: 'A primeira cidade brasileira reconhecida como Patrimônio Mundial pela UNESCO, em 1980, foi:',
      options: [
        'Rio de Janeiro',
        'Brasília',
        'São Paulo',
        'Ouro Preto',
      ],
    },
    {
      text: 'A "língua geral", muito falada no Brasil colonial, tinha base:',
      options: [
        'No tupi',
        'No latim',
        'No francês',
        'No espanhol',
      ],
    },
    {
      text: 'No romantismo, obras como Iracema e O Guarani representaram o indígena como:',
      options: [
        'Um povo extinto',
        'Um herói idealizado',
        'Um inimigo da nação',
        'Um imigrante',
      ],
    },
    {
      text: 'A Lei Áurea, que aboliu a escravidão no Brasil, é de:',
      options: [
        '1822',
        '1500',
        '1888',
        '1922',
      ],
    },
  ],
  [
    {
      text: 'A Semana de Arte Moderna aconteceu em 1922 no:',
      options: [
        'Theatro Municipal de São Paulo',
        'Maracanã',
        'Palácio do Planalto',
        'Teatro Amazonas',
      ],
    },
    {
      text: 'O Movimento Antropofágico propunha:',
      options: [
        'Rejeitar tudo o que viesse de fora',
        'Copiar a arte europeia',
        'Proibir a música popular',
        '"Devorar" influências estrangeiras para criar algo próprio',
      ],
    },
    {
      text: 'Pelo Telefone, de 1916–1917, é considerado:',
      options: [
        'O primeiro samba gravado',
        'A primeira bossa nova',
        'O hino da Tropicália',
        'Um choro de Pixinguinha',
      ],
    },
    {
      text: 'Chega de Saudade (1958), com João Gilberto, marca o início da:',
      options: [
        'Tropicália',
        'Jovem Guarda',
        'Bossa nova',
        'Era do rádio',
      ],
    },
    {
      text: 'Na Tropicália, Caetano Veloso e Gilberto Gil:',
      options: [
        'Recusaram a guitarra elétrica',
        'Misturaram MPB, rock e cultura de massa',
        'Só gravaram música erudita',
        'Criaram o choro',
      ],
    },
  ],
  [
    {
      text: 'Novelas, hits de streaming e reality shows são exemplos de cultura:',
      options: [
        'Erudita',
        'De massa',
        'Indígena',
        'Colonial',
      ],
    },
    {
      text: 'O Festival de Parintins, com os bois Garantido e Caprichoso, acontece no:',
      options: [
        'Rio Grande do Sul',
        'Paraná',
        'Amazonas',
        'Espírito Santo',
      ],
    },
    {
      text: 'Julgar alguém como menos inteligente pelo sotaque é:',
      options: [
        'Preconceito linguístico',
        'Variação linguística',
        'Norma-padrão',
        'Regionalismo',
      ],
    },
    {
      text: 'Qual destes NÃO está entre os bens brasileiros da lista de patrimônio imaterial da UNESCO (até meados de 2026)?',
      options: [
        'Frevo',
        'Roda de capoeira',
        'Círio de Nazaré',
        'Festival de Parintins',
      ],
    },
    {
      text: 'Mandioca, aipim e macaxeira são exemplos de:',
      options: [
        'Erros de português',
        'Palavras estrangeiras',
        'Variação linguística regional',
        'Gírias da internet',
      ],
    },
  ],
  [
    {
      text: 'O órgão federal responsável pelo patrimônio cultural no Brasil é o:',
      options: [
        'IBGE',
        'IPHAN',
        'INSS',
        'INEP',
      ],
    },
    {
      text: 'A proteção legal de um prédio histórico contra destruição ou descaracterização chama-se:',
      options: [
        'Tombamento',
        'Registro',
        'Salvaguarda',
        'Licitação',
      ],
    },
    {
      text: 'O filme brasileiro que ganhou o Oscar de melhor filme internacional em 2025 foi:',
      options: [
        'Cidade de Deus',
        'Central do Brasil',
        'Tropa de Elite',
        'Ainda Estou Aqui',
      ],
    },
    {
      text: 'Segundo a Constituição (art. 216), o patrimônio cultural brasileiro inclui:',
      options: [
        'Só prédios antigos',
        'Só obras de arte de museus',
        'Bens materiais e imateriais',
        'Apenas festas religiosas',
      ],
    },
    {
      text: 'Ao visitar uma comunidade quilombola com turistas, o correto é:',
      options: [
        'Fotografar todos sem pedir',
        'Combinar com a liderança e pedir autorização antes de fotografar',
        'Tratar a comunidade como atração',
        'Entrar em qualquer lugar',
      ],
    },
  ],
]

export const culturaBrasileiraQuiz = {
  title: 'Cultura Brasileira',
  modules: moduleTitles.map((title, index) => ({ number: index + 1, title })),
  questions: questionGroups.flatMap((questions, moduleIndex) => questions.map((question) => ({
    moduleNumber: moduleIndex + 1,
    moduleTitle: moduleTitles[moduleIndex],
    category: 'Questionário do Módulo ' + (moduleIndex + 1),
    text: question.text,
    options: question.options.map((text, index) => ({ key: String.fromCharCode(65 + index), text })),
  }))),
}
