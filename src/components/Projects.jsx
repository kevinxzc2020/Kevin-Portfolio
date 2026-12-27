import styles from './Projects.module.css'

const owned = [
  {
    eyebrow: 'Independent product',
    title: 'SenYu',
    subtitle: 'Peer-to-peer badminton marketplace',
    role: 'Creator & solo developer',
    status: 'In development',
    image: { src: '/senyu-home.jpg', alt: 'SenYu home page' },
    desc: 'A C2C marketplace for secondhand badminton rackets. I continue to build and maintain the product end to end, from the storefront and APIs to payments and administration.',
    highlights: [
      'Order flows for self-arranged, Stripe-managed, and platform-inspected trades.',
      'Checkout, seller payouts, and membership workflows integrated with Stripe.',
      'Claude-powered listing tools, recommendations, search, and dispute support.',
      'Real-time messaging, refunds, and marketplace administration.',
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Socket.IO', 'Claude AI'],
    link: { href: 'https://senyubadminton.com', label: 'Visit SenYu' },
  },
  {
    eyebrow: 'Owner-operated business',
    title: 'Clocodile',
    subtitle: 'Private car service booking website',
    role: 'Owner, developer & operator',
    status: 'Live business',
    image: { src: '/clocodile-preview.jpg', alt: 'Clocodile booking home page' },
    desc: 'A booking website for my private car service. I built the website and operate it as a revenue-generating business, handling its development and day-to-day operation.',
    highlights: [
      'Bookings, driver applications, and customer reviews.',
      'A multilingual website and an administration dashboard for daily operations.',
    ],
    tags: ['Next.js', 'TypeScript', 'Supabase'],
    link: { href: 'https://clocoexp.com', label: 'Visit Clocodile' },
  },
]

const work = [
  {
    eyebrow: 'National Supplys Co.',
    title: 'E-commerce Platform',
    role: 'Full-stack development',
    status: 'Live website',
    image: { src: '/nsc-preview.jpg', alt: 'National Supply Co. online store home page' },
    link: { href: 'https://www.nationalsupplys.com/', label: 'Visit store' },
    tags: ['Next.js', 'Medusa', 'Node.js', 'TypeScript', 'Stripe'],
    highlights: [
      'Built Stripe membership flows across the Next.js storefront and Medusa admin, including checkout, trials, self-service cancellation, and account sync.',
      'Added admin tools for draft orders, store credit, a customer inbox, discount rules, email campaigns, and analytics.',
      'Integrated ShipStation live shipping rates and Google Merchant sync, and built Shopify-to-Medusa migration tooling.',
    ],
  },
  {
    eyebrow: 'National Supplys Co.',
    title: 'EvoCoat Mobile App',
    role: 'Mobile development',
    image: { src: '/evocoat-preview.jpg', alt: 'EvoCoat app: color formula, sign-in, and toner screens' },
    tags: ['Flutter', 'Dart', 'Codemagic', 'TestFlight', 'App Store Connect'],
    highlights: [
      'Rebuilt EvoCoat’s web platform as a Flutter app covering color search, formulas, toner pricing, mixing calculations, and label printing.',
      'Connected a spectrometer over Wi-Fi and matched its color readings to existing formulas.',
      'Shipped iOS release builds through Codemagic, TestFlight, and App Store Connect.',
    ],
  },
  {
    eyebrow: 'Client project',
    title: 'PicoPico',
    subtitle: 'Pickleball & badminton club website',
    role: 'Full-stack development',
    status: 'In development · Preview',
    image: { src: '/pico-preview.jpg', alt: 'PicoPico home page' },
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Tailwind CSS', 'Three.js'],
    highlights: [
      'Court booking, memberships with QR member cards, and events with waiting lists.',
      'An installable staff app for front-desk operations, with role-based access.',
    ],
    link: { href: 'https://pico-pico-nine.vercel.app', label: 'View preview' },
  },
  {
    eyebrow: 'Demo project',
    title: 'Miyaji Sushi & Hibachi',
    subtitle: 'Restaurant website with online pickup ordering',
    role: 'Design & development',
    status: 'Live demo',
    image: { src: '/miyaji-preview.jpg', alt: 'Miyaji Sushi & Hibachi home page with a brush-stroke hero' },
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    highlights: [
      'An ink-brush visual design with a seasonal menu, omakase, sushi bar, and hibachi sections.',
      'A full menu page and a pickup ordering flow with a cart.',
      'Structured restaurant data for search, and a responsive layout.',
    ],
    link: { href: 'https://miyaji-sushi-demo.vercel.app/', label: 'View demo' },
  },
  {
    eyebrow: '3H Pharmaceuticals',
    title: 'Corporate Website',
    role: 'Website development · May–Aug 2026',
    status: 'Live website',
    tags: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript'],
    desc: 'Built and launched 3H Pharmaceuticals’ corporate website on Shopify, migrating the company’s legacy Wix site. I designed the page layouts and built custom Liquid templates without third-party themes or apps. The website remains live and is operated by the company.',
    link: { href: 'https://3h.life', label: 'Visit website' },
    image: { src: '/3h-preview.jpg', alt: '3H Pharmaceuticals website home page' },
  },
]

const academic = [
  {
    title: 'Rostro Application',
    eyebrow: 'May–Dec 2022',
    tags: ['Flutter', 'Android Studio', 'Figma'],
    award: 'Senior Design Semi-Finalist',
    desc: 'Built the Flutter frontend for a medical app with facial recognition login, translating Figma designs into interfaces and animations, integrating team-built APIs, and testing across Android versions.',
    link: { href: 'https://github.com/Face-Recognition-App-SD/frontend-Mobile', label: 'View on GitHub' },
  },
  {
    title: 'HandyMan Application',
    eyebrow: 'Mar–May 2022',
    tags: ['ReactJS', 'CSS', 'Node.js'],
    desc: 'Built the React frontend for a handyman service platform, including login, email verification, inline validation, and responsive layouts. Other team members handled the backend.',
    link: { href: 'https://github.com/NaimShaqqou/HandyMan-COP4331', label: 'View on GitHub' },
  },
  {
    title: 'Contact Management App',
    eyebrow: 'Jan–Mar 2022',
    tags: ['HTML5', 'CSS', 'JavaScript'],
    desc: 'Created responsive pages and client-side form validation for a contact management app. Connected the forms to the team-built backend using HTML form actions.',
    link: { href: 'https://github.com/MatthewMcK17/COP4331C-SmallProject', label: 'View on GitHub' },
  },
]

function ProjectCard({ project: p }) {
  const Shot = p.link ? 'a' : 'div'
  const shotLink = p.link ? { href: p.link.href, target: '_blank', rel: 'noreferrer', tabIndex: -1 } : {}
  return (
    <article className={`${styles.card} reveal`}>
      {p.image && (
        <Shot className={styles.shot} {...shotLink}>
          <img src={p.image.src} alt={p.image.alt} width="1265" height="790" loading="lazy" />
        </Shot>
      )}
      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{p.eyebrow}</span>
          {p.status && <span className={styles.status}>{p.status}</span>}
        </div>
        <h4 className={styles.title}>{p.title}</h4>
        {p.subtitle && <p className={styles.subtitle}>{p.subtitle}</p>}
        {p.role && <p className={styles.role}>{p.role}</p>}
        {p.award && <p className={styles.award}>{p.award}</p>}
        {p.desc && <p className={styles.desc}>{p.desc}</p>}
        {p.highlights && (
          <ul className={styles.highlights}>
            {p.highlights.map(h => <li key={h}>{h}</li>)}
          </ul>
        )}
        <div className={styles.footer}>
          <ul className="tags" aria-label="Technologies">
            {p.tags.map(t => <li key={t}>{t}</li>)}
          </ul>
          {p.link && (
            <a href={p.link.href} target="_blank" rel="noreferrer" className={styles.link}>
              {p.link.label} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function Group({ id, title, desc, projects, three }) {
  return (
    <div id={id} className={styles.group}>
      <div className={`${styles.groupHeader} reveal`}>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
      <div className={`${styles.grid} ${three ? styles.three : ''}`}>
        {projects.map(p => <ProjectCard key={p.title} project={p} />)}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className="reveal">
        <h2 className="section-title">Projects &amp; ventures</h2>
        <p className="section-desc">Products I own, client work, software I build at work, and the team projects that started it all.</p>
      </div>

      <Group
        title="Products & businesses I own"
        desc="Ongoing product development and an operating business."
        projects={owned}
      />
      <Group
        id="work"
        title="Company & client work"
        desc="Development at National Supplys Co. and 3H Pharmaceuticals, plus a client website and a restaurant demo."
        projects={work}
      />
      <Group
        three
        title="University projects"
        desc="Frontend development with project teams at UCF."
        projects={academic}
      />
    </section>
  )
}
