import { RadioTower } from 'lucide-react'
import { Link } from 'react-router-dom'
import { MobileMenu } from './MobileMenu'
import styles from './Layout.module.css'

const links = [
  { label: 'Services', href: '/#services' },
  { label: 'Artists', href: '/#roster' },
  { label: 'Habeeb', href: '/habeeb' },
  { label: 'Contact', href: '/#contact' },
]

export function SiteHeader() {
  return (
    <header className={`${styles.header} nav`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav className={styles.nav} aria-label="Main navigation">
        <Link className={styles.brand} to="/">
          <span className={styles.brandMark}><RadioTower size={17} aria-hidden="true" /></span>
          Night Method
        </Link>
        <div className={styles.navLinks}>{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</div>
        <MobileMenu links={links} />
      </nav>
    </header>
  )
}
