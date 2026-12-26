import { email } from '../../config'
import { BrandButton } from '../shared/BrandButton'
import styles from './HomeSections.module.css'

export function ContactSection() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.decks}>
        <img
          src="/images/street-portrait.webp"
          width={2400}
          height={1731}
          alt="Lit decks in a dark booth"
          loading="lazy"
        />
      </div>
      <h2 className={styles.contactTitle} data-arrive="">Write to us.</h2>
      <a className={styles.email} href={`mailto:${email}`}>{email}</a>
      <div className={styles.contactFoot}>
        <BrandButton href={`mailto:${email}`}>Email Night Method</BrandButton>
        <p className="lede">Dallas, Texas</p>
      </div>
    </section>
  )
}
