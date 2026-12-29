import type { Art as Kind } from '../content'

const taken = [1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0]
const paint = ['#c9d9e8', '#b3492f', '#f4f7f9', '#5d9bd6']

function Car({ x, y, up, c }: { x: number; y: number; up: boolean; c: string }) {
  return (
    <g transform={`translate(${x} ${y})${up ? '' : ' rotate(180)'}`}>
      <rect x="-19" y="-38" width="42" height="82" rx="12" fill="#0a2f59" opacity=".5" />
      <rect x="-21" y="-42" width="42" height="84" rx="12" fill={c} />
      <path d="M-15 -18Q0 -28 15 -18L12 -6H-12Z" fill="#12314f" /><path d="M-12 22H12L14 32Q0 37 -14 32Z" fill="#12314f" />
      <path d="M-16 -36h8M8 -36h8" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </g>
  )
}

function Parking() {
  return (
    <svg viewBox="0 0 640 460" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration: a car park from above, with free bays marked and a parking meter.">
      <rect width="640" height="460" fill="#1b5c9f" />
      <rect y="170" width="640" height="120" fill="#14467c" />
      <path d="M20 230H620" stroke="#dbe8f4" strokeWidth="4" strokeDasharray="34 26" opacity=".8" />
      {taken.map((t, i) => {
        const top = i < 6, x = 72 + (i % 6) * 99, y = top ? 92 : 368
        return (
          <g key={i}>
            <path d={top ? `M${x - 49} 28V156M${x + 49} 28V156` : `M${x - 49} 304V432M${x + 49} 304V432`} stroke="#fff" strokeWidth="4" />
            {t ? <Car x={x} y={y} up={!top} c={paint[i % 4]} /> : <g><rect x={x - 36} y={y - 52} width="72" height="104" fill="#e3b765" /><text x={x} y={y + 6} textAnchor="middle" fontSize="19" fontWeight="700" fill="#3a1d05">Free</text></g>}
          </g>
        )
      })}
      <Car x={318} y={262} up c="#f4f7f9" />
    </svg>
  )
}

function Chain() {
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration: a watch linked to a chain of ownership records.">
      <rect width="400" height="260" fill="#7d2b1f" />
      <path d="M96 0H144L138 70H102ZM102 190H138L144 260H96Z" fill="#4d1712" />
      <circle cx="120" cy="130" r="68" fill="#e3b765" /><circle cx="120" cy="130" r="55" fill="#fff" />
      {[0, 90, 180, 270].map(a => <path key={a} d="M120 82V92" stroke="#2a0d09" strokeWidth="4" transform={`rotate(${a} 120 130)`} />)}
      <path d="M120 130V98M120 130L142 144" stroke="#2a0d09" strokeWidth="5" strokeLinecap="round" />
      <path d="M188 130H214M296 78V104M296 156V182" stroke="#f1d9b0" strokeWidth="6" />
      {[['Made', 52], ['Sold', 130], ['Yours now', 208]].map(([t, y], i) => (
        <g key={t}><rect x="214" y={+y - 26} width="164" height="52" fill={i === 2 ? '#fff' : '#a9452e'} />
          <text x="230" y={+y + 6} fontSize="18" fontWeight="600" fill={i === 2 ? '#4d1712' : '#fff'}>{t}</text>
          <path d={`M340 ${y}l8 8l15 -17`} fill="none" stroke={i === 2 ? '#7d2b1f' : '#f1d9b0'} strokeWidth="4" /></g>
      ))}
    </svg>
  )
}

function Flow() {
  const chart = (x: number, last: string, off = false) => (
    <g transform={`translate(${x} 0)`} strokeWidth="4" stroke="#0c2138" fill="#fff">
      <path d="M0 62V74M0 128V142M0 196V208M44 101H66V223H40" fill="none" />
      <rect x="-40" y="26" width="80" height="36" rx="18" />
      <path d="M0 74L44 101L0 128L-44 101Z" />
      <rect x="-40" y="142" width="80" height="54" fill={off ? '#b3492f' : '#fff'} />
      <rect x="-40" y="208" width="80" height="32" rx="16" />
      <text x="0" y="175" textAnchor="middle" fontSize="16" fontWeight="700" stroke="none" fill={off ? '#fff' : '#0c2138'}>{last}</text>
    </g>
  )
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration: two flowcharts compared step by step, with one step that does not match.">
      <rect width="400" height="260" fill="#9cc7ee" />
      <g stroke="#14508c" strokeWidth="4" strokeDasharray="3 8" strokeLinecap="round"><path d="M136 44H254M170 101H242M136 224H254" /></g>
      <path d="M190 158l20 20m0 -20l-20 20" stroke="#b3492f" strokeWidth="6" />
      {chart(94, 'x + 1')}{chart(298, 'x \u2212 1', true)}
    </svg>
  )
}

function Salary() {
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration: a car standing on a pay packet that is split into parts.">
      <rect width="400" height="260" fill="#14508c" />
      <g fontSize="17" fontWeight="600"><rect x="30" y="184" width="150" height="50" fill="#fff" /><text x="44" y="215" fill="#0c2138">Take-home</text>
        <rect x="180" y="184" width="104" height="50" fill="#e3b765" /><text x="194" y="215" fill="#3a1d05">Lease</text>
        <rect x="284" y="184" width="86" height="50" fill="#b3492f" /><text x="296" y="215" fill="#fff">Service</text></g>
      <path d="M84 158C82 126 96 116 128 112L166 74Q172 68 182 68H254Q264 68 270 75L300 110C326 114 330 128 328 158Z" fill="#e9f1f8" />
      <path d="M146 110L174 82H212V110ZM222 82H252L276 110H222Z" fill="#12314f" /><path d="M84 142H328V158H84Z" fill="#b9cde0" />
      {[138, 276].map(x => <g key={x}><circle cx={x} cy="158" r="26" fill="#0c2138" /><circle cx={x} cy="158" r="11" fill="#c9d9e8" /></g>)}
    </svg>
  )
}

const all = { parking: Parking, chain: Chain, flow: Flow, salary: Salary }
export function Art({ kind }: { kind: Kind }) { const A = all[kind]; return <A /> }
