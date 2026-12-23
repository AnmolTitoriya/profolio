import { useState } from 'react'

export default function ContactForm({ email }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // No server: the form opens the visitor's email app with the message filled in.
  function handleSubmit(e) {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <form onSubmit={handleSubmit} className="form brackets">
      <p className="form__title mono">
        <i className="led" aria-hidden="true" />
        Send a message
      </p>
      <div className="field">
        <label className="mono" htmlFor="cf-name">
          Your name
        </label>
        <input id="cf-name" required name="name" autoComplete="name" value={form.name} onChange={handleChange} />
      </div>
      <div className="field">
        <label className="mono" htmlFor="cf-email">
          Your email
        </label>
        <input id="cf-email" required type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} />
      </div>
      <div className="field">
        <label className="mono" htmlFor="cf-message">
          Message
        </label>
        <textarea id="cf-message" required name="message" rows={4} value={form.message} onChange={handleChange} />
      </div>
      <button type="submit" className="btn btn--fill">
        Send Message
      </button>
    </form>
  )
}
