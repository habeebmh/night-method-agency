import { email } from '../../config'
import { BrandButton } from '../shared/BrandButton'
import styles from './HomeSections.module.css'

export function ContactSection() {
  return (
    <section id="contact" className={`wrap ${styles.contact}`}>
      <h2 className="title-l">
        We read everything, reply when there is a fit, and keep details off the public site.
      </h2>
      <div className={styles.actions}>
        <BrandButton href={`mailto:${email}`}>Email Night Method</BrandButton>
        <a className={`link lede ${styles.email}`} href={`mailto:${email}`}>{email}</a>
      </div>
    </section>
  )
}
