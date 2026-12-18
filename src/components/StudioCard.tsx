import { useId, useLayoutEffect, useRef, useState } from 'react'
import StudioIllustration, { type Motif } from './StudioIllustration'

export type StudioDesign = readonly [name: string, paper: string, ink: string, accent: string, motif: Motif]

const studioTitleFont = {
  serif: 'Georgia, Noto Sans Myanmar, Myanmar Sangam MN, Myanmar Text, Padauk, serif',
  sans: 'Arial, Noto Sans Myanmar, Myanmar Sangam MN, Myanmar Text, Padauk, sans-serif',
}

type Props = {
  template: StudioDesign
  layout: number
  eventName: string
  title: string
  date: string
  count: string
  countLabel: string
  today: boolean
  anniversary: boolean
  photo: string
  my: boolean
}

export default function StudioCard({ template, layout, eventName, title, date, count, countLabel, today, anniversary, photo, my }: Props) {
  const id = useId()
  const [, paper, ink, accent, motif] = template
  const side = layout === 1
  const centered = layout === 0
  const titleX = side ? 26 : 180
  const titleY = centered ? 205 : side ? 253 : 75
  const countY = centered ? 266 : side ? 147 : 290
  const dateY = centered ? 307 : side ? 288 : 226
  const art = centered ? [93, 51, 174, 132] : side ? [162, 71, 175, 141] : [93, 85, 174, 131]
  const titleText = useRef<SVGTextElement>(null)
  const [titleScale, setTitleScale] = useState(1)

  useLayoutEffect(() => {
    if (!titleText.current?.getBBox) return
    // SVG bounds are in card units and exclude the parent scale, even on mobile.
    const { x, width } = titleText.current.getBBox()
    const left = Math.max(1, -x)
    const right = Math.max(1, x + width)
    setTitleScale(Math.min(1, (titleX - 20) / left, (340 - titleX) / right))
  }, [title, titleX, anniversary, my])

  return (
    <g clipPath={`url(#${id}-card)`}>
      <defs><clipPath id={`${id}-card`}><rect width="360" height="360" rx="22" /></clipPath></defs>
      <rect width="360" height="360" fill={paper} />
      {centered && <rect x="10" y="10" width="340" height="340" rx="17" fill="none" stroke={accent} strokeOpacity=".25" />}
      {side && <g fill="none" stroke={accent} opacity=".18">
        {[155, 175, 195].map((r) => <circle key={r} cx="323" cy="36" r={r} />)}
      </g>}
      {photo ? <>
        <defs><clipPath id={id}><rect x={art[0]} y={art[1]} width={art[2]} height={art[3]} rx="12" /></clipPath></defs>
        <image href={photo} x={art[0]} y={art[1]} width={art[2]} height={art[3]} clipPath={`url(#${id})`} preserveAspectRatio="xMidYMid slice" />
      </> : <svg x={art[0]} y={art[1]} width={art[2]} height={art[3]} viewBox="0 0 200 168" aria-hidden="true">
        <StudioIllustration motif={motif} />
      </svg>}
      <g fill={ink} textAnchor={side ? 'start' : 'middle'} fontFamily={studioTitleFont.sans} fontWeight="700">
        <text x={titleX} y={side ? 49 : 36} fill={accent} fontSize="13" letterSpacing={my ? undefined : 1.6}>{eventName.toUpperCase()}</text>
        <g transform={`translate(${titleX} ${titleY}) scale(${titleScale})`}>
          <text ref={titleText} fontSize="28" textAnchor={side ? 'start' : 'middle'}
            fontFamily={anniversary ? studioTitleFont.serif : studioTitleFont.sans}
            fontStyle={anniversary && !my ? 'italic' : 'normal'}>{title}</text>
        </g>
        {!centered && !side && <path d="M25 221h82m146 0h82" stroke={accent} strokeDasharray="2 3" strokeOpacity=".55" />}
        <text x={titleX} y={dateY} fill={side ? accent : ink} fontSize={my ? 12 : 14}>{date}</text>
        {side ? <>
          {!today && <text x={26} y={countY} fill={accent} fontSize="58">{count}</text>}
          <text x={26} y={today ? countY : countY + 29} fontSize={my ? 13 : 15}>{countLabel}</text>
        </> : <text x={180} y={countY}>
          {!today && <tspan fill={accent} fontSize="55">{count}</tspan>}
          <tspan dx={today ? 0 : 8} dy={today ? 0 : -11} fontSize={my ? 13 : 15}>{countLabel}</tspan>
        </text>}
        <text x={titleX} y={side ? 322 : 339} fill={accent} fontSize="9" letterSpacing="2.6">LOKI · DATY</text>
      </g>
    </g>
  )
}
