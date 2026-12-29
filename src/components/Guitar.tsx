import { useCallback, useEffect, useRef, useState } from 'react'

// A real guitar's proportions: each fret sits at bridge - scale / 2^(n/12).
const NUT = 210, BRIDGE = 1450, MID = 250, GAP = 17
const strings = [0, 1, 2, 3, 4, 5].map(i => MID + (i - 2.5) * GAP)
const frets = Array.from({ length: 19 }, (_, i) => BRIDGE - (BRIDGE - NUT) / 2 ** ((i + 1) / 12))
const inlays = [3, 5, 7, 9, 15].map(n => ((n > 1 ? frets[n - 2] : NUT) + frets[n - 1]) / 2)
const twelfth = (frets[10] + frets[11]) / 2
// Held as in the photo: the thinnest string is at the bottom. E A D G B E.
const pitch = [82.41, 110, 146.83, 196, 246.94, 329.63]
const pegs = [70, 108, 146]

const line = (y: number, bend = 0) => `M${NUT} ${y}Q${(NUT + BRIDGE) / 2} ${y + bend * 2} ${BRIDGE} ${y}`

/** Karplus-Strong: a burst of noise, repeatedly averaged, rings like a plucked string. */
function pluckSound(ctx: AudioContext, hz: number, at = 0) {
  const n = Math.round(ctx.sampleRate / hz), len = ctx.sampleRate * 2
  const buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = i < n ? Math.random() * 2 - 1 : 0.498 * (d[i - n] + d[i - n + 1])
  const src = ctx.createBufferSource(), gain = ctx.createGain()
  src.buffer = buf
  gain.gain.value = 0.22
  src.connect(gain).connect(ctx.destination)
  src.start(ctx.currentTime + at)
}

export function useGuitar() {
  const paths = useRef<(SVGPathElement | null)[]>([])
  const live = useRef(strings.map(() => ({ amp: 0, t: 0 })))
  const frame = useRef(0)
  const audio = useRef<AudioContext | null>(null)
  const [sound, setSound] = useState(false)
  const soundOn = useRef(false)

  const tick = useCallback((now: number) => {
    let moving = false
    live.current.forEach((s, i) => {
      if (!s.amp) return
      const t = (now - s.t) / 1000
      const a = t < 0 ? 0 : s.amp * Math.exp(-2.6 * t)
      if (t > 0 && a < 0.15) s.amp = 0
      else moving = true
      paths.current[i]?.setAttribute('d', line(strings[i], s.amp ? a * Math.cos(t * (62 + i * 9)) : 0))
    })
    frame.current = moving ? requestAnimationFrame(tick) : 0
  }, [])

  const pluck = useCallback((i: number, delay = 0, amp = 11) => {
    if (soundOn.current && audio.current) pluckSound(audio.current, pitch[i], delay)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    live.current[i] = { amp, t: performance.now() + delay * 1000 }
    if (!frame.current) frame.current = requestAnimationFrame(tick)
  }, [tick])

  const strum = useCallback((amp?: number) => strings.forEach((_, i) => pluck(i, i * 0.055, amp)), [pluck])

  const toggleSound = () => {
    const on = !soundOn.current
    soundOn.current = on
    setSound(on)
    if (!on) return
    audio.current ??= new AudioContext()
    audio.current.resume().catch(() => {})
    strum()
  }

  // One quiet strum when the page opens.
  useEffect(() => {
    const t = setTimeout(() => strum(8), 500)
    return () => { clearTimeout(t); cancelAnimationFrame(frame.current); frame.current = 0 }
  }, [strum])

  return { paths, pluck, sound, toggleSound }
}

export function Guitar({ paths, pluck }: Pick<ReturnType<typeof useGuitar>, 'paths' | 'pluck'>) {
  const svg = useRef<SVGSVGElement>(null)
  const last = useRef<number | null>(null)
  const yOf = (e: React.PointerEvent) => {
    const m = svg.current?.getScreenCTM()
    if (!m) return null
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse())
    return p.x > NUT && p.x < BRIDGE ? p.y : null
  }
  const move = (e: React.PointerEvent) => {
    const y = yOf(e), was = last.current
    last.current = y
    if (y === null || was === null) return
    strings.forEach((s, i) => { if ((was < s && y >= s) || (was > s && y <= s)) pluck(i) })
  }
  const down = (e: React.PointerEvent) => {
    const y = yOf(e)
    if (y === null || y < strings[0] - 30 || y > strings[5] + 30) return
    const near = strings.reduce((b, s, i) => (Math.abs(s - y) < Math.abs(strings[b] - y) ? i : b), 0)
    pluck(near)
  }
  const body = 'M898 196C872 96 940 26 1046 24C1146 22 1186 66 1262 64C1350 60 1420 -30 1600 -44H1760V548H1600C1420 536 1350 442 1262 438C1190 436 1160 478 1086 476C1012 474 990 430 992 386C994 346 940 330 898 318Z'
  return (
    <svg ref={svg} className="guitar" viewBox="0 0 1600 500" preserveAspectRatio="xMaxYMid slice" role="img"
      aria-label="An acoustic guitar lying on its side. Its six strings vibrate when you brush across them."
      onPointerMove={move} onPointerDown={down} onPointerLeave={() => { last.current = null }}>
      <defs>
        <linearGradient id="g-wood" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stopColor="#b3492f" /><stop offset=".55" stopColor="#8f3423" /><stop offset="1" stopColor="#64211a" /></linearGradient>
        <linearGradient id="g-neck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a2a20" /><stop offset="1" stopColor="#371510" /></linearGradient>
        <linearGradient id="g-fret" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f9aa4" /><stop offset=".5" stopColor="#f2f5f7" /><stop offset="1" stopColor="#7c8791" /></linearGradient>
        <radialGradient id="g-hole" cx=".42" cy=".36"><stop offset="0" stopColor="#3a130d" /><stop offset="1" stopColor="#170604" /></radialGradient>
        <clipPath id="bodyClip"><path d={body} /></clipPath>
      </defs>
      {/* shadow on the denim */}
      <path d={body} transform="translate(-10 26)" fill="#0a2f59" opacity=".55" />
      <path d="M200 322H920V348H190Z" fill="#0a2f59" opacity=".55" />
      {/* body */}
      <path d={body} fill="url(#g-wood)" />
      <g clipPath="url(#bodyClip)">
        {[60, 98, 128, 168, 352, 380, 412, 452, 490].map((y, i) => (
          <path key={y} d={`M860 ${y}C1080 ${y - 14 + i * 3} 1300 ${y + 16 - i * 3} 1700 ${y}`} stroke="#4d1712" strokeWidth={i % 3 ? 1.5 : 3} opacity=".28" fill="none" />
        ))}
        <path d={body} fill="none" stroke="#2a0d09" strokeWidth="22" />
        <path d={body} fill="none" stroke="#f1e3c4" strokeWidth="11" />
        <path d="M1082 330C1140 372 1240 372 1296 330C1290 398 1220 424 1160 402C1118 388 1092 366 1082 330Z" fill="#2a0d09" opacity=".82" />
      </g>
      {/* soundhole */}
      <circle cx="1190" cy={MID} r="98" fill="none" stroke="#2a0d09" strokeWidth="12" />
      <circle cx="1190" cy={MID} r="98" fill="none" stroke="#e3b765" strokeWidth="7" strokeDasharray="7 4" />
      <circle cx="1190" cy={MID} r="82" fill="url(#g-hole)" stroke="#e8d5ae" strokeWidth="3" />
      {/* headstock */}
      {pegs.map(x => (
        <g key={x} fill="url(#g-fret)">
          <rect x={x - 4} y="146" width="8" height="40" /><ellipse cx={x} cy="140" rx="13" ry="10" />
          <rect x={x - 4} y="314" width="8" height="40" /><ellipse cx={x} cy="360" rx="13" ry="10" />
        </g>
      ))}
      <path d="M214 188L176 176H44Q30 176 32 192L40 250L32 308Q30 324 44 324H176L214 312Z" fill="#6f281d" />
      <path d="M214 188L176 176H44Q30 176 32 192L33 198H172L214 208Z" fill="#a9452e" opacity=".7" />
      {/* neck and frets */}
      <path d={`M${NUT} 190H1062V310H${NUT}Z`} fill="url(#g-neck)" />
      <path d={`M${NUT} 190H1062V194H${NUT}Z`} fill="#a05a44" />
      {frets.filter(x => x < 1062).map(x => <rect key={x} x={x - 2} y="190" width="4" height="120" fill="url(#g-fret)" />)}
      <g fill="#efe6d2">
        {inlays.map(x => <circle key={x} cx={x} cy={MID} r="7" />)}
        <circle cx={twelfth} cy={MID - 34} r="7" /><circle cx={twelfth} cy={MID + 34} r="7" />
        <rect x={NUT - 5} y="188" width="9" height="124" />
      </g>
      {/* bridge */}
      <path d="M1424 158Q1446 150 1476 158L1488 250L1476 342Q1446 350 1424 342Z" fill="#2a0d09" />
      <rect x="1446" y="196" width="7" height="108" fill="#efe6d2" />
      {strings.map((y, i) => <circle key={y} cx={1468} cy={y} r="4.5" fill={i % 2 ? '#efe6d2' : '#fff'} />)}
      {/* strings, headstock end first */}
      {strings.map((y, i) => {
        const x = pegs[i < 3 ? i : 5 - i], py = i < 3 ? 200 + i * 6 : 300 - (5 - i) * 6
        return <g key={y}><path d={`M${NUT} ${y}L${x} ${py}`} stroke="#d9dfe4" strokeWidth="1.6" /><circle cx={x} cy={py} r="7" fill="url(#g-fret)" /></g>
      })}
      {strings.map((y, i) => (
        <g key={y}>
          <path d={line(y + 5)} stroke="#170604" strokeWidth="2.4" opacity=".4" fill="none" />
          <path ref={el => { paths.current[i] = el }} d={line(y)} stroke={i < 4 ? '#f0d9a8' : '#f4f7f9'} strokeWidth={4 - i * 0.45} fill="none" />
        </g>
      ))}
    </svg>
  )
}
