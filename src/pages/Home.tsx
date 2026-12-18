import { ArrowDownRight, ArrowUpRight, Bell, Cake, Circle, Heart, Sparkles } from 'lucide-react'
import { useState } from 'react'
import CardStudioDemo from '../components/CardStudioDemo'
import TimeCapsuleDemo from '../components/TimeCapsuleDemo'
import FAQ from '../components/FAQ'
import { GOOGLE_PLAY_URL } from '../config/links'
import { useLanguage } from '../context/language'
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

const myMoments = [
  { title: 'မာယာ့မွေးနေ့', type: 'မွေးနေ့', note: 'ဖယောင်းတိုင်လေးတွေ ထွန်းမယ်။' },
  { title: 'တို့ရဲ့ နှစ်ပတ်လည်', type: 'နှစ်ပတ်လည်', note: 'အတူဖြတ်သန်းလာတဲ့ နောက်ထပ်တစ်နှစ်။' },
  { title: 'ပိတ်ရက်ခရီး', type: 'စိတ်ကြိုက်ပွဲ', note: 'နေရာသစ်လေးတွေ သွားကြည့်မယ်။' },
]

const myUpdates = [
  ['ဂုဏ်ပြုကတ်များ', 'ပွဲနေ့ရောက်ရင် အဲဒီနေ့အတွက် သတိပေးချက်ကို နှိပ်ပြီး ဂုဏ်ပြုကတ်ကို တန်းဖွင့်ပါ။'],
  ['လက်ခြစ်ပုံစံ ပြက္ခဒိန်', 'မွေးနေ့ကို ကိတ်ပုံ၊ နှစ်ပတ်လည်ကို နှလုံးပုံ၊ တခြားပွဲတွေကို လက်ဆွဲစက်ဝိုင်းနဲ့ မှတ်ပြပေးပါတယ်။'],
  ['ကိုယ်နှစ်သက်တဲ့ ဘာသာစကား', 'Android app ရဲ့ Settings မှာ English နဲ့ မြန်မာ ပြောင်းသုံးနိုင်ပါတယ်။'],
  ['ပွဲရက်တွေကို ဆက်သုံးနိုင်မယ်', 'V1 အရန်မိတ္တူကို ပြန်သွင်းနိုင်ပါတယ်။ V2 ZIP အရန်မိတ္တူထဲမှာ အမှတ်တရစာနဲ့ တွဲထားတဲ့ဖိုင်တွေပါ သိမ်းနိုင်ပါတယ်။'],
]

export default function Home() {
  const { language } = useLanguage()
  const my = language === 'my'
  const [activeDay, setActiveDay] = useState(17)
  const entries = my ? moments.map((entry, index) => ({ ...entry, ...myMoments[index] })) : moments
  const moment = entries.find((entry) => entry.day === activeDay) ?? entries[1]

  return (
    <main className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span className={styles.dot} /> {my ? 'တန်ဖိုးထားရတဲ့ နေ့ရက်တွေအတွက်' : 'A little app for big feelings'}</p>
          <h1 id="home-title">{my ? 'အထူးနေ့တွေကို ပိုအမှတ်တရဖြစ်စေပါ။' : <>Make more of <em>the day.</em></>}</h1>
          <p className={styles.intro}>{my ? 'အရေးပါတဲ့ နေ့ရက်တွေကို မှတ်ထားပါ။ Countdown ကတ်နဲ့ ရက်ရေတွက်ပြီး အနာဂတ်အတွက် စာတစ်စောင် ချန်ထားပါ။' : 'Remember the dates that matter. Count down with a card, leave a letter for the future, and make the day feel like yours.'}</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#card-studio">{my ? 'ကတ်ဖန်တီးကြည့်ရန်' : 'Try Card Studio'} <ArrowDownRight size={18} aria-hidden="true" /></a>
            <a className={styles.textLink} href="#time-capsule">{my ? 'အမှတ်တရစာ ရေးရန်' : 'Seal a letter'} <ArrowDownRight size={17} aria-hidden="true" /></a>
          </div>
          <p className={styles.heroMeta}>{my ? 'ANDROID အတွက်' : 'ANDROID EDITION'} <span /> {my ? 'V2.1.3 အစမ်းကြည့်ရန်' : 'V2.1.3 PREVIEW'}</p>
        </div>
        <div className={styles.heroArt}>
          <span className={styles.artIndex} aria-hidden="true">{my ? 'ပုံ ၀၁ / ပျော်စရာနေ့ရက်များ' : 'FIG. 01 / THE GOOD DAYS'}</span>
          <Sparkles className={styles.artSparkle} size={42} strokeWidth={1} aria-hidden="true" />
          <div className={styles.calendar}>
            <div className={styles.calendarTop}><span>LOKI <b>·</b> DATY</span><Bell size={17} aria-hidden="true" /></div>
            <header><div><p>{my ? 'ပျော်စရာနေ့ရက်များ' : 'THE GOOD DAYS'}</p><h2>{my ? 'ဇူလိုင် ၂၀၂၇' : 'July 2027'}</h2></div><span>07</span></header>
            <div className={styles.calendarGrid}>
              {(my ? ['လာ', 'ဂါ', 'ဟူး', 'ကြာ', 'သော', 'နေ', 'နွေ'] : ['M', 'T', 'W', 'T', 'F', 'S', 'S']).map((day, i) => <span key={i} className={styles.weekday}>{day}</span>)}
              {Array.from({ length: 3 }, (_, i) => <span key={i} />)}
              {Array.from({ length: 31 }, (_, i) => {
                const day = i + 1
                const event = entries.find((entry) => entry.day === day)
                return event ? (
                  <button key={day} type="button" data-color={event.color} aria-pressed={activeDay === day}
                    aria-label={`${my ? 'ဇူလိုင်' : 'July'} ${day.toLocaleString(language)}: ${event.title}`} onClick={() => setActiveDay(day)}>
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
          <p className={styles.artHint}>{my ? 'ပုံလေးပါတဲ့ ရက်ကို နှိပ်ပြီး ပွဲအကြောင်း ကြည့်ပါ။' : 'Tap a sketched date to peek inside.'}</p>
        </div>
      </section>
      <div className={styles.strip}>
        <div><span>{my ? '၀၁ / ဖန်တီးရန်' : '01 / CREATE'}</span><a href="#card-studio">{my ? 'ကတ်ဖန်တီးခန်း' : 'Card Studio'} <ArrowDownRight size={19} aria-hidden="true" /></a></div>
        <div><span>{my ? '၀၂ / သိမ်းထားရန်' : '02 / KEEP'}</span><a href="#time-capsule">{my ? 'အမှတ်တရစာ' : 'Time Capsule'} <ArrowDownRight size={19} aria-hidden="true" /></a></div>
        <div><span>{my ? '၀၃ / ဂုဏ်ပြုရန်' : '03 / CELEBRATE'}</span><a href="#whats-new">{my ? 'အသစ်များ' : 'What’s new'} <ArrowDownRight size={19} aria-hidden="true" /></a></div>
      </div>
      <CardStudioDemo />
      <TimeCapsuleDemo />
      <section id="whats-new" className={styles.release} aria-labelledby="release-title">
        <div>
          <p className={styles.eyebrow}><span className={styles.dot} /> {my ? 'Android ဗားရှင်းအသစ်' : 'The Android update'}</p>
          <h2 id="release-title">{my ? '2.1.3 မှာ ဘာအသစ်ပါလဲ' : <>What’s new<br />in <em>2.1.3.</em></>}</h2>
          <p>{my ? 'Android app မှာ ဖန်တီးထားတဲ့ကတ်တွေကို Gallery > Albums > Loki-Daty ထဲ တိုက်ရိုက်သိမ်းနိုင်ပါတယ်။' : 'In the Android app, you can save your Card Studio creations straight to Gallery › Albums › Loki-Daty.'}</p>
        </div>
        <ol>
          {(my ? myUpdates : updates).map(([title, body], i) => <li key={updates[i][0]}><span>0{i + 1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}
        </ol>
      </section>
      <FAQ />
      <section id="cta" className={styles.download} aria-labelledby="download-title">
        <p className={styles.eyebrow}>{my ? 'ကိုယ်ဂရုစိုက်ရတဲ့သူတွေအတွက်' : 'FOR THE PEOPLE YOU SHOW UP FOR'}</p>
        <h2 id="download-title">{my ? 'ပျော်စရာနေ့ရက်တွေကို အတူမှတ်ထားမယ်။' : <>Here’s to the <em>good days.</em></>}</h2>
        <a className={styles.primary} href={GOOGLE_PLAY_URL}>{my ? 'Google Play မှာ ကြည့်ရန်' : 'View on Google Play'} <ArrowUpRight size={19} aria-hidden="true" /></a>
      </section>
    </main>
  )
}
