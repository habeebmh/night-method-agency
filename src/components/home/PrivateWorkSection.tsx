import { rosterTags } from '../../data/home'
import styles from './HomeSections.module.css'

export function PrivateWorkSection() {
  return (
    <section className={`wrap ${styles.privateWork}`}>
      <h2 className="title-xl">Select artists. Limited disclosure.</h2>
      <div className={styles.privateAnswer}>
        <p className="lede">
          We work with developing and established projects across
          electronic, hip-hop, left-pop, and multidisciplinary nightlife.
          Public credits are shared case by case.
        </p>
        <ul aria-label="Private roster work">
          {rosterTags.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </section>
  )
}
