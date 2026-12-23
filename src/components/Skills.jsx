import styles from './Ledger.module.css'

// ✏️ Edit your skill groups here
const groups = [
  {
    title: 'Mobile & Frontend',
    pills: ['React Native', 'Flutter', 'ReactJS', 'Expo', 'JavaScript (ES6+)', 'HTML5 / CSS3'],
  },
  {
    title: 'Backend & Database',
    pills: ['Node.js', 'MongoDB Atlas', 'Firebase', 'Python', 'REST APIs'],
  },
  {
    title: 'Design & Tools',
    pills: ['Figma', 'Android Studio', 'Google Maps API', 'Prototyping', 'UI/UX'],
  },
  {
    title: 'Languages',
    pills: ['JavaScript', 'Dart', 'Java', 'Python', 'C++', 'HTML5', 'CSS3'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className={`${styles.section} ${styles.plain}`}>
      <div className="reveal">
        <h2 className="section-title">Skills &amp; Tools</h2>
        <p className="section-desc">
          Technologies I reach for when building products — from cross-platform mobile apps to pixel-perfect UIs.
        </p>
      </div>

      <div className={styles.list}>
        {groups.map(g => (
          <div key={g.title} className={`${styles.row} reveal`}>
            <h3 className={styles.title}>{g.title}</h3>
            <ul className="tags">
              {g.pills.map(p => <li key={p}>{p}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
