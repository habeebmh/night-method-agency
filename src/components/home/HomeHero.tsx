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
          sizes="(max-width: 760px) 100vw, max(100vw, 130vh)"
          alt="A crowd dancing beneath blue and purple club lights"
          fetchPriority="high"
        />
      </div>
      <div className={styles.heroCopy}>
        <h1 id="main-content" tabIndex={-1} className="title-xl">Artist management and bookings.</h1>
        <p className="lede">
          Night Method is an artist management office. Bookings, label inquiries and press come
          through here.
        </p>
        <BrandButton href={`mailto:${email}`}>Email Night Method</BrandButton>
      </div>
    </section>
  )
}
