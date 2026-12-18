import { useId } from 'react'

export type Motif = 'cake' | 'balloons' | 'gift' | 'letter' | 'moon' | 'rings' | 'summit' | 'orbit' | 'sunrise'

const twinkle = 'M0-10 2.6-2.6 10 0 2.6 2.6 0 10-2.6 2.6-10 0-2.6-2.6Z'
const heart = 'M0 19C-5 16-24 4-24-8c0-13 17-17 24-5 7-12 24-8 24 5C24 4 5 16 0 19Z'

export default function StudioIllustration({ motif }: { motif: Motif }) {
  const id = useId()
  const gold = `url(#${id}-gold)`
  const rose = `url(#${id}-rose)`
  const coral = `url(#${id}-coral)`
  const teal = `url(#${id}-teal)`
  return (
    <>
      <defs>
        <linearGradient id={`${id}-gold`} x2=".75" y2="1">
          <stop stopColor="#fff3b2" /><stop offset=".52" stopColor="#ffd171" /><stop offset="1" stopColor="#e99c3e" />
        </linearGradient>
        <linearGradient id={`${id}-rose`} x2=".7" y2="1">
          <stop stopColor="#ffc8d0" /><stop offset=".6" stopColor="#fb769c" /><stop offset="1" stopColor="#da3a6d" />
        </linearGradient>
        <linearGradient id={`${id}-coral`} x2="1" y2="1">
          <stop stopColor="#ffab8e" /><stop offset="1" stopColor="#e44261" />
        </linearGradient>
        <linearGradient id={`${id}-teal`} x2="1" y2="1">
          <stop stopColor="#8dead8" /><stop offset="1" stopColor="#27a99e" />
        </linearGradient>
      </defs>
      {motif === 'cake' && <>
        <ellipse cx="100" cy="156" rx="71" ry="9" fill="#ef819c" opacity=".3" />
        <path d="M94 139h12v14l18 3H76l18-3Z" fill="#318d83" />
        <ellipse cx="100" cy="139" rx="65" ry="9" fill="#64bfb0" />
        <rect x="43" y="108" width="114" height="29" rx="8" fill={rose} />
        <path d="M43 124h114" stroke="#b82c55" strokeWidth="5" />
        <path d="M43 102h114v12q-8 12-15 0-9 15-17 0-9 15-18 0-9 15-17 0-9 15-17 0-8 13-15 0-8 12-15 0Z" fill="#fff3c3" />
        <rect x="60" y="81" width="80" height="20" rx="4" fill={coral} />
        <path d="M60 77q0-9 10-9h60q10 0 10 9v10q-7 12-14 0-6 14-13 0-7 14-14 0-7 14-14 0-7 13-14 0-7 11-11 0Z" fill="#fffbed" />
        {[80, 100, 120].map((x, i) => <g key={x} transform={`translate(${x} ${i === 1 ? 0 : 7})`}>
          <rect x="-3.5" y="40" width="7" height={i === 1 ? 29 : 22} rx="2" fill="#22877f" />
          <path d="M-3 49 3 45m-6 12 6-4m-6 12 6-4" stroke="#fff9de" strokeWidth="2" />
          <path d="M0 23q12 15 0 15-12 0 0-15" fill="#ff9d3d" />
        </g>)}
      </>}
      {motif === 'balloons' && <>
        <path d="M58 100q31 17 41 42m8-47q-10 22-8 47m42-34q-24 13-42 34" fill="none" stroke="#fde2ba" strokeWidth="1.6" />
        <path d="M58 103C19 88 24 43 53 40c36-3 41 38 5 63Z" fill={teal} />
        <path d="M141 109c-36-18-34-58-3-62 35-5 45 40 3 62Z" fill={gold} />
        <path d="M100 99c-51-28-43-72-4-76 41-4 56 43 4 76Z" fill={rose} />
        <path d="M46 51q-13 6-11 20m52-37q-13 3-16 16m68 7 8 2" fill="none" stroke="#fff9eb" strokeWidth="4" strokeLinecap="round" opacity=".8" />
        <path d="M99 143q-32-29-32-9 1 17 32 9 29-24 28-9-1 15-28 9l-11 15m11-15 12 15" fill="none" stroke="#ff809e" strokeWidth="3" />
      </>}
      {motif === 'gift' && <>
        <ellipse cx="102" cy="147" rx="71" ry="8" fill="#d39c3d" opacity=".3" />
        <g transform="rotate(-8 100 92)">
          <rect x="50" y="73" width="104" height="74" rx="7" fill={coral} />
          <path d="M50 88h104" stroke="#bf3856" strokeWidth="8" />
          <rect x="42" y="62" width="120" height="26" rx="6" fill="#ff8768" />
          <path d="M90 62h23v85H90Z" fill="#168079" />
          <path d="M101 63C64 60 48 31 65 25c13-6 28 18 36 38Zm0 0c32-1 57-22 50-34-10-17-38 8-50 34Z" fill="none" stroke="#168079" strokeWidth="9" strokeLinejoin="round" />
          <path d="m117 102 8-7 15 9 1 17-22 4Z" fill="#fff2ce" />
          <path d={heart} transform="translate(129 111) scale(.23)" fill="#e24d65" />
        </g>
      </>}
      {motif === 'letter' && <>
        <g transform="rotate(-8 100 90)">
          <path d="m36 72 56-45q8-7 16 0l56 45v61H36Z" fill="#ab3858" />
          <rect x="48" y="41" width="104" height="73" rx="5" fill="#fff9e9" />
          <path d={heart} transform="translate(100 70) scale(.85)" fill="#f14f72" />
          <path d="m36 72 64 36 64-36v54q0 10-10 10H46q-10 0-10-10Z" fill={coral} />
          <path d="m40 133 60-40 60 40q-4 4-9 4H49q-5 0-9-4Z" fill="#ffb798" />
          <circle cx="100" cy="100" r="11" fill="#bc3d58" stroke="#ef866d" strokeWidth="2" />
          <path d={twinkle} transform="translate(100 100) scale(.62)" fill="#ffdf9a" />
        </g>
        <path d={heart} transform="translate(40 37) rotate(-15) scale(.45)" fill="#fb839b" />
        <path d={heart} transform="translate(167 47) rotate(15) scale(.36)" fill="#fb839b" />
      </>}
      {motif === 'moon' && <>
        <circle cx="100" cy="84" r="59" fill="#a969a5" opacity=".23" />
        <circle cx="100" cy="84" r="53" fill="none" stroke="#d492bd" strokeDasharray="1 5" opacity=".65" />
        <path d="M109 37a47 47 0 1 0 36 68 43 43 0 0 1-36-68Z" fill={gold} />
        <path d={heart} transform="translate(121 71) scale(.94)" fill={rose} />
        <path d="M112 65q1-7 8-5" fill="none" stroke="#ffdfd3" strokeWidth="3" strokeLinecap="round" />
      </>}
      {motif === 'rings' && <>
        <ellipse cx="100" cy="92" rx="84" ry="38" transform="rotate(-19 100 92)" fill="none" stroke="#f9d68e" opacity=".43" />
        <circle cx="78" cy="91" r="37" fill="none" stroke={gold} strokeWidth="9" />
        <circle cx="123" cy="91" r="37" fill="none" stroke={coral} strokeWidth="9" />
        <path d="M78 54a37 37 0 0 1 35 25" fill="none" stroke={gold} strokeWidth="9" />
        <path d="m129 53-13-17 8-10 17 2 7 13Z" fill="#fff1ce" />
        <path d="m129 53-3-17 15-8 7 13Z" fill="#f6ce88" />
        <path d="m129 53-3-17 15-8Z" fill="#fff9e7" />
      </>}
      {motif === 'summit' && <>
        <circle cx="100" cy="85" r="64" fill={gold} />
        <circle cx="128" cy="66" r="19" fill="#fff4c8" />
        <path d="m9 121 47-57 20 22 26-44 53 79Z" fill="#73aa99" />
        <path d="m56 64 20 22 26-44 53 79-64 19-32-18 22-34Z" fill="#21564e" />
        <path d="m44 79 12-15 14 16-9-2-5 6-5-5Zm34 7 24-44 21 32-11-3-9 13-8-8Z" fill="#fff7d9" />
        <path d="M9 121q40-10 91 2 50-42 91-20c-41 53-112 76-182 18Z" fill="#448f7e" />
        <path d="M19 130q56 13 105-9 44-18 67-18c-58 59-119 60-172 27Z" fill="#163e3a" />
        <path d="M19 64q8-4 14 3 4-10 13-9m102 28q8-4 14 3 4-10 13-9M38 44q6-4 10 2 5-8 11-9" fill="none" stroke="#255652" strokeWidth="2.5" strokeLinecap="round" />
      </>}
      {motif === 'orbit' && <>
        <defs><linearGradient id={`${id}-planet`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f0f4a4" /><stop offset=".55" stopColor="#b9df8f" /><stop offset="1" stopColor="#55aa9d" />
        </linearGradient></defs>
        <ellipse cx="100" cy="84" rx="78" ry="23" transform="rotate(-24 100 84)" fill="none" stroke="#77c7b3" strokeWidth="3" />
        <circle cx="100" cy="84" r="47" fill={`url(#${id}-planet)`} />
        <path d="M63 57q37 4 63-12-22 20-65 16Zm-10 30q44 8 87-25-24 30-85 29Zm16 24q43 2 77-27-18 28-74 31Z" fill="#459f8d" opacity=".5" />
        <path d="M23 84a77 22 0 0 0 154 0" transform="rotate(-24 100 84)" fill="none" stroke="#fff2b5" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="100" cy="84" rx="82" ry="27" transform="rotate(-24 100 84)" fill="none" stroke="#bee7c6" opacity=".55" />
      </>}
      {motif === 'sunrise' && <>
        <defs><linearGradient id={`${id}-sun`} x2="0" y2="1"><stop stopColor="#ffc05e" /><stop offset="1" stopColor="#f6755a" /></linearGradient></defs>
        <path d="M46 94a54 54 0 0 1 108 0Z" fill={`url(#${id}-sun)`} />
        <path d="M100 24V12m-29 18-5-11m63 11 5-11M49 44l-9-9m111 9 9-9M35 64l-11-5m141 5 11-5" stroke="#dd7952" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M20 96h160m-141 24h58m23 0h31m-79 19h56" stroke="#25817d" strokeWidth="5" strokeLinecap="round" />
        <path d="M57 108h86m-54 12h22m-48 9h44m14 0h12" stroke="#ef9364" strokeWidth="5" strokeLinecap="round" />
        <path d="M48 79q8-4 14 3 4-9 13-8m49-10q8-4 14 3 4-9 13-9" fill="none" stroke="#285356" strokeWidth="2.5" strokeLinecap="round" />
      </>}
      {!['summit', 'sunrise'].includes(motif) && <g fill={motif === 'cake' || motif === 'letter' || motif === 'gift' ? '#f4a344' : '#ffe39e'}>
        <path d={twinkle} transform="translate(23 75)" />
        <path d={twinkle} transform="translate(174 102) scale(.84)" />
        <path d={twinkle} transform="translate(151 25) scale(.76)" />
      </g>}
      {!['summit', 'sunrise'].includes(motif) && <g fill={motif === 'cake' || motif === 'gift' ? '#23877e' : motif === 'orbit' ? '#fad788' : '#f496aa'}>
        <circle cx="33" cy="116" r="3" /><circle cx="164" cy="62" r="3" /><circle cx="61" cy="28" r="2.6" />
      </g>}
    </>
  )
}
