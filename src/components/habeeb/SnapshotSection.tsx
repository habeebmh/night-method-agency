import { habeebHighlights } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

export function SnapshotSection() {
  return (
    <section id="live" className={`wrap ${styles.snapshot}`}>
      <h2 className="title-xl">Club music.<br />Human connection.</h2>
      <div className={styles.snapshotFacts}>
        <ul className="title-m" aria-label="Artist highlights">
          {habeebHighlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="lede">Independent electronic artist and DJ blending underground club culture with emotional storytelling.</p>
      </div>
    </section>
  )
}
