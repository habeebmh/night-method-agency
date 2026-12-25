import { Suspense } from 'react'
import { AudienceStatsLoading, LiveAudienceStats } from './AudienceStats'
import styles from './HabeebSections.module.css'

export function AudienceSection() {
  return (
    <section id="audience" className={`on-paper ${styles.audience}`}>
      <div className={`wrap ${styles.audienceGrid}`}>
        <h2 className="title-l" data-arrive="rise">Audience</h2>
        <Suspense fallback={<AudienceStatsLoading />}>
          <LiveAudienceStats />
        </Suspense>
      </div>
    </section>
  )
}
