import styles from './Ledger.module.css'

const schools = [
  {
    name: 'University of Central Florida (UCF)',
    location: 'Orlando, FL',
    period: '2019 — 2022',
    detail: 'B.S. Computer Science',
    note: null,
  },
  {
    name: 'Valencia Community College',
    location: 'Orlando, FL',
    period: '2015 — 2018',
    detail: 'A.A. Electrical & Computer Engineering',
    note: 'Transfer pathway to UCF',
  },
]

export default function Education() {
  return (
    <section id="education" className={`${styles.section} ${styles.tinted}`}>
      <div className="reveal">
        <h2 className="section-title">Education</h2>
        <p className="section-desc">
          Computer Science at UCF, after transferring from Valencia College in Orlando.
        </p>
      </div>

      <div className={styles.list}>
        {schools.map(s => (
          <article key={s.name} className={`${styles.row} reveal`}>
            <div className={styles.aside}>
              {s.period}
              {s.note && <span className={styles.kind}>{s.note}</span>}
            </div>
            <div>
              <h3 className={styles.title}>{s.detail}</h3>
              <p className={styles.sub}>{s.name} · {s.location}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
