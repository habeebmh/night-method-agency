import { BrandButton } from '../shared/BrandButton'
import styles from './HomeSections.module.css'

const photoSizes = '(max-width: 760px) calc(100vw - 48px), (max-width: 1023px) 45vw, 33vw'

export function RosterSection() {
  return (
    <section id="roster" className={`wrap ${styles.roster}`}>
      <h2 className={`title-l ${styles.rosterTitle}`}>Artists at Night Method.</h2>
      <div className={styles.artist}>
        <h3 className="title-m">Habeeb</h3>
        <p className="lede">Electronic artist and DJ. Dallas, Texas.</p>
        <p className={styles.genres}>Tech House / UK Speed Garage / Bassline</p>
        <BrandButton href="/habeeb" variant="secondary">See artist profile</BrandButton>
      </div>
      <a className={`${styles.photoLink} ${styles.portraitView}`} href="/habeeb" aria-label="See Habeeb’s artist profile">
        <img
          src="/images/habeeb-headphones-retouched.webp"
          width={1024}
          height={1536}
          srcSet="/images/habeeb-headphones-retouched-800.webp 800w, /images/habeeb-headphones-retouched.webp 1024w"
          sizes={photoSizes}
          alt="Habeeb in a black shirt with headphones around his neck"
          loading="lazy"
        />
      </a>
      <a className={`${styles.photoLink} ${styles.boothView}`} href="/habeeb" aria-label="See Habeeb’s artist profile">
        <img
          src="/images/booth.webp"
          width={1600}
          height={2400}
          srcSet="/images/booth-800.webp 800w, /images/booth.webp 1600w"
          sizes={photoSizes}
          alt="Habeeb DJing at Sunset Sessions surrounded by a crowd"
          loading="lazy"
        />
      </a>
    </section>
  )
}
