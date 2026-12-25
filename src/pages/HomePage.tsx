import { domain } from '../config'
import { BriefSection } from '../components/home/BriefSection'
import { ContactSection } from '../components/home/ContactSection'
import { HomeHero } from '../components/home/HomeHero'
import { ImageSegment } from '../components/home/ImageSegment'
import { PressKitSection } from '../components/home/PressKitSection'
import { PrivateWorkSection } from '../components/home/PrivateWorkSection'
import { RosterSection } from '../components/home/RosterSection'
import { ServicesSection } from '../components/home/ServicesSection'
import { Footer } from '../components/layout/Footer'
import { SiteHeader } from '../components/layout/SiteHeader'
import styles from '../components/layout/Layout.module.css'

export function HomePage() {
  return (
    <div className={styles.siteShell}>
      <SiteHeader />
      <main>
        <HomeHero />
        <RosterSection />
        <PressKitSection />
        <ImageSegment />
        <ServicesSection />
        <PrivateWorkSection />
        <BriefSection />
        <ContactSection />
      </main>
      <Footer left="Night Method Agency" right={domain} />
    </div>
  )
}
