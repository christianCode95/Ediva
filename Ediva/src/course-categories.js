export const courseCategories = [
  {
    id: 'gestao-e-administracao',
    title: 'Gestão e Administração',
    tone: 'violet',
    courseIds: ['adm', 'auxiliar-financeiro', 'rh'],
    upcoming: [],
  },
  {
    id: 'atendimento-e-pessoas',
    title: 'Atendimento e Pessoas',
    tone: 'pink',
    courseIds: ['atendimento-ao-cliente', 'psicologia-no-trabalho', 'primeiro-emprego'],
    upcoming: [],
  },
  {
    id: 'marketing-e-empreendedorismo',
    title: 'Marketing e Empreendedorismo',
    tone: 'orange',
    courseIds: ['marketing-digital', 'empreendedorismo-e-mei'],
    upcoming: [],
  },
  {
    id: 'tecnologia-e-produtividade',
    title: 'Tecnologia e Produtividade',
    tone: 'blue',
    courseIds: ['inteligencia-artificial'],
    upcoming: ['Informática Básica'],
  },
  {
    id: 'educacao-e-aprendizagem',
    title: 'Educação e Aprendizagem',
    tone: 'green',
    courseIds: ['aprender-a-aprender', 'redacao-na-pratica', 'secretaria-escolar', 'projetos-de-aula-na-educacao-infantil'],
    upcoming: ['Desenvolvimento Pessoal'],
  },
  {
    id: 'financas-pessoais',
    title: 'Finanças Pessoais',
    tone: 'purple',
    courseIds: [],
    upcoming: ['Educação Financeira'],
  },
  {
    id: 'cidadania-e-cultura',
    title: 'Cidadania e Cultura',
    tone: 'rose',
    courseIds: ['politica', 'cultura-brasileira'],
    upcoming: [],
  },
  {
    id: 'inclusao-e-acessibilidade',
    title: 'Inclusão e Acessibilidade',
    tone: 'sky',
    courseIds: ['inclusao-na-educacao-infantil'],
    upcoming: ['Libras Básico'],
  },
]

export function getCourseCategory(id) {
  return courseCategories.find(category => category.id === id)
}

export function categoryIncludesCourse(category, course) {
  return category.courseIds.includes(course.id) || category.upcoming.includes(course.title)
}
