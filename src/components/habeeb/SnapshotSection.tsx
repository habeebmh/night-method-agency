import { habeebHighlights } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

export function SnapshotSection() {
  return (
    <section id="live" className={`${styles.section} ${styles.liveSection}`}>
      <div className={`wrap ${styles.liveWrap}`}>
        <div className={styles.liveIntro}>
          <img
            className={styles.liveWordmark}
            src="/images/habeeb-logo-black-border.webp"
            alt=""
            width={1600}
            height={705}
            loading="lazy"
          />
          <h2 data-moment="word-highlight" className={styles.sectionTitle}>Club music.<br />Human connection.</h2>
          <p>Independent electronic artist and DJ blending underground club culture with emotional storytelling.</p>
          <ul className={styles.highlights} aria-label="Artist highlights">
            {habeebHighlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div data-scroll-photo className={styles.livePhoto}>
          <img
            src="/images/habeeb-headphones-retouched.webp"
            srcSet="/images/habeeb-headphones-retouched-800.webp 800w, /images/habeeb-headphones-retouched.webp 1024w"
            sizes="(max-width: 639px) calc(100vw - 48px), 90vw"
            alt="Retouched portrait of Habeeb with headphones around his neck"
            width={1024}
            height={1536}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
