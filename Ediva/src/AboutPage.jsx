import { appLink, assetLink } from './site-links.js'
import './AboutPage.css'

const studySteps = [
  {
    title: 'Escolha seu curso',
    description: 'Encontre no catálogo uma área que combine com seus objetivos e comece pelo primeiro módulo.',
    image: '/1792417122513.webp',
  },
  {
    title: 'Estude cada módulo',
    description: 'Use as apostilas e as videoaulas disponíveis para aprender no seu ritmo e praticar o conteúdo.',
    image: '/1792417136168.webp',
  },
  {
    title: 'Conclua a avaliação',
    description: 'Responda ao questionário final. O certificado fica disponível quando você acerta todas as questões.',
    image: '/1792417097000.webp',
  },
]

export default function AboutPage() {
  return (
    <div className="ediva-about" id="sobre">
      <section className="ediva-about-hero" aria-labelledby="about-title">
        <div className="ediva-about-intro">
          <p className="section-eyebrow">SOBRE A EDIVA</p>
          <h1 id="about-title">Aprender abre <span>novos caminhos.</span></h1>
          <p>
            Somos uma escola digital de cursos livres. Nosso objetivo é tornar o aprendizado acessível
            e prático para quem quer desenvolver novas habilidades e se preparar para o mercado de trabalho.
          </p>
          <div className="ediva-about-actions">
            <a className="button button-primary" href={appLink('/cursos')}>Conheça os cursos</a>
            <a className="button button-outline" href={appLink('/como-funciona')}>Como funciona</a>
          </div>
        </div>
        <div className="ediva-about-visual">
          <img src={assetLink('/1792417090917.webp')} alt="" width="2048" height="683" decoding="async" />
        </div>
      </section>

      <div className="ediva-about-overview">
        <section className="ediva-about-mission" aria-labelledby="about-mission-title">
          <h2 id="about-mission-title">Nossa missão</h2>
          <p>
            Ampliar o acesso ao conhecimento com cursos online, linguagem clara e exemplos do dia a dia.
            Organizamos os materiais em módulos para apoiar o desenvolvimento pessoal e profissional de cada aluno.
          </p>
        </section>
        <section className="ediva-about-audience" aria-labelledby="about-audience-title">
          <h2 id="about-audience-title">Para quem é a EDIVA?</h2>
          <p>
            Para jovens e adultos que buscam o primeiro emprego, querem fortalecer o currículo, retomar os estudos
            ou se preparar para uma transição de carreira.
          </p>
        </section>
      </div>

      <section className="ediva-about-method" aria-labelledby="about-method-title">
        <h2 id="about-method-title">Da primeira aula ao certificado</h2>
        <ol className="ediva-about-method-list" role="list">
          {studySteps.map(({ title, description, image }) => (
            <li key={title}>
              <img src={assetLink(image)} alt="" width="52" height="52" decoding="async" loading="lazy" />
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ediva-about-commitment" aria-labelledby="about-commitment-title">
        <div>
          <h2 id="about-commitment-title">Formação complementar</h2>
          <p>
            Os cursos livres da EDIVA ajudam a desenvolver conhecimentos e habilidades.
            O certificado registra a conclusão do curso.
          </p>
        </div>
        <a className="button button-outline" href={appLink('/contato')}>Fale com a EDIVA</a>
      </section>
    </div>
  )
}
