import { useState } from 'react'
import Daylight from './Daylight'
import { Phone, Screen } from './Device'
import Portrait from './Portrait'
import { scenes } from '../data/scenes'
import styles from './Wall.module.css'

const order = (i, now) => (i < now ? 'gone' : i === now ? 'now' : 'next')

/* One wall, one screen, one phone. They stay in the window while the text on the left goes by, and show
   whatever it is talking about. */
export default function Wall({ at, reach, up, wall, onLit }) {
  const [met, setMet] = useState(false) // his picture has arrived
  const { paint, pose = 'pair', href } = scenes[at]
  const trio = scenes.findIndex(s => s.pose === 'trio')

  // A picture is fetched when its scene comes within reach, and described while that scene is on.
  // A device that steps aside keeps its last page.
  const page = (picture, i, now) => ({ ...picture, scene: i, state: order(i, now), src: i <= reach ? picture.src : undefined, alt: i === at ? picture.alt : '' })
  const stack = kind => {
    const now = scenes.findLastIndex((s, i) => i <= at && s[kind])
    return {
      href: now === at ? scenes[at][kind].href ?? href : undefined,
      pages: scenes.flatMap((s, i) => (s[kind] ? [page(s[kind], i, now)] : [])),
    }
  }
  const side = picture => [page(picture, trio, trio)]

  return (
    <div id="wall" ref={wall} className={styles.wall} data-pose={up ? pose : 'empty'} data-paint={paint}>
      {scenes.map((s, i) => <span key={s.id} className={styles.paint} data-paint={s.paint} data-state={order(i, at)} />)}
      <Daylight onLit={onLit} />
      <div className={styles.set}>
        <Screen className={`${styles.object} ${styles.screen}`} {...stack('desk')} />
        <Phone className={`${styles.object} ${styles.side} ${styles.left}`} pages={side(scenes[trio].left)} />
        <Phone className={`${styles.object} ${styles.side} ${styles.right}`} pages={side(scenes[trio].right)} />
        <Phone className={`${styles.object} ${styles.phone}`} {...stack('phone')} />
        <span className={styles.person} data-ready={met ? '' : undefined}>
          <span>
            <Portrait
              src={reach >= scenes.length - 1 ? '/kevin-cutout.webp' : undefined}
              alt={pose === 'person' ? 'Kevin Xu in a navy suit and tie, in front of a sunlit wall' : ''}
              lit={met}
              className={styles.figure}
              onLoad={() => setMet(true)}
            />
          </span>
        </span>
      </div>
    </div>
  )
}
