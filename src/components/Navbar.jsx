import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import ResumeLink from './ResumeLink'
import styles from './Navbar.module.css'

const links = ['Projects', 'About', 'Experience', 'Services', 'Contact']
const idOf = label => label.toLowerCase()

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  // Over the wall the bar is open on the right. Once the wall scrolls away it is a strip of the page.
  const [ground, setGround] = useState('')
  const toggle = useRef(null)

  const [dark, setDark] = useState(() => {
    // Only respect a saved preference; the default is always light
    try { return localStorage.getItem('theme') === 'dark' } catch { return false }
  })

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* private mode */ }
  }, [dark])

  function switchLights() {
    const flip = () => setDark(d => !d)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still || !document.startViewTransition) flip()
    else document.startViewTransition(() => flushSync(flip))
  }

  // Match the browser's own chrome to the bar
  useEffect(() => {
    const color = getComputedStyle(document.documentElement).getPropertyValue('--page').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
  }, [dark])

  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const wall = document.getElementById('wall')?.getBoundingClientRect()
      setGround(wall && wall.top > -24 ? 'wall' : window.scrollY > 4 ? 'page' : '')
      const line = window.innerHeight * 0.4
      const passed = links.map(idOf).filter(id => {
        const el = document.getElementById(id)
        return el && el.getBoundingClientRect().top <= line
      })
      setActive(passed.at(-1) ?? '')
    }
    const onScroll = () => { frame ||= requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // While the menu is open the page behind it is out of reach
  useEffect(() => {
    const page = document.querySelectorAll('main, footer')
    page.forEach(el => { el.inert = open })
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = e => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const wide = window.matchMedia('(min-width: 961px)')
    const onWide = () => setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header>
      <div className={styles.bar} data-ground={open ? undefined : ground}>
        <a href="#hero" className={styles.name} onClick={close}>
          Kevin Xu
        </a>

        <nav className={styles.links} aria-label="Main">
          {links.map(l => (
            <a key={l} href={`#${idOf(l)}`} className={styles.link} aria-current={active === idOf(l) ? 'true' : undefined}>
              {l}
            </a>
          ))}
        </nav>

        <ResumeLink className={styles.link}>Resume</ResumeLink>

        <button
          type="button"
          className={styles.theme}
          onClick={switchLights}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.75" />
            <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
          </svg>
        </button>

        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="menu"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div id="menu" className={`${styles.menu} ${open ? styles.menuOpen : ''}`}>
        <nav aria-label="Menu">
          {links.map(l => (
            <a key={l} href={`#${idOf(l)}`} className={styles.menuLink} onClick={close}>{l}</a>
          ))}
          <ResumeLink className={styles.menuLink} onClick={close}>Resume</ResumeLink>
        </nav>
      </div>
    </header>
  )
}
