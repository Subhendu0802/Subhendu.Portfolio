import { useEffect, useState } from 'react'
import { navLinks, site } from './data/portfolio'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import InteractiveBackground from './components/InteractiveBackground'
import Logo from './components/Logo'
import Projects from './components/Projects'
import Skills from './components/Skills'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <InteractiveBackground />

      <div className="app-shell">
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="container nav__inner">
          <button
            type="button"
            className="nav__brand"
            onClick={() => scrollTo('hero')}
            aria-label="Back to top"
          >
            <Logo size={38} className="nav__logo" />
            <span className="nav__brand-text">
              <span className="nav__brand-name">{site.name.split(' ')[0]}</span>
              <span className="nav__brand-role">{site.title}</span>
            </span>
          </button>

          <nav className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`} aria-label="Main">
            {navLinks.map(({ id, label }) => (
              <button key={id} type="button" onClick={() => scrollTo(id)}>
                {label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        <Hero onCta={() => scrollTo('projects')} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
      </div>
    </>
  )
}

export default App
