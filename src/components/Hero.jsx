import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.copy}>
        <h1 className={styles.title}>
          <span className={styles.name}>Kevin Xu</span>{' '}
          <span className={styles.role}>Full-Stack&nbsp;Dev</span>
        </h1>

        <p className={styles.sub}>
          I&apos;m an engineer at National Supplys Co. in Orlando, working on its online store
          and mobile app. On my own time I build{' '}
          <a href="https://senyubadminton.com" target="_blank" rel="noreferrer" className={styles.inlineLink}>
            SenYu
          </a>
          , a marketplace for high-end badminton gear.
        </p>
        <p className={styles.open}>I&apos;m open to new roles.</p>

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
        <img src="/senyu-home.jpg" alt="SenYu home page" width="1280" height="752" className={styles.shotMid} />
        <img src="/evocoat-phone.webp" alt="EvoCoat mobile app" width="562" height="1182" className={styles.phone} />
      </a>
    </section>
  )
}
