import styles from './Ledger.module.css'

const jobs = [
  {
    role: 'Junior Software Engineer — Full-Stack / E-commerce',
    company: 'National Supplys Co.',
    period: 'Aug 2026 — Present',
    current: true,
    bullets: [],
    more: 'See the e-commerce platform and EvoCoat app',
  },
  {
    role: 'Operations Support & Data Specialist',
    company: '3H Pharmaceuticals LLC',
    location: 'Orlando, FL',
    period: 'Jul 2025 — Aug 2026',
    type: 'Full-time',
    current: false,
    bullets: [
      'Managed and maintained the ERP system to ensure data integrity and operational accuracy across departments.',
      'Supported leadership with technical documentation, system updates, and internal reporting.',
      'Coordinated inventory records and provided on-call technical support for daily pharmaceutical operations.',
      'Designed and built the company\'s business website on Shopify from scratch — facility overview, services, customization offerings, and contact page. Handled layout, design, and Liquid template development end-to-end. Live at 3h.life.',
    ],
  },
  {
    role: 'Certified Tutor',
    company: 'Freedom High School (OCPS)',
    location: 'Orlando, FL',
    period: '2023 — 2024',
    type: 'Part-time',
    current: false,
    bullets: [
      'Provided targeted instructional support and facilitated learning sessions for students at Freedom High School.',
      'Collaborated with educators to deliver curriculum-aligned academic assistance.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className={`${styles.section} ${styles.tinted}`}>
      <div className="reveal">
        <h2 className="section-title">Experience</h2>
        <p className="section-desc">
          Work since graduating from UCF Computer Science in 2022.
        </p>
      </div>

      <div className={styles.list}>
        {jobs.map(job => (
          <article key={job.role} className={`${styles.row} reveal`}>
            <div className={styles.aside}>
              {job.period}
              {job.current
                ? <span className={styles.current}>Current</span>
                : <span className={styles.kind}>{job.type}</span>}
            </div>
            <div>
              <h3 className={styles.title}>{job.role}</h3>
              <p className={styles.sub}>
                {job.company}{job.location && <> · {job.location}</>}
              </p>
              {job.bullets.length > 0 && (
                <ul className={styles.bullets}>
                  {job.bullets.map(b => <li key={b}>{b}</li>)}
                </ul>
              )}
              {job.more && <a href="#work" className={styles.more}>{job.more}</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
