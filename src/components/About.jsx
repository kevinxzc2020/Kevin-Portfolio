import Picture from './Picture'
import Portrait from './Portrait'
import Text from './Text'
import styles from './About.module.css'
import show from './Show.module.css'

export default function About({ picture }) {
  return (
    <section id="about" data-step className={`${show.step} ${styles.about}`}>
      {picture && (
        <Picture id="about">
          <Portrait src="/kevin-cutout.webp" alt="Kevin Xu in a navy suit and tie, in front of a sunlit wall" loading="lazy" className={styles.person} />
        </Picture>
      )}
      <div className={styles.words}>
        <h2 className="section">I write software, and I run a business on it.</h2>
        <p className={`lead ${styles.lead}`}>
          <Text>
            I’m Zhichen (Kevin) Xu, a full-stack developer based in Orlando, Florida. I studied Computer Science at UCF, class of ’22, and now work as a Junior Software Engineer at National Supplys Co., building e-commerce software and mobile applications.
          </Text>
        </p>
        <p className="soft">
          <Text>
            Outside my company work, I continue developing SenYu and operate Clocodile as a business. My work covers web and mobile: interfaces, APIs, databases, payments, and the day-to-day needs of running a product.
          </Text>
        </p>
        <p className="soft">
          <Text>
            Away from work it’s badminton, strength training, landscape and portrait photography, learning Spanish, travel in Japan and Hawaii, and quick side projects built with AI.
          </Text>
        </p>
      </div>
    </section>
  )
}
