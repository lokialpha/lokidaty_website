import ScrollReveal from './ScrollReveal'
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

export default function FAQ() {
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.container}>
        <ScrollReveal className={styles.intro}>
          <span className={styles.label}>FAQ</span>
          <h2 id="faq-heading" className={styles.heading}>
            Common questions
          </h2>
          <p className={styles.description}>
            Everything you need to know before downloading.
          </p>
        </ScrollReveal>
        <ul className={styles.list}>
          {faqs.map((faq, i) => (
            <ScrollReveal key={faq.question} as="li" delay={i * 80}>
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
