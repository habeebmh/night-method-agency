import { services } from '../../data/home'
import styles from './HomeSections.module.css'

export function ServicesSection() {
  return (
    <section id="services" className={styles.services}>
      <div className={`wrap ${styles.sectionWrap}`}>
        <h2 data-moment="word-highlight" className={styles.sectionTitle}>The work behind the artist.</h2>
        <div className={styles.serviceRows}>
          {services.map((service) => (
            <article className={styles.serviceRow} key={service.label}>
              <h3>{service.label}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
