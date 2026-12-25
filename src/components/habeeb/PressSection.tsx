import { ArrowUpRight } from 'lucide-react'
import { habeebPressQuotes } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

export function PressSection() {
  return (
    <section id="press" className={`${styles.section} ${styles.pressSection}`}>
      <div className={`wrap ${styles.pressWrap}`}>
        <h2 className={styles.sectionTitle}>In the press.</h2>
        <p className={styles.pressIntro}>
          Selected coverage of <cite>Blocked</cite>, <cite>Stick Together</cite>, and <cite>Money on My Mind</cite>.
        </p>
        <div className={styles.pressGrid}>
          {habeebPressQuotes.map((item) => (
            <a className={styles.pressQuote} href={item.href} key={item.publication} rel="noreferrer" target="_blank">
              <blockquote>“{item.quote}”</blockquote>
              {item.translation ? <p className={styles.translation}>English: {item.translation}</p> : null}
              <span className={styles.publication}>
                {item.publication} <ArrowUpRight aria-hidden="true" size={20} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
