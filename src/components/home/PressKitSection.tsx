import { useState, type MouseEvent } from 'react'
import { habeebPdfHref } from '../../config'
import { openHabeebPdf } from '../../services/habeebPdf'
import { BrandButton } from '../shared/BrandButton'
import { ReframePhoto } from '../shared/ReframePhoto'
import styles from './HomeSections.module.css'

export function PressKitSection() {
  const [isPdfLoading, setIsPdfLoading] = useState(false)
  const handlePdfClick = (event: MouseEvent<HTMLAnchorElement>) => {
    openHabeebPdf(event, setIsPdfLoading)
  }

  return (
    <section id="press-kit" data-signature data-own className={styles.pressKit}>
      <div className={`wrap ${styles.pressKitCopy}`}>
        <h2 className="title-l">Habeeb’s press kit.</h2>
        <div className={styles.actions}>
          <BrandButton href="/habeeb">Open the press kit</BrandButton>
          <BrandButton variant="secondary" href={habeebPdfHref} onClick={handlePdfClick} target="_blank" rel="noreferrer" aria-busy={isPdfLoading}>
            {isPdfLoading ? 'Preparing PDF' : 'Download press kit'}
          </BrandButton>
        </div>
      </div>
      <ReframePhoto
        src="/images/habeeb-live-retouched.webp"
        srcSet="/images/habeeb-live-retouched-800.webp 800w, /images/habeeb-live-retouched.webp 1536w"
        sizes="max(100vw, 150vh)"
        width={1536}
        height={1024}
        alt="Habeeb at the decks in a Dallas jersey"
      />
    </section>
  )
}
