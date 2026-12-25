import { ArrowUpRight } from 'lucide-react'
import { email } from '../../config'
import { BrandButton } from '../shared/BrandButton'
import styles from './HomeSections.module.css'

export function HomeHero() {
  return (
    <section className={`hero ${styles.hero}`} data-enter>
      <div className={`wrap ${styles.heroFrame}`}>
        <div className={styles.heroVisual}>
          <img
            className={styles.heroImage}
            src="/images/stage.webp"
                width={2600}
                height={2009}
              srcSet="/images/stage-800.webp 800w, /images/stage.webp 2600w"
              sizes="(max-width: 639px) calc(100vw - 48px), 90vw"
            alt="A crowd dancing beneath blue and purple club lights"
            fetchPriority="high"
            data-source="client"
            data-subject="live performance"
          />
        </div>
        <div className={styles.heroCopy}>
          <h1 id="main-content" tabIndex={-1}>
            Artist management.
          </h1>
          <p>
            Management and strategy for independent artists, producers, and culture projects.
            Release plans, tours, and partnerships. Home to Habeeb, an electronic artist
            and DJ from Dallas, Texas.
          </p>
          <BrandButton href={`mailto:${email}`} className={styles.heroAction}>
            Contact us <ArrowUpRight size={19} aria-hidden="true" />
          </BrandButton>
        </div>
      </div>
    </section>
  )
}
