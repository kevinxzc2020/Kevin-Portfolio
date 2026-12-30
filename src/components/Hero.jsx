import Picture from './Picture'
import ResumeLink from './ResumeLink'
import Text from './Text'
import styles from './Hero.module.css'
import show from './Show.module.css'

export default function Hero({ picture }) {
  return (
    <section id="hero" data-step className={`${show.step} ${styles.hero}`}>
      <div className={styles.words}>
        <h1 className={styles.name}>
          <span>Kevin Xu</span>{' '}
          <span>Full-Stack&nbsp;Dev</span>
        </h1>
        <p className={styles.open}>I’m open to new roles.</p>
        <p className={`lead ${styles.intro}`}>
          <Text>I’m an engineer at National Supplys Co. in Orlando, working on its online store and mobile app. On my own time I build </Text>
          <a href="#senyu">SenYu</a>
          <Text>, a marketplace for high-end badminton gear.</Text>
        </p>
        <div className={styles.actions}>
          <a href="#projects" className="btn">See what I’ve built</a>
          <div className={styles.more}>
            <ResumeLink className="link">Resume</ResumeLink>
            <a href="#contact" className="link">Let’s talk</a>
            <a href="https://github.com/kevinxzc2020" target="_blank" rel="noreferrer" className="link">GitHub</a>
          </div>
        </div>
      </div>
      {picture && <Picture id="hero" className={styles.picture} />}
    </section>
  )
}
