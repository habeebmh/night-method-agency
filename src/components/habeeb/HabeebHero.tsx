import { clsx } from 'clsx'
import { BrandButton } from '../shared/BrandButton'
import styles from './HabeebSections.module.css'

const sceneSizes = '(max-width: 900px) min(165vw, 998px), min(61vw, 998px)'
const logoSizes = '(max-width: 900px) 94vw, min(59vw, 960px)'

export function HabeebHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.stage} data-overture="">
        <div className={clsx(styles.object, styles.heroFrame)}>
          <div className={styles.face}>
            <img
              className={styles.scene}
              src="/images/habeeb-live-retouched.webp"
              srcSet="/images/habeeb-live-retouched-800.webp 800w, /images/habeeb-live-retouched.webp 1536w"
              sizes={sceneSizes}
              alt="Habeeb at the decks, wearing his Dallas jersey"
              fetchPriority="high"
              width={1536}
              height={1024}
            />
          </div>
        </div>
        <h1 className={styles.heroLogo} id="main-content" tabIndex={-1}>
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
        <div className={styles.figureWindow}>
          <img
            className={clsx(styles.scene, styles.heroFigure)}
            src="/images/habeeb-live-cutout.webp"
            srcSet="/images/habeeb-live-cutout-800.webp 800w, /images/habeeb-live-cutout.webp 1536w"
            sizes={sceneSizes}
            alt=""
            width={1536}
            height={1024}
          />
        </div>
      </div>
      <div className={styles.heroCopy}>
        <div className={clsx(styles.object, styles.heroCrowd)}>
          <div className={styles.face}>
            <img
              src="/images/stage.webp"
              srcSet="/images/stage-800.webp 800w, /images/stage.webp 2600w"
              sizes="(max-width: 900px) 94vw, 40vw"
              alt="A crowd dancing beneath blue and purple club lights"
              width={2600}
              height={2009}
            />
          </div>
        </div>
        <p className={styles.heroRole}>Electronic artist &amp; DJ · Dallas, Texas</p>
        <p>Tech House / UK Speed Garage / Bassline</p>
        <BrandButton className={styles.action} href="#contact">Book Habeeb</BrandButton>
      </div>
    </section>
  )
}
