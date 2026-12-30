import Text from './Text'
import styles from './Record.module.css'

const jobs = [
  {
    when: 'August 2026 to present',
    role: 'Junior Software Engineer',
    place: 'Full-stack and e-commerce at National Supplys Co.',
    points: ['Building the company’s e-commerce software and mobile applications.'],
    more: true,
  },
  {
    when: 'July 2025 to August 2026',
    kind: 'full-time',
    role: 'Operations Support & Data Specialist',
    place: '3H Pharmaceuticals LLC, Orlando, FL',
    points: [
      'Designed and built the company’s business website on Shopify from scratch: facility overview, services, customization offerings, and contact page. Handled layout, design, and Liquid templates end to end. Live at 3h.life.',
      'Managed and maintained the ERP system to ensure data integrity and operational accuracy across departments.',
      'Supported leadership with technical documentation, system updates, and internal reporting.',
      'Coordinated inventory records and provided on-call technical support for daily pharmaceutical operations.',
    ],
  },
  {
    when: '2023 to 2024',
    kind: 'part-time',
    role: 'Certified Tutor',
    place: 'Freedom High School (OCPS), Orlando, FL',
    points: [
      'Provided targeted instructional support and facilitated learning sessions for students.',
      'Collaborated with educators to deliver curriculum-aligned academic assistance.',
    ],
  },
]

const teams = [
  {
    name: 'Rostro',
    text: 'A medical app with facial recognition login, and a Senior Design semi-finalist. I built its Flutter frontend from Figma designs, connected the team’s APIs, and tested it across Android versions.',
    href: 'https://github.com/Face-Recognition-App-SD/frontend-Mobile',
  },
  {
    name: 'HandyMan',
    text: 'A handyman service platform. I built the React frontend: login, email verification, inline validation, and responsive layouts.',
    href: 'https://github.com/NaimShaqqou/HandyMan-COP4331',
  },
  {
    name: 'Contact Management App',
    text: 'Responsive pages and form validation in HTML5, CSS, and JavaScript, connected to the team’s backend.',
  },
]

function Entry({ when, kind, title, place, children }) {
  return (
    <article className={styles.row}>
      <p className={styles.when}>{when}{kind && <span className={styles.kind}>{kind}</span>}</p>
      <div className={styles.what}>
        <h3 className="title">{title}</h3>
        <p className={styles.place}><Text>{place}</Text></p>
        {children}
      </div>
    </article>
  )
}

export default function Background() {
  return (
    <>
      <section id="experience" className={`grid ${styles.part} ${styles.first}`} aria-labelledby="experience-title">
        <h2 id="experience-title" className={`section ${styles.heading}`}>Experience</h2>
        <div className={styles.rows}>
          {jobs.map(j => (
            <Entry key={j.role} when={j.when} kind={j.kind} title={j.role} place={j.place}>
              <ul className={styles.points}>{j.points.map(p => <li key={p}><Text>{p}</Text></li>)}</ul>
              {j.more && <p className={styles.more}>See <a href="#store" className="link">the online store</a> and <a href="#evocoat" className="link">the EvoCoat app</a></p>}
            </Entry>
          ))}
        </div>
      </section>

      <section id="education" className={`grid ${styles.part}`} aria-labelledby="education-title">
        <h2 id="education-title" className={`section ${styles.heading}`}>Education</h2>
        <div className={styles.rows}>
          <Entry when="2019 to 2022" title="B.S. Computer Science" place="University of Central Florida (UCF), Orlando, FL">
            <p className={styles.points}>In 2022 I worked on three team projects there. Two of them are on GitHub.</p>
            <ul className={styles.teams}>
              {teams.map(t => (
                <li key={t.name}>
                  {t.href
                    ? <a href={t.href} target="_blank" rel="noreferrer" className="link">{t.name}</a>
                    : <span className={styles.name}>{t.name}</span>}
                  <p><Text>{t.text}</Text></p>
                </li>
              ))}
            </ul>
          </Entry>
          <Entry
            when="2015 to 2018"
            title="A.A. Electrical & Computer Engineering"
            place="Valencia Community College, Orlando, FL, then transferred to UCF"
          />
        </div>
      </section>
    </>
  )
}
