import type { MouseEventHandler } from 'react'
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
    <section id="contact" className={styles.booking}>
      <div className={styles.bookingCopy}>
        <h2 className={`title-xl ${styles.bookingTitle}`}>Book Habeeb.</h2>
        <div className={styles.bookingDetails}>
          <p className="lede">Bookings, press, and management inquiries.</p>
          <p>For routing, press materials, performance context, or direct artist inquiries, contact Night Method Agency.</p>
          <div className={styles.actions}>
            <BrandButton href={`mailto:${habeebEmail}`}>Email Night Method</BrandButton>
            <BrandButton variant="secondary" href={habeebPdfHref} onClick={onPdfClick} target="_blank" rel="noreferrer" aria-busy={isPdfLoading}>
              {isPdfLoading ? 'Preparing PDF' : 'Download press kit'}
              {isPdfLoading ? <ApiSpinner /> : null}
            </BrandButton>
            <a className="link" href={`mailto:${habeebEmail}`}>Contact the agency</a>
          </div>
          <p className={styles.credit}>Electronic press kit prepared by Night Method Agency.</p>
        </div>
      </div>
      <div className={styles.bookingPhoto}>
        <img
          src="/images/habeeb-headphones-retouched.webp"
          srcSet="/images/habeeb-headphones-retouched-800.webp 800w, /images/habeeb-headphones-retouched.webp 1024w"
          sizes="(max-width: 760px) 100vw, max(42vw, 67vh)"
          alt="Retouched portrait of Habeeb with headphones around his neck"
          width={1024}
          height={1536}
          loading="lazy"
        />
      </div>
    </section>
  )
}
