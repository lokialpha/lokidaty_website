import { ArrowDownRight, ArrowUpRight, Check, ChevronDown, Globe, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/language'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import navLinks from './navLinks'
import styles from './Header.module.css'

const languages = [
  { id: 'en', code: 'EN', label: 'English' },
  { id: 'my', code: 'MY', label: 'မြန်မာ' },
] as const

export default function Header() {
  const { language, setLanguage } = useLanguage()
  const my = language === 'my'
  const [menuOpen, setMenuOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const [section, setSection] = useState('')
  const { pathname } = useLocation()
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const languagePicker = useRef<HTMLDivElement>(null)
  const languageToggle = useRef<HTMLButtonElement>(null)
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

  useEffect(() => {
    if (!languageOpen) return
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !languagePicker.current?.contains(event.target)) setLanguageOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [languageOpen])

  const handleNavClick = () => {
    setMenuOpen(false)
    setLanguageOpen(false)
  }
  const languageLabel = my ? 'ဘာသာစကား' : 'Language'
  const currentLanguage = my ? languages[1] : languages[0]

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
          <div ref={languagePicker} className={styles.language} onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setLanguageOpen(false)
          }} onKeyDown={(event) => {
            if (event.key !== 'Escape' || !languageOpen) return
            event.stopPropagation()
            setLanguageOpen(false)
            languageToggle.current?.focus()
          }}>
            <button ref={languageToggle} type="button" className={styles.languageTrigger}
              aria-label={`${languageLabel}: ${currentLanguage.label}`} aria-expanded={languageOpen}
              aria-controls={languageOpen ? 'website-language' : undefined}
              onClick={() => {
                setMenuOpen(false)
                setLanguageOpen((open) => !open)
              }}>
              <Globe size={17} aria-hidden="true" />
              <span aria-hidden="true">{currentLanguage.code}</span>
              <ChevronDown className={styles.languageChevron} size={12} aria-hidden="true" />
            </button>
            {languageOpen && (
              <div id="website-language" className={styles.languagePanel} role="group" aria-label={languageLabel}>
                <p aria-hidden="true">{languageLabel}</p>
                {languages.map(({ id, code, label }) => (
                  <button key={id} type="button" lang={id} aria-pressed={language === id}
                    onClick={() => {
                      setLanguage(id)
                      setLanguageOpen(false)
                      languageToggle.current?.focus()
                    }}>
                    <span className={styles.languageCode} aria-hidden="true">{code}</span>
                    <span>{label}</span>
                    {language === id && <Check size={16} strokeWidth={2.5} aria-hidden="true" />}
                  </button>
                ))}
              </div>
            )}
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
            onClick={() => {
              setLanguageOpen(false)
              setMenuOpen((open) => !open)
            }}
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

