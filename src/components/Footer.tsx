import { Link } from 'react-router-dom'
import { useLanguage } from '../context/language'
import Logo from './Logo'
import styles from './Footer.module.css'

const footerLinks = [
  { label: { en: 'Privacy Policy', my: 'ကိုယ်ရေးအချက်အလက် မူဝါဒ' }, href: '/privacy' },
  { label: { en: 'Support', my: 'အကူအညီ' }, href: '/support' },
  { label: { en: 'Terms', my: 'အသုံးပြုမှု စည်းကမ်းချက်များ' }, href: '/terms' },
]

export default function Footer() {
  const { language } = useLanguage()
  const my = language === 'my'
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logoLink} aria-label={my ? 'Loki-Daty ပင်မစာမျက်နှာ' : 'Loki-Daty home'}>
            <Logo variant="dark" size="sm" />
            <span className={styles.logoText}>Loki-Daty</span>
          </Link>
          <p className={styles.tagline}>
            {my ? 'မွေးနေ့၊ နှစ်ပတ်လည်နဲ့ ကိုယ်တန်ဖိုးထားရတဲ့ နေ့ရက်တွေအတွက် သတိပေးဖော်။' : 'A gentle reminder for birthdays, anniversaries, and the relationships that shape your life.'}
          </p>
        </div>
        <nav className={styles.nav} aria-label={my ? 'အောက်ခြေ မီနူး' : 'Footer navigation'}>
          <ul className={styles.linkList}>
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className={styles.link}>
                  {link.label[language]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className={styles.copyright}>
          &copy; {year} Loki-Daty. {my ? 'အရေးပါတဲ့ အမှတ်တရတွေအတွက် ဂရုတစိုက် ဖန်တီးထားပါတယ်။' : 'Made with care for the moments that matter.'}
        </p>
      </div>
    </footer>
  )
}
