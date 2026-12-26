import { habeebHighlights } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

export function SnapshotSection() {
  return (
    <section id="live" className={styles.live}>
      <h2 className={styles.liveTitle}>
        <span className={styles.line} data-arrive="rise">Club music.</span>{' '}
        <span className={styles.line} data-arrive="rise" data-delay="120">Human connection.</span>
      </h2>
      <div className={styles.liveFacts}>
        <p className={styles.liveIntro} data-arrive="settle">Independent electronic artist and DJ blending underground club culture with emotional storytelling.</p>
        <ul className="lede" aria-label="Artist highlights">
          {habeebHighlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div className={styles.livePhoto} data-drift data-arrive="open">
        <img
          src="/images/booth.webp"
          srcSet="/images/booth-800.webp 800w, /images/booth.webp 1600w"
          sizes="(max-width: 760px) 100vw, 60vw"
          width={1600}
          height={2400}
          alt="Habeeb DJing at Sunset Sessions surrounded by a crowd"
          loading="lazy"
        />
      </div>
    </section>
  )
}
