import { BrandButton } from '../shared/BrandButton'
import styles from './HabeebSections.module.css'

export function HabeebHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroPhoto}>
        <img
          src="/images/habeeb-live-retouched.webp"
          srcSet="/images/habeeb-live-retouched-800.webp 800w, /images/habeeb-live-retouched.webp 1536w"
          sizes="max(100vw, 150vh)"
          alt="Habeeb at the decks, wearing his Dallas jersey"
          fetchPriority="high"
          width={1536}
          height={1024}
        />
      </div>
      <div className={styles.heroCopy}>
        <h1 className="title-xl" id="main-content" tabIndex={-1}>Habeeb</h1>
        <div className={styles.heroFacts}>
          <p className="lede">Electronic artist &amp; DJ · Dallas, Texas</p>
          <p>Tech House / UK Speed Garage / Bassline</p>
        </div>
        <BrandButton href="#contact">Book Habeeb</BrandButton>
      </div>
    </section>
  )
}
