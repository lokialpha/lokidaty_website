import { Cake, Download, Heart, ImagePlus, Sparkles, X } from 'lucide-react'
import { useRef, useState, type ChangeEvent } from 'react'
import styles from '../pages/Home.module.css'

const collections = [
  { name: 'Birthday', icon: Cake, title: 'Maya turns 25', days: 8, designs: [
    ['Wish', '#ffe1cc', '#652b1b', '#f38b72'],
    ['Party', '#f8d1e3', '#69264d', '#ee91bb'],
    ['Surprise', '#f9e9ac', '#543a16', '#e8b34e'],
  ] },
  { name: 'Anniversary', icon: Heart, title: 'Our anniversary', days: 17, designs: [
    ['Love Letter', '#f3d5e6', '#5f2848', '#d88bb1'],
    ['Moonlight', '#dcd9fb', '#382b6a', '#a597df'],
    ['Forever', '#f5dbc8', '#5a2e26', '#d7957d'],
  ] },
  { name: 'Custom', icon: Sparkles, title: 'Weekend away', days: 24, designs: [
    ['Summit', '#dbefc8', '#294a2f', '#a3c788'],
    ['Orbit', '#d2eeec', '#184e53', '#8fcac0'],
    ['Sunrise', '#ffe4b6', '#693d20', '#efa56e'],
  ] },
] as const

export default function CardStudioDemo() {
  const [collection, setCollection] = useState<number>(0)
  const [design, setDesign] = useState<number>(0)
  const [title, setTitle] = useState('')
  const [days, setDays] = useState('')
  const [photo, setPhoto] = useState('')
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const preview = useRef<SVGSVGElement>(null)
  const photoRequest = useRef(0)
  const entry = collections[collection]
  const [label, paper, ink, accent] = entry.designs[design]
  const headline = title.trim() || entry.title
  const remaining = days === '' ? entry.days : Number(days)

  function selectPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const request = ++photoRequest.current
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024) {
      setStatus('Choose a JPEG, PNG or WebP image no larger than 8 MB.')
      return
    }
    setStatus('Loading photo…')
    const reader = new FileReader()
    const failed = () => {
      if (photoRequest.current === request) setStatus('Could not open that photo. Try another image.')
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
        setStatus('Photo added.')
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
    setStatus('Preparing your PNG…')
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
      setStatus('PNG download started.')
    } catch {
      setStatus('Could not create the PNG. Try again or remove the photo.')
    } finally {
      URL.revokeObjectURL(source)
      setBusy(false)
    }
  }

  return (
    <section id="card-studio" className={styles.studio} aria-labelledby="studio-title">
      <header className={styles.sectionHeader}>
        <p className={styles.eyebrow}><span className={styles.dot} /> 01 / The creative desk</p>
        <h2 id="studio-title">Card <em>Studio.</em></h2>
        <p>Make the countdown part of the celebration. Pick a design, add a photo if you’d like, and take your card with you.</p>
      </header>
      <div className={styles.workbench}>
        <div className={styles.cardStage}>
          <div className={styles.stageMeta}><span>LIVE PREVIEW</span><span>01 / 1080 × 1080</span></div>
          <svg ref={preview} xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 360 360"
            role="img" aria-label={`${label} card for ${headline}: ${remaining === 0 ? 'Today' : `${remaining} days to go`}`}>
            <rect width="360" height="360" fill={paper} />
            <rect x="12" y="12" width="336" height="336" rx="12" fill="none" stroke={ink} strokeOpacity=".35" />
            {photo ? (
              <svg x="28" y="61" width="304" height="144" overflow="hidden">
                <image href={photo} width="304" height="144" preserveAspectRatio="xMidYMid slice" />
              </svg>
            ) : (
              <g stroke={ink} strokeWidth="1.25" fill="none">
                <ellipse cx="180" cy="131" rx="125" ry="34" transform={`rotate(${[-22, 22, 0][design]} 180 131)`} opacity=".34" />
                <ellipse cx="180" cy="131" rx="125" ry="34" transform={`rotate(${[22, -22, 43][design]} 180 131)`} opacity=".34" />
                <circle cx="180" cy="131" r={design === 1 ? 53 : 45} fill={accent} stroke="none" />
                {collection === 0 && <path d="M156 151h48v-24h-48zm0-15q6 8 12 0 6 8 12 0 6 8 12 0 6 8 12 0m-36-9v-10m12 10v-15m12 15v-10m-24-3v-3m12-2v-3m12 8v-3" strokeWidth="2" />}
                {collection === 1 && <path d="M180 154c-13-12-30-22-25-35 5-12 18-11 25-2 8-10 21-10 25 2 5 13-12 23-25 35Z" strokeWidth="2" />}
                {collection === 2 && <path d="M180 101q4 25 28 30-24 4-28 30-4-26-28-30 24-5 28-30Z" strokeWidth="2" />}
                <path d="M74 153v14m-7-7h14m205-73v16m-8-8h16" />
              </g>
            )}
            <g fill={ink} textAnchor="middle">
              <text x="180" y="40" fontFamily="monospace" fontSize="10" letterSpacing="2">{entry.name.toUpperCase()} / {label.toUpperCase()}</text>
              <text x="180" y="246" fontFamily="Georgia, serif" fontSize={headline.length > 22 ? 22 : 30}
                textLength={headline.length > 17 ? 276 : undefined} lengthAdjust="spacingAndGlyphs">{headline}</text>
              <text x="180" y="293" fontFamily="Georgia, serif" fontStyle="italic" fontSize="25">
                {remaining === 0 ? 'Today is the day' : `${remaining} ${remaining === 1 ? 'day' : 'days'} to go`}
              </text>
              <text x="180" y="325" fontFamily="monospace" fontSize="9" letterSpacing="2">LOKI · DATY</text>
            </g>
          </svg>
        </div>
        <div className={styles.controls}>
          <fieldset>
            <legend>Event type</legend>
            <div className={styles.choices}>
              {collections.map((item, index) => (
                <button key={item.name} type="button" aria-pressed={index === collection}
                  onClick={() => { setCollection(index); setDesign(0) }}>
                  <item.icon size={16} aria-hidden="true" /> {item.name}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Design</legend>
            <div className={styles.choices}>
              {entry.designs.map(([name, color], index) => (
                <button key={name} type="button" aria-pressed={design === index} onClick={() => setDesign(index)}>
                  <span className={styles.swatch} style={{ background: color }} /> {name}
                </button>
              ))}
            </div>
          </fieldset>
          <div className={styles.inputRow}>
            <label>Card title<input placeholder={entry.title} maxLength={32} value={title} onChange={(event) => setTitle(event.target.value)} /></label>
            <label>Days to go<input type="number" inputMode="numeric" min="0" max="999" step="1" placeholder={String(entry.days)} value={days}
              onChange={(event) => {
                const next = event.target.value
                if (next === '' || /^\d{1,3}$/.test(next)) setDays(next)
              }} /></label>
          </div>
          <div className={styles.actions}>
            <label className={styles.fileButton}><ImagePlus size={17} aria-hidden="true" /> {photo ? 'Change photo' : 'Add photo'}
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={selectPhoto} />
            </label>
            {photo && <button className={styles.textLink} type="button" onClick={() => {
              photoRequest.current += 1
              setPhoto('')
              setStatus('Photo removed.')
            }}><X size={16} aria-hidden="true" /> Remove</button>}
          </div>
          <button type="button" className={styles.primary} onClick={download} disabled={busy}><Download size={17} aria-hidden="true" /> Download PNG</button>
          <p className={styles.finePrint}>Demo only. Your photo stays in this tab; only the downloaded card is saved.</p>
          <p className={styles.status} role="status">{status}</p>
        </div>
      </div>
    </section>
  )
}
