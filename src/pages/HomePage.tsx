import { domain } from '../config'
import { imagePanels } from '../data/home'
import { ContactSection } from '../components/home/ContactSection'
import { HomeHero } from '../components/home/HomeHero'
import { ImageSegment } from '../components/home/ImageSegment'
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
        <ImageSegment panels={imagePanels.slice(1, 2)} />
        <ServicesSection />
        <RosterSection />
        <ContactSection />
      </main>
      <Footer left="Night Method Agency" right={domain} />
    </div>
  )
}
