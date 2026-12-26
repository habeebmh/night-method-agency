import { clsx } from 'clsx'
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
      <h2 className={styles.bookingTitle}>
        <span className={styles.line}>Book</span>{' '}
        <span className={styles.line}>Habeeb.</span>
      </h2>
      <div className={clsx(styles.object, styles.bookingFigure)}>
        <div className={styles.face} />
        <img
          className={styles.bookingCutout}
          src="/images/habeeb-headphones-cutout.webp"
          srcSet="/images/habeeb-headphones-cutout-800.webp 800w, /images/habeeb-headphones-cutout.webp 1024w"
          sizes="(max-width: 760px) 94vw, 42vw"
          alt="Retouched portrait of Habeeb with headphones around his neck"
          width={1024}
          height={1536}
          loading="lazy"
        />
        <img
          className={styles.bookingLogo}
          src="/images/habeeb-logo-black-border.webp"
          srcSet="/images/habeeb-logo-black-border-800.webp 800w, /images/habeeb-logo-black-border.webp 1600w"
          sizes="(max-width: 760px) 60vw, 26vw"
          alt=""
          width={1600}
          height={705}
          loading="lazy"
        />
      </div>
      <div className={styles.bookingDetails}>
        <p className="lede">Bookings, press, and management inquiries.</p>
        <p>For routing, press materials, performance context, or direct artist inquiries, contact Night Method Agency.</p>
        <div className={styles.actions}>
          <BrandButton className={clsx(styles.action, styles.emailAction)} href={`mailto:${habeebEmail}`}>Email Night Method</BrandButton>
          <BrandButton className={clsx(styles.action, styles.plainAction)} variant="secondary" href={habeebPdfHref} onClick={onPdfClick} target="_blank" rel="noreferrer" aria-busy={isPdfLoading}>
            {isPdfLoading ? 'Preparing PDF' : 'Download press kit'}
            {isPdfLoading ? <ApiSpinner /> : null}
          </BrandButton>
          <a className="link" href={`mailto:${habeebEmail}`}>Contact the agency</a>
        </div>
        <p className={styles.credit}>Electronic press kit prepared by Night Method Agency.</p>
      </div>
    </section>
  )
}
