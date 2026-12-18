import { ArrowRight, LockKeyhole, Mail, MailOpen, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import styles from '../pages/Home.module.css'

const example = 'Dear future me,\n\nI hope you still make time for the little things. Remember how good today felt.'
const delays = [7, 30, 365]

export default function TimeCapsuleDemo() {
  const [letter, setLetter] = useState(example)
  const [delay, setDelay] = useState(30)
  const [stage, setStage] = useState<'write' | 'sealed' | 'ready' | 'open'>('write')
  const [sealedAt, setSealedAt] = useState<Date | null>(null)
  const due = new Date(sealedAt ?? new Date())
  due.setDate(due.getDate() + delay)
  const unlockDate = due.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })

  function reset() {
    setLetter(example)
    setDelay(30)
    setSealedAt(null)
    setStage('write')
  }

  return (
    <section id="time-capsule" className={styles.capsule} aria-labelledby="capsule-title">
      <header className={styles.sectionHeader}>
        <p className={styles.eyebrow}><span className={styles.dot} /> 02 / The memory vault</p>
        <h2 id="capsule-title">Time <em>Capsule.</em></h2>
        <p>Write a letter to your future self. Seal it, then fast-forward to see what opening day feels like.</p>
      </header>
      <div className={styles.workbench}>
        <div className={styles.capsuleStage} data-stage={stage} aria-hidden="true">
          <div className={styles.stageMeta}><span>POST TO THE FUTURE</span><span>02 / PRIVATE</span></div>
          <div className={styles.orbit} />
          <div key={stage} className={styles.envelope}>
            <div className={styles.envelopeStamp}>{stage === 'open' || stage === 'ready' ? <MailOpen /> : stage === 'sealed' ? <LockKeyhole /> : <Mail />}</div>
            <p>{stage === 'sealed' ? 'SEALED UNTIL' : stage === 'ready' || stage === 'open' ? 'DELIVERY DAY' : 'DELIVER ON'}</p>
            <strong>{unlockDate}</strong>
            <span>LOKI · DATY POST</span>
          </div>
        </div>
        <div className={styles.controls}>
          {stage === 'write' ? (
            <>
              <label>Your letter<textarea maxLength={500} rows={5} value={letter} onChange={(event) => setLetter(event.target.value)} /></label>
              <fieldset>
                <legend>Open in</legend>
                <div className={styles.choices}>
                  {delays.map((days) => <button key={days} type="button" aria-pressed={delay === days} onClick={() => setDelay(days)}>{days} days</button>)}
                </div>
              </fieldset>
              <p className={styles.finePrint}>Unlock date: {unlockDate}</p>
              <button className={styles.primary} type="button" disabled={!letter.trim()} onClick={() => {
                setSealedAt(new Date())
                setStage('sealed')
              }}><LockKeyhole size={17} aria-hidden="true" /> Seal the letter</button>
            </>
          ) : (
            <>
              <div className={styles.letterState} aria-live="polite">
                <h3>{stage === 'sealed' ? 'Your letter is sealed.' : stage === 'ready' ? 'Today is opening day.' : 'A letter from the past.'}</h3>
                {stage === 'open' ? <p className={styles.letterBody}>{letter}</p> : <p>
                  {stage === 'sealed' ? `On ${unlockDate}, this letter will be ready to open. Fast-forward to try the reveal now.` : 'The demo clock has reached your unlock date.'}
                </p>}
              </div>
              <div className={styles.actions}>
                {stage === 'sealed' && <button type="button" className={styles.primary} onClick={() => setStage('ready')}>Fast-forward <ArrowRight size={17} aria-hidden="true" /></button>}
                {stage === 'ready' && <button type="button" className={styles.primary} onClick={() => setStage('open')}><MailOpen size={17} aria-hidden="true" /> Open capsule</button>}
                <button type="button" className={styles.textLink} onClick={reset}><RotateCcw size={16} aria-hidden="true" /> Start over</button>
              </div>
            </>
          )}
          <p className={styles.finePrint}>The demo doesn’t save your letter or send reminders. In the app, you can also attach a photo and an existing audio file.</p>
        </div>
      </div>
    </section>
  )
}
