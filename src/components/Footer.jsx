import { useEffect, useState } from 'react'
import styles from './Footer.module.css'

function getOrlandoTime() {
  return new Date().toLocaleTimeString('en-US', {
    timeZone: 'America/New_York',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

export default function Footer() {
  const [time, setTime] = useState(getOrlandoTime)

  useEffect(() => {
    const id = setInterval(() => setTime(getOrlandoTime()), 10000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} Zhichen (Kevin) Xu. All rights reserved.</p>
      <p className={styles.live}>The light on this wall keeps Orlando time. It’s {time} there.</p>
      <p className={styles.still}>It’s {time} in Orlando, FL.</p>
    </footer>
  )
}
