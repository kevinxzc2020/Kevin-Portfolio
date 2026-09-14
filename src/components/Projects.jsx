import styles from './Projects.module.css'

const professional = [
  {
    company: 'National Supplys Co.',
    title: 'E-commerce Platform',
    contribution: 'Full-stack development',
    status: 'In development',
    tags: ['Medusa', 'Node.js', 'TypeScript'],
    highlights: [
      'Developing customer-facing account, authentication, membership, and related user workflows.',
      'Building and extending a custom e-commerce administration platform using Medusa, Node.js, and TypeScript, with workflows and management features inspired by Shopify.',
      'Developing backend functionality, data models, APIs, and business workflows to support the company’s commerce operations.',
    ],
  },
  {
    company: 'National Supplys Co.',
    title: 'EvoCoat Mobile App',
    contribution: 'Mobile development',
    tags: ['Flutter', 'Dart', 'Codemagic', 'TestFlight', 'App Store Connect'],
    highlights: [
      'Developed a cross-platform mobile application using Flutter and Dart, recreating the functionality of EvoCoat’s existing web platform for a mobile-first experience.',
      'Rebuilt core workflows including OEM/Fleet color search, formula management, toner pricing, mixing calculations, printing and label generation, account settings, and session management.',
      'Integrated the mobile application with the company’s existing internal business data infrastructure.',
      'Configured iOS build, testing, and distribution workflows through Codemagic, TestFlight, and App Store Connect.',
    ],
  },
  {
    company: '3H Pharmaceuticals',
    title: 'Corporate Website',
    contribution: 'Website development · May–Aug 2026',
    status: 'Live website',
    tags: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript'],
    desc: 'Built and launched 3H Pharmaceuticals’ corporate website on Shopify, migrating the company’s legacy Wix site. I designed the page layouts and built custom Liquid templates without third-party themes or apps. The website remains live and is operated by the company.',
    website: 'https://3h.life',
  },
]

const academic = [
  {
    title: 'Rostro Application',
    date: 'May–Dec 2022',
    tags: ['Flutter', 'Android Studio', 'Figma'],
    award: 'Senior Design Semi-Finalist',
    desc: 'Built the Flutter frontend for a medical app with facial recognition login, translating Figma designs into interfaces and animations, integrating team-built APIs, and testing across Android versions.',
    github: 'https://github.com/Face-Recognition-App-SD/frontend-Mobile',
  },
  {
    title: 'HandyMan Application',
    date: 'Mar–May 2022',
    tags: ['ReactJS', 'CSS', 'Node.js'],
    desc: 'Built the React frontend for a handyman service platform, including login, email verification, inline validation, and responsive layouts. Other team members handled the backend.',
    github: 'https://github.com/NaimShaqqou/HandyMan-COP4331',
  },
  {
    title: 'Contact Management App',
    date: 'Jan–Mar 2022',
    tags: ['HTML5', 'CSS', 'JavaScript'],
    desc: 'Created responsive pages and client-side form validation for a contact management app. Connected the forms to the team-built backend using HTML form actions.',
    github: 'https://github.com/MatthewMcK17/COP4331C-SmallProject',
  },
]

function Tags({ items }) {
  return (
    <ul className={styles.tags} aria-label="Technologies">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}

function ProjectLink({ href, children }) {
  return <a href={href} target="_blank" rel="noreferrer" className={styles.projectLink}>{children} <span aria-hidden="true">↗</span></a>
}

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <div className={`${styles.header} reveal`}>
          <div className="section-label">Selected work</div>
          <h2 className="section-title">Projects &amp; ventures</h2>
          <p className="section-desc">Products I own, software I build at work, and the team projects that started it all.</p>
        </div>

        <div className={styles.group}>
          <div className={`${styles.groupHeader} reveal`}>
            <h3>Products &amp; businesses I own</h3>
            <p>Ongoing product development and an operating business.</p>
          </div>
          <div className={styles.ownedGrid}>
            <article className={`${styles.card} ${styles.featured} reveal`}>
              <div className={styles.cardTop}>
                <span className={styles.eyebrow}>Independent product</span>
                <span className={styles.status}>Live · Ongoing development</span>
              </div>
              <h4 className={styles.featuredTitle}>SenYu</h4>
              <p className={styles.subtitle}>Peer-to-peer badminton marketplace</p>
              <p className={styles.contribution}>Creator &amp; solo developer</p>
              <p className={styles.description}>A C2C marketplace for secondhand badminton rackets. I continue to build and maintain the product end to end, from the storefront and APIs to payments and administration.</p>
              <ul className={styles.highlights}>
                <li>Order flows for self-arranged, Stripe-managed, and platform-inspected trades.</li>
                <li>Checkout, seller payouts, and membership workflows integrated with Stripe.</li>
                <li>Claude-powered listing tools, recommendations, search, and dispute support.</li>
                <li>Real-time messaging, refunds, and marketplace administration.</li>
              </ul>
              <Tags items={['React', 'Node.js', 'MongoDB', 'Stripe', 'Socket.IO', 'Claude AI']} />
              <div className={styles.cardFooter}><ProjectLink href="https://senyubadminton.com">Visit SenYu</ProjectLink></div>
            </article>

            <article className={`${styles.card} ${styles.business} reveal`}>
              <div className={styles.cardTop}>
                <span className={styles.eyebrow}>Owner-operated business</span>
                <span className={styles.status}>Live business</span>
              </div>
              <h4 className={styles.featuredTitle}>Clocodile</h4>
              <p className={styles.subtitle}>Private car service booking website</p>
              <p className={styles.contribution}>Owner, developer &amp; operator</p>
              <p className={styles.description}>A booking website for my private car service. I built the website and operate it as a revenue-generating business, handling its development and day-to-day operation.</p>
              <ul className={styles.highlights}>
                <li>Bookings, driver applications, and customer reviews.</li>
                <li>A multilingual website and an administration dashboard for daily operations.</li>
              </ul>
              <Tags items={['Next.js', 'TypeScript', 'Supabase']} />
              <div className={styles.cardFooter}><ProjectLink href="https://clocoexp.com">Visit Clocodile</ProjectLink></div>
            </article>
          </div>
        </div>

        <div className={styles.group}>
          <div className={`${styles.groupHeader} reveal`}>
            <h3>Company projects</h3>
            <p>My development work at National Supplys Co. and 3H Pharmaceuticals.</p>
          </div>
          <div className={styles.companyProjects}>
            {professional.map(project => (
              <article key={project.title} className={`${styles.card} ${styles.companyCard} reveal`}>
                <div className={styles.projectIdentity}>
                  <p className={styles.eyebrow}>{project.company}</p>
                  <h4 className={styles.projectTitle}>{project.title}</h4>
                  <p className={styles.contribution}>{project.contribution}</p>
                  {project.status && <span className={styles.status}>{project.status}</span>}
                  {project.website && <div className={styles.identityLink}><ProjectLink href={project.website}>Visit website</ProjectLink></div>}
                </div>
                <div className={styles.projectDetails}>
                  {project.desc && <p className={styles.description}>{project.desc}</p>}
                  {project.highlights && <ul className={styles.highlights}>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>}
                  <Tags items={project.tags} />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.group}>
          <div className={`${styles.groupHeader} reveal`}>
            <h3>University projects</h3>
            <p>Frontend development with project teams at UCF.</p>
          </div>
          <div className={styles.academicGrid}>
            {academic.map(project => (
              <article key={project.title} className={`${styles.card} reveal`}>
                <p className={styles.eyebrow}>{project.date}</p>
                <h4 className={styles.projectTitle}>{project.title}</h4>
                {project.award && <p className={styles.award}>{project.award}</p>}
                <p className={styles.description}>{project.desc}</p>
                <Tags items={project.tags} />
                <div className={styles.cardFooter}><ProjectLink href={project.github}>View on GitHub</ProjectLink></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
