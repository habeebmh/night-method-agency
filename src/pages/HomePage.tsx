import { domain } from '../config'
import { BookingsSection } from '../components/home/BookingsSection'
import { ContactSection } from '../components/home/ContactSection'
import { HomeHero } from '../components/home/HomeHero'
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
        <BookingsSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer left="Night Method Agency" right={domain} />
    </div>
  )
}
