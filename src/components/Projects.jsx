import styles from './Projects.module.css'

const professional = {
  num: '★',
  tags: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript'],
  title: '3H Pharmaceuticals Corporate Website',
  role: 'Developer · 3H Pharmaceuticals · May 2026 – Present',
  award: 'Live in Production',
  desc: 'Built and shipped 3H Pharmaceuticals’ corporate website on Shopify — owned by the company; I served as the developer. Migrated their legacy Wix site to a fully custom Shopify storefront in roughly one week. Self-designed every page layout and shipped fully custom Liquid templates, with no third-party themes or apps installed.',
  website: 'https://3h.life',
  github: null,
}

const independent = {
  num: '◆',
  tags: ['Next.js 14', 'TypeScript', 'Tailwind', 'Supabase', 'Web Push', 'Vercel'],
  title: 'Clocodile',
  role: 'Solo Developer & Owner-operator · 2026 – Present',
  award: 'Live in Production',
  desc: 'A full-stack booking platform for a US-based private car service — owned and operated by me, end-to-end. Built solo on Next.js 14 (App Router) + TypeScript + Supabase: bookings, driver applications, and customer reviews, with hand-built tri-lingual i18n (zh / zh-Hant / en), web-push notifications via Service Worker + VAPID for new-order alerts, and an HTTP Basic Auth–protected admin dashboard with full CRUD, status filters, and 30s polling refresh.',
  website: 'https://clocoexp.com',
  github: null,
}

const inProgress = {
  num: '⚙',
  tags: ['React', 'Node.js', 'Supabase', 'Claude API', 'OpenAI API', 'Gemini API', 'Stripe', 'CloudConvert'],
  title: 'BetterResume',
  role: 'Solo project · Pre-launch · 2026',
  award: 'Currently Building',
  desc: 'A resume optimization platform that puts Claude, GPT, and Gemini side-by-side to review and improve a resume against a target job description. Features tiered access (Guest / Free / VIP Pro), an application tracker with status analytics, and a "deep mode" that cycles the three models through multiple cross-checking rounds until they converge on a recommendation. Building solo — pre-launch, no public URL yet.',
  website: null,
  github: null,
}

const featured = {
  tags: ['React 19', 'Node.js / Express 5', 'MongoDB', 'Stripe', 'Socket.IO', 'Claude AI', 'Cloudinary'],
  title: 'SenYu',
  subtitle: 'Peer-to-Peer Badminton Racket Marketplace',
  role: 'Full-stack solo project · 2025–2026 · Production',
  desc: 'A US-focused C2C marketplace for secondhand badminton rackets — designed and shipped solo, from database schema to payment infrastructure to admin tooling. The core challenge was modeling three fundamentally different trade flows (self-arranged, Stripe-managed, and physically inspected by the platform) inside one codebase, with correct payout logic under every edge case.',
  highlights: [
    'Three trade modes each with their own order states and confirmation rules — orders auto-confirm after a timer with no background jobs, checked lazily when the API reads the order',
    'Four Stripe checkout paths: single item, cart, offer-based, and VIP subscription — VIP sellers receive a 50% platform fee rebate computed server-side at webhook time; platform fee is never set by the frontend',
    '6 Claude-powered features (Anthropic Claude API): racket recommendations, listing quality scores (0–100), natural language search, negotiation hints, listing description generation, and dispute analysis for admin review',
    'Real-time messaging via Socket.IO; dispute resolution triggers automatic Stripe refunds and re-lists the item; admin panel with 14 routes covering logistics, payouts, promo codes, user management, and live site settings',
  ],
  scale: '53 frontend pages · 22 API route files · 15 database models · bilingual EN / 中文',
  website: 'https://senyubadminton.com',
  github: null,
}

const academic = [
  {
    num: '01',
    tags: ['Flutter', 'Android Studio', 'Figma'],
    title: 'Rostro Application',
    role: 'Front End Developer · UCF Team Project · May–Dec 2022',
    award: 'Senior Design Semi-Finalist',
    desc: 'Medical mobile app with facial recognition login. I built the Flutter frontend — converting Figma designs into UI components and animations, integrating the backend APIs our team provided, and testing across Android versions on Android Studio Emulator.',
    github: 'https://github.com/Face-Recognition-App-SD/frontend-Mobile',
  },
  {
    num: '02',
    tags: ['ReactJS', 'CSS', 'Node.js'],
    title: 'HandyMan Application',
    role: 'Front End Developer · UCF Team Project · Mar–May 2022',
    award: null,
    desc: 'Handyman service platform. I built the React frontend — login/email verification UI with inline validation and responsive layouts for desktop and mobile. Backend was handled by other team members.',
    github: 'https://github.com/NaimShaqqou/HandyMan-COP4331',
  },
  {
    num: '03',
    tags: ['HTML5', 'CSS', 'JavaScript'],
    title: 'Contact Management App',
    role: 'Front End Developer · UCF Team Project · Jan–Mar 2022',
    award: null,
    desc: 'Simple web app for managing contacts — built with plain HTML, CSS, and JavaScript. Implemented client-side form validation in JS; forms submitted to a team-built backend API via HTML form actions.',
    github: 'https://github.com/MatthewMcK17/COP4331C-SmallProject',
  },
]

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={`${styles.header} reveal`}>
        <div className="section-label">What I&apos;ve shipped</div>
        <h2 className="section-title">Projects</h2>
        <p className="section-desc">
          One independent product live in production, one side platform I built and operate myself,
          one corporate site I shipped for my employer, one new product currently in development,
          and team projects from UCF.
        </p>
      </div>

      {/* ── Featured: SenYu ── */}
      <div className={`${styles.featured} reveal`} style={{ transitionDelay: '0.1s' }}>
        <div className={styles.featuredInner}>
          <div className={styles.featuredLeft}>
            <div className={styles.featuredBadge}>
              <span className={styles.liveDot} /> Building now
            </div>
            <div className={styles.featuredTags}>
              {featured.tags.map(t => (
                <span key={t} className={styles.featuredTag}>{t}</span>
              ))}
            </div>
            <h3 className={styles.featuredTitle}>{featured.title}</h3>
            <p className={styles.featuredSubtitle}>{featured.subtitle}</p>
            <p className={styles.featuredRole}>{featured.role}</p>
          </div>
          <div className={styles.featuredRight}>
            <p className={styles.featuredDesc}>{featured.desc}</p>

            <ul className={styles.highlights}>
              {featured.highlights.map((h, i) => (
                <li key={i} className={styles.highlightItem}>{h}</li>
              ))}
            </ul>

            <p className={styles.scale}>{featured.scale}</p>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '28px' }}>
              <a href={featured.website} target="_blank" rel="noreferrer" className={styles.featuredLink}>
                Visit Site →
              </a>
              {featured.github && (
                <a href={featured.github} target="_blank" rel="noreferrer" className={styles.featuredLink}>
                  GitHub →
                </a>
              )}
            </div>
          </div>
        </div>
        <div className={styles.featuredDeco1} />
        <div className={styles.featuredDeco2} />
      </div>

      {/* ── Independent Solo Work ── */}
      <div className={`${styles.academicLabel} reveal`} style={{ transitionDelay: '0.10s' }}>
        Independent Side Project
      </div>
      <div className={styles.grid} style={{ gridTemplateColumns: '1fr', marginBottom: '40px' }}>
        <div
          className={`${styles.card} reveal`}
          style={{ transitionDelay: '0.12s' }}
        >
          <div className={styles.cardTop}>
            <span className={styles.num}>{independent.num}</span>
            <div className={styles.cardTags}>
              {independent.tags.map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
          <h3 className={styles.cardTitle}>{independent.title}</h3>
          {independent.award && (
            <span className={styles.award}>✦ {independent.award}</span>
          )}
          <p className={styles.cardRole}>{independent.role}</p>
          <p className={styles.cardDesc}>{independent.desc}</p>
          <a href={independent.website} target="_blank" rel="noreferrer" className={styles.cardLink}>
            Visit Site →
          </a>
        </div>
      </div>

      {/* ── Professional / Client Work ── */}
      <div className={`${styles.academicLabel} reveal`} style={{ transitionDelay: '0.14s' }}>
        Professional Work
      </div>
      <div className={styles.grid} style={{ gridTemplateColumns: '1fr', marginBottom: '40px' }}>
        <div
          className={`${styles.card} reveal`}
          style={{ transitionDelay: '0.16s' }}
        >
          <div className={styles.cardTop}>
            <span className={styles.num}>{professional.num}</span>
            <div className={styles.cardTags}>
              {professional.tags.map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
          <h3 className={styles.cardTitle}>{professional.title}</h3>
          {professional.award && (
            <span className={styles.award}>✦ {professional.award}</span>
          )}
          <p className={styles.cardRole}>{professional.role}</p>
          <p className={styles.cardDesc}>{professional.desc}</p>
          <a href={professional.website} target="_blank" rel="noreferrer" className={styles.cardLink}>
            Visit Site →
          </a>
        </div>
      </div>

      {/* ── In Development ── */}
      <div className={`${styles.academicLabel} reveal`} style={{ transitionDelay: '0.16s' }}>
        Currently Building
      </div>
      <div className={styles.grid} style={{ gridTemplateColumns: '1fr', marginBottom: '40px' }}>
        <div
          className={`${styles.card} reveal`}
          style={{ transitionDelay: '0.18s' }}
        >
          <div className={styles.cardTop}>
            <span className={styles.num}>{inProgress.num}</span>
            <div className={styles.cardTags}>
              {inProgress.tags.map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
          <h3 className={styles.cardTitle}>{inProgress.title}</h3>
          {inProgress.award && (
            <span className={styles.award}>✦ {inProgress.award}</span>
          )}
          <p className={styles.cardRole}>{inProgress.role}</p>
          <p className={styles.cardDesc}>{inProgress.desc}</p>
          <span className={styles.cardLink} style={{ color: '#9ca3af', cursor: 'default' }}>
            Coming Soon
          </span>
        </div>
      </div>

      {/* ── Academic Projects ── */}
      <div className={`${styles.academicLabel} reveal`} style={{ transitionDelay: '0.22s' }}>
        University Projects
      </div>
      <div className={styles.grid}>
        {academic.map((p, i) => (
          <div
            key={p.title}
            className={`${styles.card} reveal`}
            style={{ transitionDelay: `${0.2 + i * 0.1}s` }}
          >
            <div className={styles.cardTop}>
              <span className={styles.num}>{p.num}</span>
              <div className={styles.cardTags}>
                {p.tags.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
            <h3 className={styles.cardTitle}>{p.title}</h3>
            {p.award && (
              <span className={styles.award}>✦ {p.award}</span>
            )}
            <p className={styles.cardRole}>{p.role}</p>
            <p className={styles.cardDesc}>{p.desc}</p>
            <a href={p.github} target="_blank" rel="noreferrer" className={styles.cardLink}>
              GitHub →
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
