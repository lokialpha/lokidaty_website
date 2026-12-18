import { ArrowRight, LockKeyhole, Mail, MailOpen, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../context/language'
import styles from '../pages/Home.module.css'

const examples = {
  en: 'Dear future me,\n\nI hope you still make time for the little things. Remember how good today felt.',
  my: 'အနာဂတ်က ကိုယ့်ဆီသို့၊\n\nနေ့စဉ်ဘဝရဲ့ ပျော်စရာလေးတွေအတွက် အချိန်ပေးနေဆဲလို့ မျှော်လင့်တယ်။ ဒီနေ့ ဘယ်လောက်ပျော်ခဲ့ရလဲဆိုတာ သတိရပေးပါ။',
}
const delays = [7, 30, 365]

export default function TimeCapsuleDemo() {
  const { language } = useLanguage()
  const my = language === 'my'
  const [draft, setDraft] = useState<string | null>(null)
  const letter = draft ?? examples[language]
  const [delay, setDelay] = useState(30)
  const [stage, setStage] = useState<'write' | 'sealed' | 'ready' | 'open'>('write')
  const [sealedAt, setSealedAt] = useState<Date | null>(null)
  const due = new Date(sealedAt ?? new Date())
  due.setDate(due.getDate() + delay)
  const unlockDate = due.toLocaleDateString(my ? 'my-MM' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })

  function reset() {
    setDraft(null)
    setDelay(30)
    setSealedAt(null)
    setStage('write')
  }

  return (
    <section id="time-capsule" className={styles.capsule} aria-labelledby="capsule-title">
      <header className={styles.sectionHeader}>
        <p className={styles.eyebrow}><span className={styles.dot} /> {my ? '၀၂ / အမှတ်တရ သိမ်းရာ' : '02 / The memory vault'}</p>
        <h2 id="capsule-title">{my ? 'အနာဂတ်ဆီ အမှတ်တရစာ' : <>Time <em>Capsule.</em></>}</h2>
        <p>{my ? 'အနာဂတ်က ကိုယ့်ဆီ စာတစ်စောင် ရေးပါ။ စာကို ပိတ်သိမ်းပြီး ဖွင့်ရက်အထိ ကျော်သွားကာ ဘယ်လိုဖွင့်ရမလဲ စမ်းကြည့်ပါ။' : 'Write a letter to your future self. Seal it, then fast-forward to see what opening day feels like.'}</p>
      </header>
      <div className={styles.workbench}>
        <div className={styles.capsuleStage} data-stage={stage} aria-hidden="true">
          <div className={styles.stageMeta}><span>{my ? 'အနာဂတ်ဆီ စာပို့မယ်' : 'POST TO THE FUTURE'}</span><span>{my ? '၀၂ / ကိုယ်ပိုင်' : '02 / PRIVATE'}</span></div>
          <div className={styles.orbit} />
          <div key={stage} className={styles.envelope}>
            <div className={styles.envelopeStamp}>{stage === 'open' || stage === 'ready' ? <MailOpen /> : stage === 'sealed' ? <LockKeyhole /> : <Mail />}</div>
            <p>{stage === 'sealed' ? (my ? 'ဒီရက်အထိ ပိတ်ထားမယ်' : 'SEALED UNTIL') : stage === 'write' ? (my ? 'စာဖွင့်မယ့်ရက်' : 'DELIVER ON') : (my ? 'စာဖွင့်ရက်' : 'DELIVERY DAY')}</p>
            <strong>{unlockDate}</strong>
            <span>LOKI · DATY POST</span>
          </div>
        </div>
        <div className={styles.controls}>
          {stage === 'write' ? (
            <>
              <label>{my ? 'သင့်စာ' : 'Your letter'}<textarea maxLength={500} rows={5} value={letter} onChange={(event) => setDraft(event.target.value)} /></label>
              <fieldset>
                <legend>{my ? 'ဘယ်နှရက်အကြာ ဖွင့်မလဲ' : 'Open in'}</legend>
                <div className={styles.choices}>
                  {delays.map((days) => <button key={days} type="button" aria-pressed={delay === days} onClick={() => setDelay(days)}>{days.toLocaleString(language)} {my ? 'ရက်' : 'days'}</button>)}
                </div>
              </fieldset>
              <p className={styles.finePrint}>{my ? 'စာဖွင့်ရက်' : 'Unlock date'}: {unlockDate}</p>
              <button className={styles.primary} type="button" disabled={!letter.trim()} onClick={() => {
                setSealedAt(new Date())
                setDraft(letter)
                setStage('sealed')
              }}><LockKeyhole size={17} aria-hidden="true" /> {my ? 'စာကို ပိတ်သိမ်းရန်' : 'Seal the letter'}</button>
            </>
          ) : (
            <>
              <div className={styles.letterState} aria-live="polite">
                <h3>{stage === 'sealed' ? (my ? 'စာကို ပိတ်သိမ်းပြီးပါပြီ။' : 'Your letter is sealed.') : stage === 'ready' ? (my ? 'စာဖွင့်ရက် ရောက်ပြီ။' : 'Today is opening day.') : (my ? 'အတိတ်က ပေးစာတစ်စောင်။' : 'A letter from the past.')}</h3>
                {stage === 'open' ? <p className={styles.letterBody}>{letter}</p> : <p>
                  {stage === 'sealed'
                    ? (my ? `${unlockDate} မှာ ဒီစာကို ဖွင့်လို့ရပါမယ်။ အခု စမ်းကြည့်ဖို့ ဖွင့်ရက်ကို ကျော်သွားပါ။` : `On ${unlockDate}, this letter will be ready to open. Fast-forward to try the reveal now.`)
                    : (my ? 'စမ်းသပ်ချိန်က သင်ရွေးထားတဲ့ စာဖွင့်ရက်ကို ရောက်ပါပြီ။' : 'The demo clock has reached your unlock date.')}
                </p>}
              </div>
              <div className={styles.actions}>
                {stage === 'sealed' && <button type="button" className={styles.primary} onClick={() => setStage('ready')}>{my ? 'ဖွင့်ရက်ဆီ ကျော်သွားရန်' : 'Fast-forward'} <ArrowRight size={17} aria-hidden="true" /></button>}
                {stage === 'ready' && <button type="button" className={styles.primary} onClick={() => setStage('open')}><MailOpen size={17} aria-hidden="true" /> {my ? 'အမှတ်တရစာ ဖွင့်ရန်' : 'Open capsule'}</button>}
                <button type="button" className={styles.textLink} onClick={reset}><RotateCcw size={16} aria-hidden="true" /> {my ? 'အစက ပြန်စရန်' : 'Start over'}</button>
              </div>
            </>
          )}
          <p className={styles.finePrint}>{my ? 'ဒီစမ်းသပ်မှုမှာ စာကို မသိမ်းပါဘူး၊ သတိပေးချက်လည်း မပို့ပါဘူး။ App မှာတော့ ဓာတ်ပုံနဲ့ အသံဖိုင်ပါ ထည့်နိုင်ပါတယ်။' : 'The demo doesn’t save your letter or send reminders. In the app, you can also attach a photo and an existing audio file.'}</p>
        </div>
      </div>
    </section>
  )
}
