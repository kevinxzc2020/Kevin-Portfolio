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

/* Sunlight through palm fronds, the way it falls in Orlando at this time of day */
export default function Daylight({ onLit }) {
  const wide = useWide()
  const wall = useRef(null)

  useEffect(() => {
    const el = wall.current
    let gone = false
    const show = how => {
      if (gone) return
      el.dataset.lit = how
      onLit?.()
    }
    // A phone gets a still picture: its battery is worth more than the breeze
    if (!wide) show('still')
    // The sun also leaves the page time to be painted first
    const near = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) return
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
  }, [wide, onLit])

  return <span ref={wall} className={styles.light} aria-hidden="true" />
}
