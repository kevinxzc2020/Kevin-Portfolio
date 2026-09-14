import styles from './About.module.css'

const stats = [
  { num: 'Web + Mobile', label: 'Development Focus', emoji: '📱' },
  { num: 'Orlando', label: 'Based in Florida', emoji: '📍' },
  { num: 'UCF', label: "CS Graduate '22", emoji: '🎓' },
]

const hobbies = [
  {
    emoji: '🏸',
    color: '#dcfce7',
    darkColor: '#14532d33',
    label: 'Badminton',
    sub: 'SenYu founder',
  },
  {
    emoji: '💪',
    color: '#fed7aa',
    darkColor: '#7c2d1244',
    label: 'Fitness',
    sub: 'Strength training',
  },
  {
    emoji: '📷',
    color: '#dbeafe',
    darkColor: '#1e3a8a44',
    label: 'Photography',
    sub: 'Landscapes & portraits',
  },
  {
    emoji: '🇪🇸',
    color: '#fef3c7',
    darkColor: '#78350f44',
    label: 'Spanish',
    sub: 'Currently learning',
  },
  {
    emoji: '✈️',
    color: '#ede9fe',
    darkColor: '#3b076444',
    label: 'Travel',
    sub: 'Japan · Hawaii',
  },
  {
    emoji: '💡',
    color: '#fce7f3',
    darkColor: '#83174344',
    label: 'Side Projects',
    sub: 'Quick builds with AI',
  },
]

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.grid}>

        {/* Avatar */}
        <div className={`${styles.avatarWrap} reveal`}>
          <div className={styles.avatar}>
            <img
              src="/kevin.png"
              alt="Kevin Xu"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                borderRadius: 'inherit',
                position: 'relative',
                zIndex: 1,
              }}
            />
            <div className={styles.avatarDeco1} />
            <div className={styles.avatarDeco2} />
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Open to opportunities
          </div>
        </div>

        {/* Text */}
        <div className={`${styles.text} reveal`} style={{ transitionDelay: '0.15s' }}>
          <div className="section-label">About me</div>
          <h2 className={styles.heading}>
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

          <div className={styles.stats}>
            {stats.map(s => (
              <div key={s.label} className={styles.statCard}>
                <div
                  className={styles.statNum}
                  style={s.num.length > 3 ? { fontSize: '1.3rem' } : undefined}
                >
                  {s.num}
                </div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Hobbies */}
          <div className={styles.hobbiesLabel}>Outside of work</div>
          <div className={styles.hobbies}>
            {hobbies.map(h => (
              <div
                key={h.label}
                className={styles.hobbyCard}
              >
                <span
                  className={styles.hobbyEmoji}
                  style={{ '--hobbyColor': h.color }}
                >
                  {h.emoji}
                </span>
                <span className={styles.hobbyLabel}>{h.label}</span>
                <span className={styles.hobbySub}>{h.sub}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
