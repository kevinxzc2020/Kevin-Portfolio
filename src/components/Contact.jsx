import { useRef, useState } from 'react'
import Daylight from './Daylight'
import ResumeLink from './ResumeLink'
import styles from './Contact.module.css'

const WECHAT_ID = 'KevinwenHsu'

// Replace with your Formspree endpoint after signing up at formspree.io
const FORMSPREE = 'https://formspree.io/f/mzdyvgpb'

const links = [
  { label: 'Email', value: 'zhichenxuucf@gmail.com', href: 'mailto:zhichenxuucf@gmail.com' },
  { label: 'Phone', value: '321-332-5472', href: 'tel:3213325472' },
  { label: 'LinkedIn', value: 'zhichenxu041697', href: 'https://linkedin.com/in/zhichenxu041697' },
  { label: 'GitHub', value: 'kevinxzc2020', href: 'https://github.com/kevinxzc2020' },
]

export default function Contact() {
  const [copy, setCopy] = useState('Copy')
  const wechat = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  async function copyWeChat() {
    let done = true
    try {
      await navigator.clipboard.writeText(WECHAT_ID)
    } catch {
      // Browsers inside other apps may refuse: select the ID and copy it the older way
      window.getSelection().selectAllChildren(wechat.current)
      done = document.execCommand('copy')
    }
    setCopy(done ? 'Copied' : 'Selected')
    setTimeout(() => setCopy('Copy'), 2000)
  }

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className={styles.section} data-paint="sage">
      <Daylight />
      <div className={styles.info}>
        <h2 className="section">Let’s talk</h2>
        <p className="lead">
          I’m open to full-time roles and freelance work. Write about a role, a project, or just to say hi.
        </p>
        <ul className={styles.links}>
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} {...(l.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
                <span>{l.label}</span>
                <span>{l.value}</span>
              </a>
            </li>
          ))}
          <li>
            <ResumeLink>
              <span>Resume</span>
              <span>Download the PDF</span>
            </ResumeLink>
          </li>
          <li>
            <button type="button" onClick={copyWeChat}>
              <span>WeChat</span>
              <span ref={wechat}>{WECHAT_ID}</span>
              <span className={styles.copy} aria-live="polite">{copy}</span>
            </button>
          </li>
        </ul>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Name</label>
          <input type="text" id="contact-name" name="name" autoComplete="name" required value={form.name} onChange={handleChange} />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email">Email</label>
          <input type="email" id="contact-email" name="email" autoComplete="email" required value={form.email} onChange={handleChange} />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" required rows={3} value={form.message} onChange={handleChange} />
        </div>
        <div className={styles.send}>
          <button type="submit" className="btn" disabled={status === 'sending' || status === 'sent'}>
            {status === 'sending' ? 'Sending…'
              : status === 'sent' ? 'Message sent'
              : status === 'error' ? 'Try again'
              : 'Send message'}
          </button>
          <p className={styles.result} role="status">
            {status === 'sent' && 'Thank you for writing.'}
            {status === 'error' && 'Your message didn’t go through. Try again, or write to zhichenxuucf@gmail.com.'}
          </p>
        </div>
      </form>
    </section>
  )
}
