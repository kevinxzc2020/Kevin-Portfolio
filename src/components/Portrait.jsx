import styles from './Portrait.module.css'

/* Kevin, cut out of his photograph, in the light of the wall he stands at */
export default function Portrait({ className, lit = true, ...picture }) {
  return (
    <span className={`${styles.figure} ${className}`} data-lit={lit ? '' : undefined}>
      <img width="863" height="842" {...picture} />
    </span>
  )
}
