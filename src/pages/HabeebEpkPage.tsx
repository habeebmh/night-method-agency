import { useRef, useState, type MouseEvent } from 'react'
import { AudienceSection } from '../components/habeeb/AudienceSection'
import { BioSection } from '../components/habeeb/BioSection'
import { EpkContactSection } from '../components/habeeb/EpkContactSection'
import { HabeebHero } from '../components/habeeb/HabeebHero'
import styles from '../components/habeeb/HabeebSections.module.css'
import { PhotosSection } from '../components/habeeb/PhotosSection'
import { PressSection } from '../components/habeeb/PressSection'
import { SnapshotSection } from '../components/habeeb/SnapshotSection'
import { SoundSection } from '../components/habeeb/SoundSection'
import { useEpkMotion } from '../components/habeeb/useEpkMotion'
import { EpkHeader } from '../components/layout/EpkHeader'
import { Footer } from '../components/layout/Footer'
import { openHabeebPdf } from '../services/habeebPdf'

export function HabeebEpkPage() {
  const page = useRef<HTMLElement>(null)
  useEpkMotion(page)
  const [isPdfLoading, setIsPdfLoading] = useState(false)
  const handleHabeebPdfClick = (event: MouseEvent<HTMLAnchorElement>) => {
    openHabeebPdf(event, setIsPdfLoading)
  }

  return (
    <div className={`on-paper ${styles.sheet}`}>
      <EpkHeader isPdfLoading={isPdfLoading} onPdfClick={handleHabeebPdfClick} />
      <main ref={page}>
        <HabeebHero />
        <AudienceSection />
        <SoundSection />
        <SnapshotSection />
        <BioSection />
        <PressSection />
        <PhotosSection />
        <EpkContactSection isPdfLoading={isPdfLoading} onPdfClick={handleHabeebPdfClick} />
      </main>
      <Footer left="Habeeb EPK" right="Night Method Agency" />
    </div>
  )
}
