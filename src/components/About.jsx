import styles from './About.module.css'

const facts = [
  { label: 'Development focus', value: 'Web + Mobile' },
  { label: 'Based in', value: 'Orlando, Florida' },
  { label: 'Computer Science', value: "UCF, class of '22" },
]

const hobbies = [
  { label: 'Badminton', sub: 'SenYu founder' },
  { label: 'Fitness', sub: 'Strength training' },
  { label: 'Photography', sub: 'Landscapes & portraits' },
  { label: 'Spanish', sub: 'Currently learning' },
  { label: 'Travel', sub: 'Japan · Hawaii' },
  { label: 'Side projects', sub: 'Quick builds with AI' },
]

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.grid}>
        <img
          src="/kevin-portrait.jpg"
          alt="Kevin Xu"
          width="859"
          height="1074"
          className={`${styles.portrait} reveal`}
        />

        <div className="reveal">
          <h2 className="section-title">
            Full-Stack Dev.<br />Problem Solver.
          </h2>
          <p className={styles.bio}>
            I&apos;m <strong>Zhichen (Kevin) Xu</strong> — a full-stack developer
            based in Orlando, FL. I studied Computer Science at UCF and now work
            as a Junior Software Engineer at National Supplys Co., building
            e-commerce software and mobile applications.
          </p>
          <p className={styles.bio}>
            Outside my company work, I continue developing SenYu and operate
            Clocodile as a business. My work spans interfaces, APIs, databases,
            payments, and the day-to-day needs of running a product.
          </p>

          <dl className={styles.facts}>
            {facts.map(f => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className={styles.hobbiesTitle}>Outside of work</h3>
          <ul className={styles.hobbies}>
            {hobbies.map(h => (
              <li key={h.label}>
                <span className={styles.hobby}>{h.label}</span>
                <span className={styles.hobbySub}>{h.sub}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
