import { domain } from '../config'
import { Footer } from '../components/layout/Footer'
import { SiteHeader } from '../components/layout/SiteHeader'
import { BrandButton } from '../components/shared/BrandButton'
import styles from '../components/layout/Layout.module.css'

export function NotFoundPage() {
  return (
    <div className={styles.siteShell}>
      <SiteHeader />
      <main className={styles.notFound}>
        <h1 className="title-xl" id="main-content" tabIndex={-1}>Page not found.</h1>
        <p>This address doesn’t lead to a page. Find the agency or explore Habeeb’s music.</p>
        <BrandButton href="/">Return to the agency</BrandButton>
      </main>
      <Footer left="Night Method Agency" right={domain} />
    </div>
  )
}
