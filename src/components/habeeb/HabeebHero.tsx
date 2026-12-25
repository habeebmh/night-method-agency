import { ArrowUpRight } from 'lucide-react'
import { BrandButton } from '../shared/BrandButton'
import styles from './HabeebSections.module.css'

export function HabeebHero() {
  return (
    <section className={`hero ${styles.hero}`} data-enter>
      <div className={`wrap ${styles.heroFrame}`}>
        <div className={styles.heroVisual}>
          <img
            className={styles.heroImage}
            src="/images/habeeb-live-retouched.webp"
            alt="Habeeb at the decks, wearing his Dallas jersey"
            fetchPriority="high"
            width={1536}
            height={1024}
          />
        </div>
        <div className={styles.heroDetails}>
          <div className={styles.heroIdentity}>
            <h1 className={styles.heroTitle} id="main-content" tabIndex={-1}>Habeeb</h1>
            <p className={styles.heroLocation}>Electronic artist &amp; DJ · Dallas, Texas</p>
            <p className={styles.heroGenres}>Tech House / UK Speed Garage / Bassline</p>
          </div>
          <BrandButton href="#contact">
            Book Habeeb <ArrowUpRight aria-hidden="true" size={19} />
          </BrandButton>
        </div>
      </div>
    </section>
  )
}
