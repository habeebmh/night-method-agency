import { ArrowUpRight } from 'lucide-react'
import { rosterTags } from '../../data/home'
import { BrandButton } from '../shared/BrandButton'
import styles from './HomeSections.module.css'

export function RosterSection() {
  return (
    <section id="roster" className={styles.roster}>
      <div className={`wrap ${styles.sectionWrap}`}>
        <h2 data-moment="word-highlight" className={styles.sectionTitle}>Artists at Night Method.</h2>
        <div className={styles.rosterGrid}>
          <div className={styles.rosterCopy}>
            <div>
              <h3 className={styles.artistName}>Habeeb</h3>
              <p className={styles.artistDescription}>
                Electronic artist and DJ. Dallas, Texas.
              </p>
              <p className={styles.artistGenres}>Tech House / UK Speed Garage / Bassline</p>
              <BrandButton href="/habeeb">See artist profile <ArrowUpRight size={19} aria-hidden="true" /></BrandButton>
            </div>
            <div className={styles.privateRoster}>
              <h3>Select artists. Limited disclosure.</h3>
              <p>
                We work with developing and established projects across
                electronic, hip-hop, left-pop, and multidisciplinary nightlife.
                Public credits are shared case by case.
              </p>
              <ul className={styles.inlineList} aria-label="Private roster work">
                {rosterTags.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
          <a data-scroll-photo className={styles.rosterImage} href="/habeeb" aria-label="See Habeeb’s artist profile">
            <img
              src="/images/booth.webp"
              width={1600}
              height={2400}
            srcSet="/images/booth-800.webp 800w, /images/booth.webp 1600w"
            sizes="(max-width: 639px) calc(100vw - 48px), 90vw"
              alt="Habeeb DJing at Sunset Sessions surrounded by a crowd"
              loading="lazy"
              data-source="client"
              data-subject="Habeeb"
            />
          </a>
        </div>
      </div>
    </section>
  )
}
