import { clsx } from 'clsx'
import { Download } from 'lucide-react'
import { useEffect, useState, type MouseEventHandler } from 'react'
import { Link } from 'react-router-dom'
import { habeebPdfHref } from '../../config'
import { ApiSpinner } from '../shared/ApiSpinner'
import { BrandButton } from '../shared/BrandButton'
import epkStyles from './EpkHeader.module.css'
import styles from './Layout.module.css'

type EpkHeaderProps = {
  isPdfLoading: boolean
  onPdfClick: MouseEventHandler<HTMLAnchorElement>
}

export function EpkHeader({ isPdfLoading, onPdfClick }: EpkHeaderProps) {
  const [isOverHero, setIsOverHero] = useState(false)

  useEffect(() => {
    const sync = () => setIsOverHero(window.scrollY < 40)
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    return () => window.removeEventListener('scroll', sync)
  }, [])

  return (
    <header className={clsx(styles.header, epkStyles.header, isOverHero && epkStyles.overHero)}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav className={styles.nav} aria-label="Artist navigation">
        <Link className={styles.brand} to="/">Night Method</Link>
        <div className={clsx(styles.navAction, epkStyles.actions)}>
          <BrandButton href="#contact">Book Habeeb</BrandButton>
          <BrandButton variant="secondary" href={habeebPdfHref} onClick={onPdfClick} target="_blank" rel="noreferrer" aria-label={isPdfLoading ? 'Preparing press kit PDF' : 'Download press kit PDF'} aria-busy={isPdfLoading}>
            {isPdfLoading ? <ApiSpinner /> : <Download size={16} aria-hidden="true" />}<span>PDF</span>
          </BrandButton>
        </div>
      </nav>
    </header>
  )
}
