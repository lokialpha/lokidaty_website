import { ArrowDownRight, ArrowUpRight, Bell, Cake, Circle, Heart, Sparkles } from 'lucide-react'
import { useState } from 'react'
import CardStudioDemo from '../components/CardStudioDemo'
import TimeCapsuleDemo from '../components/TimeCapsuleDemo'
import FAQ from '../components/FAQ'
import { GOOGLE_PLAY_URL } from '../config/links'
import styles from './Home.module.css'

const moments = [
  { day: 8, title: 'Maya’s birthday', type: 'Birthday', note: 'Light the candles.', icon: Cake, color: 'peach' },
  { day: 17, title: 'Our anniversary', type: 'Anniversary', note: 'Another orbit around the sun, together.', icon: Heart, color: 'lilac' },
  { day: 24, title: 'Weekend away', type: 'Custom event', note: 'A little room for adventure.', icon: Circle, color: 'mint' },
]

const updates = [
  ['Celebration Cards', 'On the event date, tap the same-day reminder to open its Celebration Card directly.'],
  ['A calendar with character', 'Birthday cakes, anniversary hearts, and hand-drawn rings mark your dates.'],
  ['Your language, your moments', 'Switch between English and Burmese in the Android app’s Settings.'],
  ['Bring your dates with you', 'Import a V1 backup. V2 ZIP backups can also include your Time Capsules and their attachments.'],
]

export default function Home() {
  const [activeDay, setActiveDay] = useState(17)
  const moment = moments.find((entry) => entry.day === activeDay) ?? moments[1]

  return (
    <main className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span className={styles.dot} /> A little app for big feelings</p>
          <h1 id="home-title">Make more of <em>the day.</em></h1>
          <p className={styles.intro}>Remember the dates that matter. Count down with a card, leave a letter for the future, and make the day feel like yours.</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#card-studio">Try Card Studio <ArrowDownRight size={18} aria-hidden="true" /></a>
            <a className={styles.textLink} href="#time-capsule">Seal a letter <ArrowDownRight size={17} aria-hidden="true" /></a>
          </div>
          <p className={styles.heroMeta}>ANDROID EDITION <span /> V2.1.3 PREVIEW</p>
        </div>
        <div className={styles.heroArt}>
          <span className={styles.artIndex} aria-hidden="true">FIG. 01 / THE GOOD DAYS</span>
          <Sparkles className={styles.artSparkle} size={42} strokeWidth={1} aria-hidden="true" />
          <div className={styles.calendar}>
            <div className={styles.calendarTop}><span>LOKI <b>·</b> DATY</span><Bell size={17} aria-hidden="true" /></div>
            <header><div><p>THE GOOD DAYS</p><h2>July 2027</h2></div><span>07</span></header>
            <div className={styles.calendarGrid}>
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => <span key={i} className={styles.weekday}>{day}</span>)}
              {Array.from({ length: 3 }, (_, i) => <span key={i} />)}
              {Array.from({ length: 31 }, (_, i) => {
                const day = i + 1
                const event = moments.find((entry) => entry.day === day)
                return event ? (
                  <button key={day} type="button" data-color={event.color} aria-pressed={activeDay === day}
                    aria-label={`July ${day}: ${event.title}`} onClick={() => setActiveDay(day)}>
                    <event.icon className={styles.daySketch} size={31} strokeWidth={1.25} aria-hidden="true" />
                    <span>{day}</span>
                  </button>
                ) : <span key={day}>{day}</span>
              })}
            </div>
            <div className={styles.calendarEvent} data-color={moment.color} aria-live="polite">
              <span><moment.icon size={20} strokeWidth={1.6} aria-hidden="true" /></span>
              <div><small>{moment.type}</small><strong>{moment.title}</strong><p>{moment.note}</p></div>
            </div>
          </div>
          <p className={styles.artHint}>Tap a sketched date to peek inside.</p>
        </div>
      </section>
      <div className={styles.strip}>
        <div><span>01 / CREATE</span><a href="#card-studio">Card Studio <ArrowDownRight size={19} aria-hidden="true" /></a></div>
        <div><span>02 / KEEP</span><a href="#time-capsule">Time Capsule <ArrowDownRight size={19} aria-hidden="true" /></a></div>
        <div><span>03 / CELEBRATE</span><a href="#whats-new">What’s new <ArrowDownRight size={19} aria-hidden="true" /></a></div>
      </div>
      <CardStudioDemo />
      <TimeCapsuleDemo />
      <section id="whats-new" className={styles.release} aria-labelledby="release-title">
        <div>
          <p className={styles.eyebrow}><span className={styles.dot} /> The Android update</p>
          <h2 id="release-title">What’s new<br />in <em>2.1.3.</em></h2>
          <p>In the Android app, you can save your Card Studio creations straight to Gallery <span aria-hidden="true">›</span> Albums <span aria-hidden="true">›</span> Loki-Daty.</p>
        </div>
        <ol>
          {updates.map(([title, body], i) => <li key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}
        </ol>
      </section>
      <FAQ />
      <section id="cta" className={styles.download} aria-labelledby="download-title">
        <p className={styles.eyebrow}>FOR THE PEOPLE YOU SHOW UP FOR</p>
        <h2 id="download-title">Here’s to the <em>good days.</em></h2>
        <a className={styles.primary} href={GOOGLE_PLAY_URL}>View on Google Play <ArrowUpRight size={19} aria-hidden="true" /></a>
      </section>
    </main>
  )
}
