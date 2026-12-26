import { email } from '../../config'
import { BrandButton } from '../shared/BrandButton'
import styles from './HomeSections.module.css'

export function HomeHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroPhoto}>
        <img
          src="/images/stage.webp"
          width={2600}
          height={2009}
          srcSet="/images/stage-800.webp 800w, /images/stage.webp 2600w"
          sizes="(max-width: 760px) 200vw, max(100vw, 130vh)"
          alt="A crowd dancing beneath blue and purple club lights"
          fetchPriority="high"
        />
      </div>
      <h1 id="main-content" tabIndex={-1} className={styles.heroTitle}>
        <span>Management for the</span> <span>hours after midnight.</span>
      </h1>
      <div className={styles.heroFoot}>
        <p className="lede">
          Night Method is a small artist management office in Dallas, Texas. Bookings, releases and
          press come through here, and a person reads every email.
        </p>
        <BrandButton href={`mailto:${email}`}>Email Night Method</BrandButton>
      </div>
    </section>
  )
}
