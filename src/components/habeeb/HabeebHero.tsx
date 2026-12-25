import { BrandButton } from '../shared/BrandButton'
import styles from './HabeebSections.module.css'

const heroSizes = '(max-width: 760px) 210vw, max(100vw, 150vh)'

export function HabeebHero() {
  return (
    <section className={styles.hero} data-drift>
      <div className={styles.heroStage}>
        <div className={styles.heroScene}>
          <img
            className={styles.heroPhoto}
            src="/images/habeeb-live-retouched.webp"
            srcSet="/images/habeeb-live-retouched-800.webp 800w, /images/habeeb-live-retouched.webp 1536w"
            sizes={heroSizes}
            alt="Habeeb at the decks, wearing his Dallas jersey"
            fetchPriority="high"
            width={1536}
            height={1024}
          />
          <div className={styles.heroNameTrack}>
            <h1 className={styles.heroName} id="main-content" tabIndex={-1}>Habeeb</h1>
          </div>
          <img
            className={styles.heroFigure}
            src="/images/habeeb-live-cutout.webp"
            srcSet="/images/habeeb-live-cutout-800.webp 800w, /images/habeeb-live-cutout.webp 1536w"
            sizes={heroSizes}
            alt=""
            width={1536}
            height={1024}
          />
        </div>
      </div>
      <div className={styles.heroCopy}>
        <p className={styles.heroRole}>Electronic artist &amp; DJ · Dallas, Texas</p>
        <p>Tech House / UK Speed Garage / Bassline</p>
        <BrandButton className={styles.heroAction} href="#contact">Book Habeeb</BrandButton>
      </div>
    </section>
  )
}
