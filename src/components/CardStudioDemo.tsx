import { Cake, Check, Download, Heart, ImagePlus, Sparkles, X } from 'lucide-react'
import { useRef, useState, type ChangeEvent } from 'react'
import { useLanguage } from '../context/language'
import StudioCard, { type StudioDesign } from './StudioCard'
import StudioIllustration from './StudioIllustration'
import styles from '../pages/Home.module.css'

const collections = [
  { name: 'Birthday', icon: Cake, title: 'Maya turns 25', days: 8, designs: [
    ['Wish', '#ffe6e7', '#51152c', '#aa2650', 'cake'],
    ['Party', '#241e46', '#fff5e5', '#ffdc70', 'balloons'],
    ['Surprise', '#fff0d1', '#174849', '#a4342c', 'gift'],
  ] },
  { name: 'Anniversary', icon: Heart, title: 'Our Anniversary', days: 17, designs: [
    ['Love Letter', '#fee9e2', '#651e39', '#a52d4b', 'letter'],
    ['Moonlight', '#2d1c35', '#fff1e6', '#ffb4c0', 'moon'],
    ['Forever', '#391524', '#fff2e1', '#ffd08a', 'rings'],
  ] },
  { name: 'Custom', icon: Sparkles, title: 'Weekend away', days: 24, designs: [
    ['Summit', '#e3f2df', '#183e37', '#186454', 'summit'],
    ['Orbit', '#112e30', '#edf8df', '#d7f38e', 'orbit'],
    ['Sunrise', '#fff0da', '#20434e', '#a43d2a', 'sunrise'],
  ] },
] as const satisfies readonly { name: string; icon: typeof Cake; title: string; days: number; designs: readonly StudioDesign[] }[]

const myCollections = [
  { name: 'မွေးနေ့', title: 'မာယာ့ ၂၅ နှစ်ပြည့်', designs: ['ဆုတောင်း', 'ပါတီ', 'အံ့အားသင့်စရာ'] },
  { name: 'နှစ်ပတ်လည်', title: 'တို့ရဲ့ နှစ်ပတ်လည်', designs: ['ချစ်စာ', 'လရောင်', 'ထာဝရ'] },
  { name: 'စိတ်ကြိုက်', title: 'ပိတ်ရက်ခရီး', designs: ['တောင်ထိပ်', 'ပတ်လမ်း', 'နေထွက်ချိန်'] },
]

const messages = {
  invalidPhoto: ['Choose a JPEG, PNG or WebP image no larger than 8 MB.', '8 MB ထက်မကြီးတဲ့ JPEG၊ PNG သို့မဟုတ် WebP ပုံ ရွေးပါ။'],
  loadingPhoto: ['Loading photo…', 'ဓာတ်ပုံ ဖွင့်နေပါတယ်…'],
  photoError: ['Could not open that photo. Try another image.', 'ဒီဓာတ်ပုံကို ဖွင့်မရပါ။ တခြားပုံတစ်ပုံ စမ်းကြည့်ပါ။'],
  photoAdded: ['Photo added.', 'ဓာတ်ပုံ ထည့်ပြီးပါပြီ။'],
  exporting: ['Preparing your PNG…', 'PNG ဖိုင် ပြင်ဆင်နေပါတယ်…'],
  downloaded: ['PNG download started.', 'PNG ဖိုင် ဒေါင်းလုဒ် စပါပြီ။'],
  exportError: ['Could not create the PNG. Try again or remove the photo.', 'PNG ဖိုင် ထုတ်မရပါ။ ထပ်စမ်းကြည့်ပါ၊ သို့မဟုတ် ဓာတ်ပုံကို ဖယ်ပါ။'],
  photoRemoved: ['Photo removed.', 'ဓာတ်ပုံ ဖယ်ပြီးပါပြီ။'],
}

function displayDays(days: number | string, my: boolean) {
  const text = String(days)
  return my ? text.replace(/[0-9]/g, (digit) => String.fromCharCode(0x1040 + Number(digit))) : text
}

export default function CardStudioDemo() {
  const { language } = useLanguage()
  const my = language === 'my'
  const [collection, setCollection] = useState<number>(0)
  const [design, setDesign] = useState<number>(0)
  const [title, setTitle] = useState('')
  const [days, setDays] = useState('')
  const [photo, setPhoto] = useState('')
  const [status, setStatus] = useState<keyof typeof messages | null>(null)
  const [busy, setBusy] = useState(false)
  const preview = useRef<SVGSVGElement>(null)
  const photoRequest = useRef(0)
  const entry = collections[collection]
  const template = entry.designs[design]
  const [designName] = template
  const label = my ? myCollections[collection].designs[design] : designName
  const eventName = my ? myCollections[collection].name : entry.name
  const sampleTitle = my ? myCollections[collection].title : entry.title
  const headline = title.trim() || sampleTitle
  const remaining = days === '' ? entry.days : Number(days)
  const count = displayDays(remaining, my)
  const today = remaining === 0
  const countLabel = my ? (today ? 'ဒီနေ့ ရောက်ပြီ' : 'ရက် လိုသေးတယ်') : (today ? 'Today is the day' : remaining === 1 ? 'day to go' : 'days to go')
  const countdown = today ? countLabel : `${count} ${countLabel}`
  const eventDate = new Date()
  eventDate.setDate(eventDate.getDate() + remaining)
  const date = eventDate.toLocaleDateString(my ? 'my-MM' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' })

  function selectPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const request = ++photoRequest.current
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024) {
      setStatus('invalidPhoto')
      return
    }
    setStatus('loadingPhoto')
    const reader = new FileReader()
    const failed = () => {
      if (photoRequest.current === request) setStatus('photoError')
    }
    reader.onerror = failed
    reader.onload = () => {
      if (typeof reader.result !== 'string') return failed()
      const image = new Image()
      const src = reader.result
      image.onerror = failed
      image.onload = () => {
        if (photoRequest.current !== request) return
        setPhoto(src)
        setStatus('photoAdded')
      }
      image.src = src
    }
    reader.readAsDataURL(file)
  }

  async function download() {
    if (!preview.current) return
    const svg = new XMLSerializer().serializeToString(preview.current)
    const source = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }))
    setBusy(true)
    setStatus('exporting')
    try {
      const image = new Image()
      image.src = source
      await image.decode()
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = 1080
      const context = canvas.getContext('2d')
      if (!context) throw new Error('Canvas not available')
      context.drawImage(image, 0, 0, 1080, 1080)
      const link = document.createElement('a')
      link.href = canvas.toDataURL('image/png')
      link.download = 'Loki-Daty-Countdown.png'
      link.click()
      setStatus('downloaded')
    } catch {
      setStatus('exportError')
    } finally {
      URL.revokeObjectURL(source)
      setBusy(false)
    }
  }

  return (
    <section id="card-studio" className={styles.studio} aria-labelledby="studio-title">
      <header className={styles.sectionHeader}>
        <p className={styles.eyebrow}><span className={styles.dot} /> {my ? '၀၁ / ဖန်တီးရာနေရာ' : '01 / The creative desk'}</p>
        <h2 id="studio-title">{my ? 'ကတ်ဖန်တီးခန်း' : <>Card <em>Studio.</em></>}</h2>
        <p>{my ? 'အထူးနေ့ကို စောင့်ရင်း Countdown ကတ်လေး ဖန်တီးပါ။ ဒီဇိုင်းရွေး၊ ကြိုက်ရင် ဓာတ်ပုံထည့်ပြီး ကတ်ကို ဒေါင်းလုဒ်လုပ်နိုင်ပါတယ်။' : 'Make the countdown part of the celebration. Pick a design, add a photo if you’d like, and take your card with you.'}</p>
      </header>
      <div className={styles.workbench}>
        <div className={styles.cardStage}>
          <div className={styles.stageMeta}><span>{my ? 'ကတ် နမူနာ' : 'LIVE PREVIEW'}</span><span>01 / 1080 × 1080</span></div>
          <svg ref={preview} xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 360 360"
            xmlLang={language} role="img" aria-label={my ? `${headline} အတွက် ${label} ကတ်၊ ${countdown}` : `${label} card for ${headline}: ${countdown}`}>
            <StudioCard template={template} layout={design} eventName={eventName} title={headline} date={date}
              count={count} countLabel={countLabel} today={today} photo={photo} my={my} anniversary={collection === 1} />
          </svg>
        </div>
        <div className={styles.controls}>
          <fieldset>
            <legend>{my ? 'ပွဲအမျိုးအစား' : 'Event type'}</legend>
            <div className={styles.choices}>
              {collections.map((item, index) => (
                <button key={item.name} type="button" aria-pressed={index === collection}
                  onClick={() => { setCollection(index); setDesign(0) }}>
                  <item.icon size={16} aria-hidden="true" /> {my ? myCollections[index].name : item.name}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>{my ? 'ဒီဇိုင်းရွေးရန်' : 'Choose a design'}</legend>
            <div className={styles.designGrid}>
              {entry.designs.map(([name, paper, ink, , motif], index) => (
                <button key={name} type="button" aria-pressed={design === index} onClick={() => setDesign(index)} style={{ background: paper, color: ink }}>
                  {design === index && <Check className={styles.designCheck} size={17} aria-hidden="true" />}
                  <svg width="80" height="62" viewBox="0 0 200 168" aria-hidden="true"><StudioIllustration motif={motif} /></svg>
                  <span>{my ? myCollections[collection].designs[index] : name}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <div className={styles.inputRow}>
            <label>{my ? 'ကတ်ခေါင်းစဉ်' : 'Card title'}<input placeholder={sampleTitle} maxLength={32} value={title} onChange={(event) => setTitle(event.target.value)} /></label>
            <label>{my ? 'ကျန်ရက်' : 'Days to go'}<input inputMode="numeric" maxLength={3} placeholder={displayDays(entry.days, my)} value={displayDays(days, my)}
              onChange={(event) => {
                const next = event.target.value.replace(/[၀-၉]/g, (digit) => String(digit.charCodeAt(0) - 0x1040))
                if (/^[0-9]{0,3}$/.test(next)) setDays(next)
              }} /></label>
          </div>
          <div className={styles.actions}>
            <label className={styles.fileButton}><ImagePlus size={17} aria-hidden="true" /> {my ? (photo ? 'ဓာတ်ပုံ ပြောင်းရန်' : 'ဓာတ်ပုံ ထည့်ရန်') : (photo ? 'Change photo' : 'Add photo')}
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={selectPhoto} />
            </label>
            {photo && <button className={styles.textLink} type="button" onClick={() => {
              photoRequest.current += 1
              setPhoto('')
              setStatus('photoRemoved')
            }}><X size={16} aria-hidden="true" /> {my ? 'ဖယ်ရန်' : 'Remove'}</button>}
          </div>
          <button type="button" className={styles.primary} onClick={download} disabled={busy}><Download size={17} aria-hidden="true" /> {my ? 'PNG ဒေါင်းလုဒ်လုပ်ရန်' : 'Download PNG'}</button>
          <p className={styles.finePrint}>{my ? 'စမ်းသုံးရန် သက်သက်ပါ။ ဓာတ်ပုံက ဒီ browser tab ထဲမှာပဲ ရှိပြီး သင်ဒေါင်းလုဒ်လုပ်တဲ့ ကတ်ကိုပဲ သိမ်းပါတယ်။' : 'Demo only. Your photo stays in this tab; only the downloaded card is saved.'}</p>
          <p className={styles.status} role="status">{status && messages[status][my ? 1 : 0]}</p>
        </div>
      </div>
    </section>
  )
}
