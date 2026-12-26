import { clsx } from 'clsx'
import { habeebHighlights } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

export function SnapshotSection() {
  return (
    <section id="live" className={styles.live}>
      <h2 className={styles.liveTitle}>
        <span className={styles.line}>Club music.</span>{' '}
        <span className={styles.line}>Human connection.</span>
      </h2>
      <div className={styles.liveFacts}>
        <p className={styles.liveIntro}>Independent electronic artist and DJ blending underground club culture with emotional storytelling.</p>
        <div className={styles.object}>
          <ul className={clsx(styles.face, styles.highlights)} aria-label="Artist highlights" data-stamp>
            {habeebHighlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
      <div className={clsx(styles.object, styles.livePhoto)}>
        <div className={styles.face} data-stamp>
          <img
            src="/images/booth.webp"
            srcSet="/images/booth-800.webp 800w, /images/booth.webp 1600w"
            sizes="(max-width: 760px) 94vw, 34vw"
            width={1600}
            height={2400}
            alt="Habeeb DJing at Sunset Sessions surrounded by a crowd"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
