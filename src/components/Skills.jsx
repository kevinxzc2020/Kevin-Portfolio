import Text from './Text'
import styles from './Record.module.css'

// Edit your skill groups here
const groups = [
  ['Mobile and frontend', 'React, Next.js, React Native, Expo, Flutter, Tailwind CSS, Three.js, HTML5, and CSS3'],
  ['Backend and database', 'Node.js, REST APIs, MongoDB Atlas, PostgreSQL, Drizzle, Supabase, Firebase, Medusa, Shopify, Stripe, Socket.IO, and Claude AI'],
  ['Languages', 'JavaScript (ES6+), TypeScript, Python, Dart, Java, C++, and Liquid'],
  ['Design and tools', 'Figma, prototyping, UI/UX, Google Maps API, Android Studio, Codemagic, TestFlight, and App Store Connect'],
]

export default function Skills() {
  return (
    <section id="skills" className={`grid ${styles.part}`} aria-labelledby="skills-title">
      <h2 id="skills-title" className={`section ${styles.heading}`}>Skills and tools</h2>
      <dl className={`${styles.rows} ${styles.tight}`}>
        {groups.map(([name, list]) => (
          <div key={name} className={styles.row}>
            <dt className={styles.when}>{name}</dt>
            <dd className={styles.what}><Text>{list}</Text></dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
