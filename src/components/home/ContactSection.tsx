import { ArrowUpRight } from 'lucide-react'
import { email } from '../../config'
import { BrandButton } from '../shared/BrandButton'
import styles from './HomeSections.module.css'

export function ContactSection() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={`wrap ${styles.sectionWrap}`}>
        <h2 data-moment="word-highlight" className={styles.contactTitle}>Send the music.<br />Tell us what’s next.</h2>
        <div className={styles.contactGrid}>
          <div className={styles.contactCopy}>
            <p>
              Include links, timeline, city, and what needs managing. We read
              everything, reply when there is a fit, and keep details off the
              public site.
            </p>
            <BrandButton href={`mailto:${email}`} className={styles.contactAction}>
              Contact us <ArrowUpRight size={19} aria-hidden="true" />
            </BrandButton>
          </div>
        </div>
      </div>
    </section>
  )
}
