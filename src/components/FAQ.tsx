import ScrollReveal from './ScrollReveal'
import { useLanguage } from '../context/language'
import styles from './FAQ.module.css'

const faqs = [
  {
    question: 'Is Loki-Daty free?',
    answer:
      'Yes. Loki-Daty is free to download on Google Play.',
  },
  {
    question: 'Do I need an account?',
    answer:
      'No account required. Your dates are stored locally on your device, keeping your personal moments private.',
  },
  {
    question: 'Which platforms are supported?',
    answer:
      'This release is for Android. You can try the two demos on this website without installing the app.',
  },
  {
    question: 'How are reminders delivered?',
    answer:
      'Loki-Daty schedules local Android notifications based on your reminder settings. Allow notifications to receive them.',
  },
  {
    question: 'Can I move my dates to another device?',
    answer:
      'There is no cloud sync. Use Settings to export a backup on the old device and import it on the new one.',
  },
  {
    question: 'What happens to the photos and letters I use in these demos?',
    answer:
      'They stay in this tab and are cleared when you reload the page. If you download a card, the PNG stays in your downloads.',
  },
]

const myFaqs = [
  { question: 'Loki-Daty ကို အခမဲ့ သုံးလို့ရလား။', answer: 'ရပါတယ်။ Google Play မှာ အခမဲ့ ဒေါင်းလုဒ်လုပ်နိုင်ပါတယ်။' },
  { question: 'အကောင့် လိုပါသလား။', answer: 'အကောင့် မလိုပါဘူး။ သင့်ပွဲရက်တွေကို သင့်ဖုန်းပေါ်မှာပဲ သိမ်းထားပါတယ်။' },
  { question: 'ဘယ်စက်တွေမှာ သုံးလို့ရလဲ။', answer: 'ဒီဗားရှင်းက Android အတွက်ပါ။ App မသွင်းဘဲ ဝက်ဘ်ဆိုက်မှာ demo နှစ်ခုကို စမ်းကြည့်နိုင်ပါတယ်။' },
  { question: 'သတိပေးချက်တွေ ဘယ်လိုရမလဲ။', answer: 'သင်ရွေးထားတဲ့ အချိန်အတိုင်း Android ဖုန်းပေါ်မှာ သတိပေးချက် ထုတ်ပေးပါတယ်။ ရရှိဖို့ notification ခွင့်ပြုချက် ဖွင့်ထားပါ။' },
  { question: 'ပွဲရက်တွေကို ဖုန်းအသစ်ဆီ ပြောင်းလို့ရလား။', answer: 'Cloud sync မပါပါဘူး။ ဖုန်းဟောင်းရဲ့ Settings မှာ အရန်မိတ္တူ ထုတ်ပြီး ဖုန်းအသစ်မှာ ပြန်သွင်းနိုင်ပါတယ်။' },
  { question: 'စမ်းသုံးတဲ့ ဓာတ်ပုံနဲ့ စာတွေကို သိမ်းထားလား။', answer: 'ဒီ tab ထဲမှာပဲ ရှိပြီး refresh လုပ်ရင် ပျောက်ပါမယ်။ ဒေါင်းလုဒ်လုပ်ထားတဲ့ PNG ဖိုင်ကတော့ သင့်စက်မှာ ကျန်ပါမယ်။' },
]

export default function FAQ() {
  const { language } = useLanguage()
  const my = language === 'my'
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.container}>
        <ScrollReveal className={styles.intro}>
          <span className={styles.label}>{my ? 'အမေးများ' : 'FAQ'}</span>
          <h2 id="faq-heading" className={styles.heading}>
            {my ? 'မေးလေ့ရှိတဲ့ မေးခွန်းများ' : 'Common questions'}
          </h2>
          <p className={styles.description}>
            {my ? 'ဒေါင်းလုဒ် မလုပ်ခင် သိထားသင့်တာတွေ။' : 'Everything you need to know before downloading.'}
          </p>
        </ScrollReveal>
        <ul className={styles.list}>
          {(my ? myFaqs : faqs).map((faq, i) => (
            <ScrollReveal key={faqs[i].question} as="li" delay={i * 80}>
              <details className={styles.item}>
                <summary className={styles.question}>{faq.question}</summary>
                <p className={styles.answer}>{faq.answer}</p>
              </details>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
