import { FormEvent, useState } from 'react'
import { SITE_EMAIL, SITE_SMS_URI } from '../config/site'

export default function MissingItemBox() {
  const [need, setNeed] = useState('')

  const send = (event: FormEvent) => {
    event.preventDefault()
    const body = need.trim()
    if (!body) return
    window.location.href = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent("Don't see it? Tell us.")}&body=${encodeURIComponent(body)}`
  }

  const textHref = `${SITE_SMS_URI}?body=${encodeURIComponent(need.trim())}`

  return (
    <section className="section" aria-labelledby="missing-heading">
      <div className="section-shell">
        <form className="missing-box" onSubmit={send}>
          <h2 id="missing-heading" className="panel-title">Missing a machine? Tell us.</h2>
          <label className="form-field">
            <span>What did you need that we didn&apos;t have?</span>
            <input
              type="text"
              value={need}
              onChange={(event) => setNeed(event.target.value)}
              required
            />
          </label>
          <div className="hero-actions">
            <button type="submit" className="btn-primary">Send</button>
            {need.trim() ? (
              <a className="btn-secondary" href={textHref}>Text</a>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  )
}
