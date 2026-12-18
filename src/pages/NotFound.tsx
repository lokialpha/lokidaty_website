import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage'
import { useLanguage } from '../context/language'

export default function NotFound() {
  const { language } = useLanguage()
  const my = language === 'my'

  return (
    <LegalPage lang={language} title={my ? '404 · စာမျက်နှာ မတွေ့ပါ' : '404 · Page not found'}>
      <p>{my ? 'ဒီလိပ်စာက ပြောင်းသွားတာ ဒါမှမဟုတ် မရှိတော့တာ ဖြစ်နိုင်ပါတယ်။' : 'This page may have moved or the address may be incorrect.'}</p>
      <p><Link to="/">{my ? 'ပင်မစာမျက်နှာသို့ ပြန်ရန်' : 'Back to home'}</Link></p>
    </LegalPage>
  )
}
