import styles from './Device.module.css'

/* The two kinds of object on this page, a flat website screen (8:5) and a phone. Both take the full width of
   whatever holds them and size every detail (bezel, radius, edge, shadow) from that width.
   What they show is a stack of pages, so the next one can slide over the last. `scene` and `to` tell Show which
   page to scroll, and how far. */

function Page({ src, w, alt = '', tone = '#fff', bar, to, state = 'now', scene, lazy }) {
  const sizes = w && { srcSet: `${src?.replace('.webp', '-1080.webp')} 1080w, ${src} ${w}w`, sizes: '(max-width: 620px) 80vw, 60vw' }
  return (
    <span className={styles.page} data-state={state} data-bar={bar ? '' : undefined} style={{ background: tone, '--bar': bar }}>
      {src && <img {...sizes} src={src} alt={alt} loading={lazy ? 'lazy' : undefined} decoding={scene ? 'async' : 'sync'} draggable="false" data-scene={scene} data-to={to} />}
    </span>
  )
}

/* A picture of a site opens the site. The text beside it has the same link, so it stays out of the tab order. */
function Mount({ href, className, children }) {
  const outside = href && !href.startsWith('#') && { target: '_blank', rel: 'noreferrer' }
  return <a href={href} tabIndex={-1} className={`${styles.mount} ${className}`} {...outside}>{children}</a>
}

export function Screen({ pages, href, className = '' }) {
  return (
    <Mount href={href} className={className}>
      <span className={styles.panel}>
        <span className={styles.cast} />
        <span className={styles.glass}>{pages.map(p => <Page key={p.scene} w={1600} {...p} />)}</span>
      </span>
    </Mount>
  )
}

export function Phone({ pages, href, className = '' }) {
  return (
    <Mount href={href} className={className}>
      <span className={styles.phone}>
        <span className={styles.cast} />
        <span className={styles.body}>
          <span className={styles.screen}>{pages.map(p => <Page key={p.scene} {...p} />)}</span>
          <span className={styles.island} />
        </span>
      </span>
    </Mount>
  )
}
