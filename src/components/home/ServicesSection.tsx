import { services } from '../../data/home'
import styles from './HomeSections.module.css'

export function ServicesSection() {
  return (
    <section id="services" className={`on-paper ${styles.services}`}>
      <div className={`wrap ${styles.servicesGrid}`}>
        <h2 className={`title-l ${styles.servicesTitle}`}>The work behind the artist.</h2>
        {services.map((service) => (
          <article className={styles.service} key={service.label}>
            <h3 className="title-m">{service.label}</h3>
            <p className="lede">{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
