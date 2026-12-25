import type { MouseEventHandler } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import { habeebEmail, habeebPdfHref } from '../../config'
import { ApiSpinner } from '../shared/ApiSpinner'
import { BrandButton } from '../shared/BrandButton'
import styles from './HabeebSections.module.css'

type EpkContactSectionProps = {
  isPdfLoading: boolean
  onPdfClick: MouseEventHandler<HTMLAnchorElement>
}

export function EpkContactSection({ isPdfLoading, onPdfClick }: EpkContactSectionProps) {
  return (
    <section id="contact" className={`${styles.section} ${styles.contactSection}`}>
      <div className={`wrap ${styles.contactWrap}`}>
        <h2 data-moment="word-highlight" className={styles.sectionTitle}>Book Habeeb.</h2>
        <div className={styles.contactIntro}>
          <p>Bookings, press, and management inquiries.</p>
          <p>For routing, press materials, performance context, or direct artist inquiries, contact Night Method Agency.</p>
        </div>
        <a className={styles.contactEmail} href={`mailto:${habeebEmail}`}>
          Email Night Method<ArrowUpRight aria-hidden="true" />
        </a>
        <div className={styles.contactActions}>
          <BrandButton href={`mailto:${habeebEmail}`}>
            Contact the agency <ArrowUpRight aria-hidden="true" size={19} />
          </BrandButton>
          <BrandButton className="btn--secondary" href={habeebPdfHref} onClick={onPdfClick} target="_blank" rel="noreferrer" aria-busy={isPdfLoading}>
            {isPdfLoading ? 'Preparing PDF' : 'Download press kit'}
            {isPdfLoading ? <ApiSpinner /> : <Download aria-hidden="true" size={19} />}
          </BrandButton>
        </div>
        <p className={styles.contactCredit}>Electronic press kit prepared by Night Method Agency.</p>
      </div>
    </section>
  )
}
