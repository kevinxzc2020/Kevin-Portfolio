import { useEffect, useRef } from 'react'
import { daylight } from '../utils/daylight'
import { hour } from '../utils/sky'
import { useWide } from '../utils/useWide'
import styles from './Daylight.module.css'

// There is one sun. Its canvas goes to whichever wall is about to be seen, because starting a second one
// would cost a hitch in the middle of a scroll.
let sun
function sunrise() {
  const root = document.documentElement
  const dark = () => root.dataset.theme === 'dark'
  const canvas = document.createElement('canvas')
  let light
  const lit = new Promise(done => { light = daylight(canvas, { hour, dark: dark(), onlit: done }) })
  if (!canvas.getContext('webgl')) return {}
  new MutationObserver(() => light.set({ dark: dark() })).observe(root, { attributeFilter: ['data-theme'] })
  return { canvas, lit }
}

// The first canvas of its kind can hold a page up for half a second while the graphics card wakes.
// Nobody notices when nothing moves, so it waits for a pause in the scrolling.
function pause() {
  return new Promise(done => {
    const end = () => {
      clearTimeout(quiet)
      clearTimeout(late)
      window.removeEventListener('scroll', again)
      done()
    }
    const again = () => {
      clearTimeout(quiet)
      quiet = setTimeout(end, 250)
    }
    let quiet = setTimeout(end, 250)
    const late = setTimeout(end, 4000)
    window.addEventListener('scroll', again, { passive: true })
  })
}

/* Sunlight through palm fronds, the way it falls in Orlando at this time of day */
export default function Daylight({ wait = false }) {
  const wide = useWide()
  const wall = useRef(null)

  useEffect(() => {
    if (wide && wait) return
    const el = wall.current
    let gone = false
    let close = false
    const show = how => { if (!gone) el.dataset.lit = how }
    // A phone gets a still picture: its battery is worth more than the breeze
    if (!wide) show('still')
    const near = new IntersectionObserver(async entries => {
      close = entries.at(-1).isIntersecting
      if (!close) return
      if (!sun) await pause()
      if (gone || !close) return
      sun ??= sunrise()
      if (!sun.canvas) return show('still')
      if (sun.canvas.parentNode !== el) el.append(sun.canvas)
      sun.lit.then(() => show(''))
    }, { rootMargin: '50% 0px' })
    if (wide) near.observe(el)
    return () => {
      gone = true
      near.disconnect()
      delete el.dataset.lit
    }
  }, [wide, wait])

  return <span ref={wall} className={styles.light} aria-hidden="true" />
}
