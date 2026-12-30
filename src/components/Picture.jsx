import { Phone, Screen } from './Device'
import { scenes } from '../data/scenes'
import styles from './Picture.module.css'

/* On small screens every product brings its own piece of wall, above its text */
export default function Picture({ id, className = '', children }) {
  const n = scenes.findIndex(s => s.id === id)
  const { paint, pose = 'pair', href, desk, phone, left, right } = scenes[n]
  const page = p => ({ href: p.href ?? href, pages: [{ ...p, scene: n, lazy: n > 0 }] })
  return (
    <div className={`${styles.wall} ${className}`} data-paint={paint} data-pose={pose} data-picture>
      {desk && <Screen className={styles.screen} {...page(desk)} />}
      {left && <Phone className={styles.side} {...page(left)} />}
      {phone && <Phone className={styles.phone} {...page(phone)} />}
      {right && <Phone className={styles.side} {...page(right)} />}
      {children}
    </div>
  )
}
