import { fretYears, tracks } from '../content'

const pct = (year: number) => ((year - fretYears[0]) / fretYears.length) * 100

/** Career timeline: every fret is a year and every string is one track. */
export function Fretboard() {
  return (
    <div className="board" style={{ '--years': fretYears.length } as React.CSSProperties}>
      <div className="years" aria-hidden="true">{fretYears.map(y => <span key={y}>{y}</span>)}</div>
      <ol className="neck">
        {tracks.map((t, i) => {
          const late = t.from >= 2024
          return (
            <li key={t.name} className={t.kind}>
              <p style={late ? { right: `${100 - pct(t.to)}%`, textAlign: 'right' } : { left: `${pct(t.from)}%` }} className={late ? 'late' : ''}>
                <b>{t.name}</b> <span>{t.dates}</span>
              </p>
              <i className="string" style={{ height: 4 - i * 0.45 }} />
              <i className="bar" style={{ left: `${pct(t.from)}%`, width: `${pct(t.to) - pct(t.from)}%` }} />
            </li>
          )
        })}
      </ol>
      <ul className="key"><li className="k-work">Work</li><li className="k-study">Study</li><li className="k-uni">University projects</li></ul>
    </div>
  )
}
