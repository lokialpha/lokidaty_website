import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/language'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import navLinks from './navLinks'
import styles from './Header.module.css'

export default function Header() {
  const { language, setLanguage } = useLanguage()
  const my = language === 'my'
  const [menuOpen, setMenuOpen] = useState(false)
  const [section, setSection] = useState('')
  const { pathname } = useLocation()
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const active = pathname === '/' ? navLinks.findIndex(({ id }) => id === section) : -1

  useEffect(() => {
    if (pathname !== '/') return
    const sections = [...navLinks.map(({ id }) => id), 'cta']
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null)
    let frame = 0
    function update() {
      frame = 0
      const current = sections.findLast((element) => element.getBoundingClientRect().top <= 116)
      setSection(current?.id ?? '')
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname, language])

  useEffect(() => {
    if (!menuOpen) return
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false)
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggle.current?.focus()
    }
    const desktop = window.matchMedia('(min-width: 920px)')
    function onResize(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  const handleNavClick = () => setMenuOpen(false)

  function links(mobile = false) {
    return navLinks.map((link, index) => (
      <li key={link.id}>
        <Link to={`/#${link.id}`} className={mobile ? styles.mobileNavLink : styles.navLink}
          aria-current={active === index ? 'location' : undefined} onClick={handleNavClick}>
          <link.icon size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>{link.label[language]}</span>
          {mobile && <ArrowDownRight className={styles.linkArrow} size={16} aria-hidden="true" />}
        </Link>
      </li>
    ))
  }

  return (
    <header ref={header} className={styles.header}>
      <div className={styles.bar}>
        <Link to="/" className={styles.logoLink} aria-label={my ? 'Loki-Daty ပင်မစာမျက်နှာ' : 'Loki-Daty home'} onClick={handleNavClick}>
          <Logo size="nav" />
          <span className={styles.logoText}>Loki <b>·</b> Daty</span>
        </Link>

        <nav className={styles.nav} aria-label={my ? 'အဓိက မီနူး' : 'Main navigation'}>
          <ul className={styles.navList} data-selected={active >= 0}
            style={{ '--active': Math.max(0, active), '--count': navLinks.length } as CSSProperties}>
            {links()}
          </ul>
        </nav>

        <div className={styles.actions}>
          <div className={styles.language} role="group" aria-label={my ? 'ဝက်ဘ်ဆိုက် ဘာသာစကား' : 'Website language'}>
            <button type="button" lang="en" aria-label="English" aria-pressed={!my} onClick={() => setLanguage('en')}>EN</button>
            <button type="button" lang="my" aria-pressed={my} onClick={() => setLanguage('my')}>မြန်မာ</button>
          </div>
          <ThemeToggle />
          <Link to="/#cta" className={styles.ctaButton} onClick={handleNavClick}>
            {my ? 'App ရယူရန်' : 'Get the app'} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>

          <button
            ref={toggle}
            type="button"
            className={styles.menuToggle}
            aria-label={my ? (menuOpen ? 'မီနူး ပိတ်ရန်' : 'မီနူး ဖွင့်ရန်') : (menuOpen ? 'Close menu' : 'Open menu')}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        <nav id="mobile-navigation" aria-label={my ? 'အဓိက မီနူး' : 'Main navigation'} inert={!menuOpen}
          className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
          <p className={styles.menuLabel}>{my ? 'Loki-Daty ကို လေ့လာရန်' : 'Explore Loki-Daty'}</p>
          <ul className={styles.mobileNavList}>
            {links(true)}
          </ul>
          <Link to="/#cta" className={styles.mobileNavCta} onClick={handleNavClick}>
            {my ? 'App ရယူရန်' : 'Get the app'} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  )
}

