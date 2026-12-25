import { briefItems } from '../../data/home'
import styles from './HomeSections.module.css'

export function BriefSection() {
  return (
    <section className={styles.brief}>
      <div className={`wrap ${styles.briefGrid}`}>
        <h2 className="title-m">Send the music. Tell us what’s next.</h2>
        <div>
          <p className={styles.briefLead}>Include</p>
          <ul className="title-l">
            {briefItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
