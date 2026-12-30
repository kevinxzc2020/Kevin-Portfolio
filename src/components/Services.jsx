import Text from './Text'
import styles from './Services.module.css'

const services = [
  {
    title: 'Static landing page',
    price: 'Starting from $150',
    desc: 'A clean, responsive static site, with no backend and no CMS. Good for a small business homepage, a personal portfolio, or an event page. Built with HTML, CSS, and JavaScript, or React.',
    features: ['Fully responsive on mobile and desktop', 'Email-based contact form', 'Fast load, clean code', 'Deployed and live'],
    cta: 'Get a quote',
  },
  {
    title: 'Full-stack web app',
    price: 'Discuss scope first',
    desc: 'A simple web app with a real backend: user login, a database, and basic CRUD operations. Good for straightforward tools or small internal projects. Built with React, Node.js, and MongoDB.',
    features: ['User registration and login', 'MongoDB database', 'Basic REST API', 'Deployed and hosted'],
    cta: 'Tell me what you need',
  },
  {
    title: 'Private car service',
    price: 'Instant online price',
    desc: 'Clocodile is my own private ride service in Orlando and beyond. Check your price online, confirm the details, and book in advance. Mainly available on weekends.',
    features: ['MCO airport transfers', 'Disney and Universal theme parks', 'Port Canaveral and Gainesville rides', 'Chinese and English support'],
    cta: 'Book a ride',
    href: 'https://clocoexp.com',
  },
]

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className={`grid ${styles.intro}`}>
        <h2 className="section">Services</h2>
        <p className="lead soft">
          I take on freelance web projects, from simple landing pages to full marketplace apps. Each one gets a clear
          scope, with pricing discussed upfront, before any work starts.
        </p>
      </div>

      <div className={styles.list}>
        {services.map(s => (
          <article key={s.title} className={styles.service}>
            <h3 className="title">{s.title}</h3>
            <p className={styles.price}>{s.price}</p>
            <p className={styles.desc}><Text>{s.desc}</Text></p>
            <ul>{s.features.map(f => <li key={f}><Text>{f}</Text></li>)}</ul>
            <a href={s.href || '#contact'} {...(s.href && { target: '_blank', rel: 'noreferrer' })} className={`btn quiet ${styles.act}`}>{s.cta}</a>
          </article>
        ))}
      </div>
    </section>
  )
}
