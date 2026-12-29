import { useState } from 'react'
import { alsoBuilt, electives, job, lead, leadership, person, projects, skills, talks, type Project } from './content'
import { Guitar, useGuitar } from './components/Guitar'
import { Art } from './components/Art'
import { Fretboard } from './components/Fretboard'
import { Contact } from './components/Contact'
import photo from './assets/guitar.jpg'

const sandbox = import.meta.env.MODE === 'sandbox'
const Stack = ({ items }: { items: string[] }) => <ul className="stack">{items.map(s => <li key={s}>{s}</li>)}</ul>

function Hero() {
  const { paths, pluck, sound, toggleSound } = useGuitar()
  const [note, setNote] = useState('')
  return (
    <header className="hero" id="top">
      <nav aria-label="Main">
        <a className="mark" href="#top">Kanchana</a>
        <a href="#work">Work</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
      </nav>
      <div className="intro">
        <p className="hello" lang="si">ආයුබෝවන්</p>
        <h1>{person.name}</h1>
        <p className="now">{person.now}</p>
        <div className="actions">
          <a className="solid" href="#work">See my work</a>
          {sandbox
            ? <button type="button" className="ghost" onClick={() => setNote('The CV downloads from the live site, not from this preview.')}>Download CV</button>
            : <a className="ghost" href={person.cv} download>Download CV</a>}
          <button type="button" className="ghost" aria-pressed={sound} onClick={toggleSound}>{sound ? 'Mute the guitar' : 'Play the guitar'}</button>
        </div>
        <p role="status" className="note">{note}</p>
      </div>
      <Guitar paths={paths} pluck={pluck} />
    </header>
  )
}

const Card = ({ p }: { p: Project }) => (
  <article>
    <Art kind={p.art} />
    <h3>{p.name}</h3>
    <p className="meta">{p.where}, {p.when}</p>
    <p>{p.text}</p>
    <Stack items={p.stack} />
  </article>
)

export function App() {
  return (
    <>
      <Hero />
      <main>
        <section id="work" className="work">
          <div className="lead">
            <Art kind={lead.art} />
            <div>
              <h2>Selected work</h2>
              <h3>{lead.name}</h3>
              <p className="meta">{lead.where}, {lead.when}</p>
              <p>{lead.text}</p>
              <ul className="points">{lead.points!.map(x => <li key={x}>{x}</li>)}</ul>
              <Stack items={lead.stack} />
            </div>
          </div>
          <div className="wrap">
            <div className="cards">{projects.map(p => <Card key={p.name} p={p} />)}</div>
            <h3 className="also">Built at university</h3>
            <ul className="rows">
              {alsoBuilt.map(a => (
                <li key={a.name}><b>{a.href ? <a href={a.href}>{a.name}</a> : a.name}</b><span>{a.text}<small>{a.stack}</small></span><em>{a.when}</em></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience" className="experience">
          <div className="wrap"><h2>Experience</h2><p>Each fret is a year. Each string is something I was working on.</p></div>
          <Fretboard />
          <div className="wrap three">
            <div>
              <h3>{job.title}</h3><p className="meta">{job.where}</p>
              <ul className="points">{job.points.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3>Tech talks</h3><p className="meta">Given at Geveo, on YouTube</p>
              <ul className="plain">{talks.map(t => <li key={t.href}><a href={t.href}>{t.title}</a></li>)}</ul>
            </div>
            <div>
              <h3>Leading teams</h3><p className="meta">University years</p>
              <ul className="plain">{leadership.map(l => <li key={l.role}><b>{l.role}</b><br />{l.where}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="skills" className="skills">
          <div className="wrap">
            <h2>Skills</h2>
            <p>The tools in bold are the ones I use at Geveo.</p>
            <dl>
              {skills.map(s => (
                <div key={s.group}><dt>{s.group}</dt><dd>{s.work.map(x => <b key={x}>{x}</b>)}{s.more.map(x => <span key={x}>{x}</span>)}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section id="education" className="education">
          <div className="wrap two">
            <div><h2>First Class in Information Technology</h2><p className="meta">B.Sc. (Hons), University of Moratuwa, 2020 to 2024</p></div>
            <div>
              <p className="big">3.73 <span>CGPA, with four semesters on the Dean's List</span></p>
              <p>Electives included {electives.slice(0, -1).join(', ')} and {electives.at(-1)}.</p>
              <p><b>Supervised Machine Learning: Regression and Classification</b><br />Certificate from DeepLearning.AI</p>
            </div>
          </div>
        </section>

        <section id="beyond" className="beyond">
          <img src={photo} width={833} height={868} loading="lazy" alt="Kanchana playing an acoustic guitar" />
          <div>
            <h2>Beyond code</h2>
            <p>I play guitar, and I was a member of the Classical Music Society at the University of Moratuwa.</p>
            <p>Before that it was cricket: I played for the under-13 and under-15 teams at Mahinda College, Galle.</p>
          </div>
        </section>
        <Contact />
      </main>
      <footer>
        <p>{person.name}</p>
        <ul>
          {person.links.map(l => (
            <li key={l.label}><a href={l.href} aria-label={l.label} title={l.label}><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d={l.icon} /></svg></a></li>
          ))}
        </ul>
        <a href="#top" aria-label="Back to top" title="Back to top"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M12 21V4M4 12l8-8 8 8" /></svg></a>
      </footer>
    </>
  )
}
