import { FormEvent, useState } from 'react'
import { CTA_PHOTO } from '../config/catalog'
import { SITE_SMS_URI } from '../config/site'

export default function TextPhotoHelper() {
  const [town, setTown] = useState('')
  const [jobType, setJobType] = useState('')
  const [dates, setDates] = useState('')

  const body = [
    "Hi Neal, here's a photo of my job.",
    town.trim() ? `Town: ${town.trim()}` : '',
    jobType.trim() ? `Job type: ${jobType.trim()}` : '',
    dates.trim() ? `Dates: ${dates.trim()}` : '',
    'What machine do I need?',
  ]
    .filter(Boolean)
    .join('\n')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    window.location.href = `${SITE_SMS_URI}?body=${encodeURIComponent(body)}`
  }

  return (
    <form className="photo-helper" onSubmit={submit}>
      <label className="form-field">
        <span>Town</span>
        <input type="text" value={town} onChange={(event) => setTown(event.target.value)} />
      </label>
      <label className="form-field">
        <span>Job type</span>
        <input type="text" value={jobType} onChange={(event) => setJobType(event.target.value)} />
      </label>
      <label className="form-field">
        <span>Dates</span>
        <input type="text" value={dates} onChange={(event) => setDates(event.target.value)} />
      </label>
      <button type="submit" className="btn-secondary">{CTA_PHOTO}</button>
    </form>
  )
}
