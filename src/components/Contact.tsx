import { useEffect, useRef, useState } from 'react'
import { person } from '../content'

const sandbox = import.meta.env.MODE === 'sandbox'
const KEY = 'contact-draft'
type State = 'idle' | 'sending' | 'sent' | 'failed' | 'sandbox'

export function Contact() {
  const form = useRef<HTMLFormElement>(null)
  const [state, setState] = useState<State>('idle')
  const [copied, setCopied] = useState(false)

  // Keep an unsent message if the page reloads.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? '{}') as Record<string, string>
      for (const [k, v] of Object.entries(saved)) {
        const el = form.current?.elements.namedItem(k)
        if ((el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) && !el.value) el.value = v
      }
    } catch { /* storage can be blocked */ }
  }, [])
  const fields = () => Object.fromEntries([...new FormData(form.current!)].map(([k, v]) => [k, String(v)]))
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(fields())) } catch { /* as above */ } }

  async function send(e: React.FormEvent) {
    e.preventDefault()
    if (sandbox) return setState('sandbox')
    setState('sending')
    try {
      const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ 'form-name': 'contact', ...fields() }).toString() })
      if (!r.ok) throw new Error(String(r.status))
      form.current?.reset()
      try { sessionStorage.removeItem(KEY) } catch { /* as above */ }
      setState('sent')
    } catch { setState('failed') }
  }
  const copy = () => navigator.clipboard.writeText(person.email).then(() => setCopied(true)).catch(() => {})
  const note = {
    idle: '', sending: '', sent: 'Message sent. I will reply by email.',
    failed: `The message was not sent. Try again, or write to ${person.email}.`,
    sandbox: 'This is a preview, so nothing was sent. The form works on the live site.',
  }[state]

  return (
    <section id="contact" className="contact">
      <div className="wrap two">
        <div>
          <h2>Get in touch</h2>
          <p>Hiring, or have a project in mind? Send me a message. I am also open to freelance work.</p>
          <p className="mail"><a href={`mailto:${person.email}`}>{person.email}</a></p>
          <button type="button" className="ghost" onClick={copy}>{copied ? 'Email copied' : 'Copy email'}</button>
          <ul className="links">{person.links.map(l => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
        </div>
        <form ref={form} name="contact" onSubmit={send} onInput={save}>
          <label htmlFor="c-name">Name</label><input id="c-name" name="name" autoComplete="name" required />
          <label htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="c-message">Message</label><textarea id="c-message" name="message" rows={5} required />
          <input className="trap" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="solid" disabled={state === 'sending'}>{state === 'sending' ? 'Sending message' : 'Send message'}</button>
          <p role="status" className="note">{note}</p>
        </form>
      </div>
    </section>
  )
}
