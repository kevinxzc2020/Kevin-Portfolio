import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import About from './About'
import Hero from './Hero'
import Projects from './Projects'
import Wall from './Wall'
import { scenes } from '../data/scenes'
import { useWide, WIDE } from '../utils/useWide'
import styles from './Show.module.css'

const clamp = n => Math.min(1, Math.max(0, n))

/* The first half of the page: text on the left, and on the right one wall that stays and changes with it.
   Below 861px there is no room for both, so every text gets its own picture instead. */
export default function Show() {
  const wide = useWide()
  const [at, setAt] = useState(0)
  const [reach, setReach] = useState(1) // pictures are fetched up to this scene
  const [up, setUp] = useState(false) // the screen and the phone are on their way
  const [set, setSet] = useState(false) // and all but there
  const words = useRef(null)
  const wall = useRef(null)

  // Turning a tablet changes the layout and with it the height of everything: stay with what is being read
  const here = useRef(null)
  useEffect(() => {
    const parts = document.querySelectorAll('[data-step], main > section')
    const note = () => {
      if (window.matchMedia(WIDE).matches !== wide) return
      here.current = [...parts].findLast(p => p.getBoundingClientRect().top < window.innerHeight / 2)
    }
    note()
    window.addEventListener('scroll', note, { passive: true })
    return () => window.removeEventListener('scroll', note)
  }, [wide])
  useLayoutEffect(() => {
    if (here.current && window.scrollY > 0) here.current.scrollIntoView({ behavior: 'instant' })
  }, [wide])

  // Which text is being read decides the scene. Once it has been in the middle of the window and moves on,
  // the pages on the screen and the phone scroll on with it. In a stacked layout they scroll as their picture rises.
  useEffect(() => {
    const steps = [...words.current.querySelectorAll(wide ? '[data-step]' : '[data-picture]')]
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const gone = steps.map(() => 0)
    const shown = steps.map(() => 0)
    const turn = (i, p) => (wide ? wall : words).current?.querySelectorAll(`[data-scene="${i}"][data-to]`)
      .forEach(img => { img.style.transform = `translateY(${-p * img.dataset.to}%)` })
    let frame = 0
    const read = () => {
      frame = 0
      const view = window.innerHeight
      let now = 0
      let moving = false
      steps.forEach((step, i) => {
        const { top, height } = step.getBoundingClientRect()
        if (top < view * 0.56) now = i
        const goal = still.matches ? 0 : wide
          ? clamp((-top - view * 0.04) / ((height - view * 0.56) * 0.85))
          : clamp((view * 0.7 - top - height / 2) / (view * 0.5))
        gone[i] += (goal - gone[i]) * 0.16
        if (Math.abs(goal - gone[i]) < 0.0008) gone[i] = goal
        else moving = true
        if (gone[i] !== shown[i]) turn(i, (shown[i] = gone[i]))
      })
      if (wide) setAt(now)
      if (moving) frame = requestAnimationFrame(read)
    }
    const ask = () => { frame ||= requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', ask)
      window.removeEventListener('resize', ask)
    }
  }, [wide])

  // The next two scenes are always at hand; the rest follow quietly once the page has loaded
  useEffect(() => setReach(r => Math.max(r, at + 2)), [at])
  useEffect(() => {
    if (reach >= scenes.length) return
    const id = setTimeout(() => setReach(r => r + 1), reach < 3 ? 1800 : 500)
    return () => clearTimeout(id)
  }, [reach])

  // Pictures on either side are unpacked beforehand, so a change never waits for them
  useEffect(() => {
    if (!wide) return
    for (const i of [at + 1, at - 1]) {
      wall.current.querySelectorAll(`img[data-scene="${i}"]`).forEach(img => { img.decode().catch(() => {}) })
    }
  }, [wide, at, reach])

  // First the words and the wall, then the screen and the phone, once both have something to show, and then the sun
  useEffect(() => {
    if (!wide) return
    const late = setTimeout(() => setUp(true), 1200)
    const first = [...wall.current.querySelectorAll('img[data-scene="0"]')]
    const beat = new Promise(r => setTimeout(r, 200))
    let live = true
    Promise.all([beat, ...first.map(i => i.decode().catch(() => {}))]).then(() => live && setUp(true))
    return () => {
      live = false
      clearTimeout(late)
    }
  }, [wide])
  useEffect(() => {
    if (!up) return
    const id = setTimeout(() => setSet(true), 850)
    return () => clearTimeout(id)
  }, [up])

  return (
    <div className={styles.show}>
      <div className={styles.words} ref={words}>
        <Hero picture={!wide} />
        <Projects pictures={!wide} />
        <About picture={!wide} />
      </div>
      {wide && <Wall at={at} reach={reach} up={up} set={set} wall={wall} />}
    </div>
  )
}
