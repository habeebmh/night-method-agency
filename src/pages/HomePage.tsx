import { useRef } from 'react'
import { domain } from '../config'
import { BookingsSection } from '../components/home/BookingsSection'
import { ContactSection } from '../components/home/ContactSection'
import { HomeHero } from '../components/home/HomeHero'
import { LabelsSection } from '../components/home/LabelsSection'
import { StatementSection } from '../components/home/StatementSection'
import { useArrivals } from '../components/home/useArrivals'
import { Footer } from '../components/layout/Footer'
import { SiteHeader } from '../components/layout/SiteHeader'
import styles from '../components/layout/Layout.module.css'

export function HomePage() {
  const main = useRef<HTMLElement>(null)
  useArrivals(main)
  return (
    <div className={styles.siteShell}>
      <SiteHeader />
      <main ref={main}>
        <HomeHero />
        <StatementSection />
        <BookingsSection />
        <LabelsSection />
        <ContactSection />
      </main>
      <Footer left="Night Method Agency" right={domain} />
    </div>
  )
}
