import Picture from './Picture'
import Text from './Text'
import { projects } from '../data/projects'
import styles from './Projects.module.css'
import show from './Show.module.css'

/* What it is, what I did, and what it is made of */
function Project({ work, picture }) {
  return (
    <article id={work.id} data-step className={`${show.step} ${styles.project}`}>
      {picture && <Picture id={work.id} />}
      <div className={styles.words}>
        <div>
          <h3 className={styles.name}>{work.name}</h3>
          <p className={styles.note}><Text>{work.note}</Text></p>
        </div>
        <div className={styles.story}>
          <p className={`lead ${styles.lead}`}><Text>{work.lead}</Text></p>
          <ul className={styles.points}>
            {work.points.map(p => <li key={p}><Text>{p}</Text></li>)}
          </ul>
          <p className={styles.built}>Built with {work.built}.</p>
        </div>
        {work.href && (
          <a href={work.href} target="_blank" rel="noreferrer" className={`link ${styles.visit}`}>
            Visit {work.place}
          </a>
        )}
      </div>
    </article>
  )
}

export default function Projects({ pictures }) {
  return (
    <section id="projects" aria-labelledby="built">
      <h2 id="built" className={`section ${styles.heading}`}>What I’ve built</h2>
      {projects.map(p => <Project key={p.id} work={p} picture={pictures} />)}
    </section>
  )
}
