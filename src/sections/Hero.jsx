import '../styles/hero.css'
import { useLang } from '../context/useLang'
import content from '../data/content'

function Hero() {
  const { lang } = useLang()
  const t = content[lang].hero
  return (
    <section className="hero" id="home">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="hero-content">
        <div className="hero-tag">{t.tag}</div>
        <h1 className="hero-name">
          Jesus<span className="accent">.</span>
        </h1>
        <p className="hero-role">
          <span className="highlight">React · Node.js · PostgreSQL</span>
          {' '}—{' '}{t.role.split('—')[1]}
        </p>
        <p className="hero-desc">{t.desc}</p>
        <div className="hero-cta">
          <a href="#projects" className="btn-primary">{t.cta1}</a>
          <a href="#contact" className="btn-outline">{t.cta2}</a>
          <a href="/cv.pdf" download className='btn-outline'>{t.cta3}</a>
        </div>
      </div>
    </section>
  )
}

export default Hero
