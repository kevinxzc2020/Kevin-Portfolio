import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.status}>Open to work</p>

        <h1 className={styles.title}>
          <span className={styles.name}>Kevin Xu</span>{' '}
          <span className={styles.role}>Full-Stack&nbsp;Dev</span>
        </h1>

        <p className={styles.sub}>
          Full-stack engineer at National Supplys Co., based in Orlando.
          I also build and maintain{' '}
          <a href="https://senyubadminton.com" target="_blank" rel="noreferrer" className={styles.inlineLink}>
            SenYu
          </a>
          {' '}— a C2C marketplace for high-end badminton gear.
        </p>

        <div className={styles.cta}>
          <a href="#projects" className="btn btn-primary">
            See what I&apos;ve built
          </a>
          <a
            href="/Kevin_Xu_Resume.pdf"
            download="Kevin_Xu_Resume.pdf"
            className="btn btn-ghost"
            onClick={() => {
              // Fire-and-forget tracking ping (don't block the download)
              fetch('/api/track-resume', { method: 'POST', keepalive: true }).catch(() => {})
            }}
          >
            Resume ↓
          </a>
          <a href="#contact" className="btn btn-ghost">Let&apos;s talk</a>
          <a
            href="https://github.com/kevinxzc2020"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            GitHub ↗
          </a>
        </div>
      </div>

      <a href="#projects" className={styles.shots} aria-label="See my projects">
        <img src="/pico-preview.jpg" alt="PicoPico club website" width="1265" height="800" className={styles.shotBack} />
        <img src="/senyu-preview.jpg" alt="SenYu racket passport screen" width="1147" height="716" className={styles.shotMid} />
        <img src="/clocodile-preview.jpg" alt="Clocodile booking website" width="1265" height="790" className={styles.shotFront} />
      </a>
    </section>
  )
}
