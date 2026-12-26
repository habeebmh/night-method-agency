import { BrandButton } from '../shared/BrandButton'
import styles from './HabeebSections.module.css'

const heroSizes = '(max-width: 760px), (max-aspect-ratio: 5/4) 170vw, 69vw'
const logoSizes = '(max-width: 760px), (max-aspect-ratio: 5/4) min(92vw, 1040px), min(64vw, 1040px)'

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
            <h1 className={styles.heroName} id="main-content" tabIndex={-1}>
              <img
                src="/images/habeeb-logo-black-border.webp"
                srcSet="/images/habeeb-logo-black-border-800.webp 800w, /images/habeeb-logo-black-border.webp 1600w"
                sizes={logoSizes}
                alt="Habeeb"
                fetchPriority="high"
                width={1600}
                height={705}
              />
            </h1>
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
        <img
          className={styles.heroCrowd}
          src="/images/stage.webp"
          srcSet="/images/stage-800.webp 800w, /images/stage.webp 2600w"
          sizes="130vh"
          alt="A crowd dancing beneath blue and purple club lights"
          width={2600}
          height={2009}
          loading="lazy"
        />
        <p className={styles.heroRole}>Electronic artist &amp; DJ · Dallas, Texas</p>
        <p>Tech House / UK Speed Garage / Bassline</p>
        <BrandButton className={styles.heroAction} href="#contact">Book Habeeb</BrandButton>
      </div>
    </section>
  )
}
