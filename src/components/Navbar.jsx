import { useEffect, useState } from 'react'
import { ArrowIcon } from './ArrowIcon'
import { Brand } from './Brand'

export function Navbar({ onOpenEnquiry }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [programmesOpen, setProgrammesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24)
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    setProgrammesOpen(false)
  }

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <nav className="nav-shell container" aria-label="Main navigation">
        <Brand />
        <button
          className={`menu-toggle${menuOpen ? ' menu-toggle--open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span />
        </button>
        <div className={`nav-content${menuOpen ? ' nav-content--open' : ''}`} id="primary-navigation">
          <a className="nav-link" href="#home" onClick={closeMenu}>Home</a>
          <a className="nav-link" href="#about" onClick={closeMenu}>About us</a>
          <div className={`nav-dropdown${programmesOpen ? ' nav-dropdown--open' : ''}`}>
            <button type="button" className="nav-link nav-dropdown-trigger" aria-expanded={programmesOpen} onClick={() => setProgrammesOpen(!programmesOpen)}>
              Programmes <span className="chevron" aria-hidden="true" />
            </button>
            <div className="dropdown-panel">
              <a href="#programmes" onClick={closeMenu}>Our programmes</a>
              <a href="#domains" onClick={closeMenu}>Technology domains</a>
              <a href="#internships" onClick={closeMenu}>Internships</a>
              <a href="#workshops" onClick={closeMenu}>Workshops & bootcamps</a>
            </div>
          </div>
          <a className="nav-link" href="#student-journey" onClick={closeMenu}>For students</a>
          <a className="nav-link" href="#collaboration" onClick={closeMenu}>For colleges</a>
          <a className="nav-link" href="#contact" onClick={closeMenu}>Contact</a>
          <button
            type="button"
            className="nav-cta"
            onClick={() => {
              closeMenu()
              onOpenEnquiry()
            }}
          >
            Enquire now <ArrowIcon diagonal />
          </button>
        </div>
      </nav>
    </header>
  )
}
