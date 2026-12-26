import { Suspense } from 'react'
import { AudienceStatsLoading, LiveAudienceStats } from './AudienceStats'
import styles from './HabeebSections.module.css'

export function AudienceSection() {
  return (
    <section id="audience" className={styles.audience}>
      <h2 className="title-l">Audience</h2>
      <div data-arrive="" data-arrive-late>
        <Suspense fallback={<AudienceStatsLoading />}>
          <LiveAudienceStats />
        </Suspense>
      </div>
    </section>
  )
}
