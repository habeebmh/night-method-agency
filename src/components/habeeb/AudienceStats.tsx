import { clsx } from 'clsx'
import { useEffect, useState } from 'react'
import {
  audienceStatItems,
  fallbackAudienceStats,
  formatAudienceTimestamp,
  isAudienceStatsStale,
  type AudienceStats,
  type CachedAudienceStats,
} from '../../audienceStats.js'
import {
  getAudienceStatsSnapshot,
  refreshAndCacheAudienceStats,
} from '../../services/audienceStatsClient'
import { ApiSpinner } from '../shared/ApiSpinner'
import { RollingNumber } from './RollingNumber'
import styles from './HabeebSections.module.css'

export function LiveAudienceStats() {
  const initialCache = getAudienceStatsSnapshot()
  const [cache, setCache] = useState<CachedAudienceStats>(initialCache)
  const [isRefreshing, setIsRefreshing] = useState(() =>
    isAudienceStatsStale(initialCache.updatedAt, initialCache.expiresAt),
  )

  useEffect(() => {
    if (!isAudienceStatsStale(cache.updatedAt, cache.expiresAt)) {
      return
    }

    let isMounted = true

    refreshAndCacheAudienceStats(cache.stats)
      .then((freshCache) => {
        if (isMounted) {
          setCache(freshCache)
        }
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) {
          setIsRefreshing(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [cache.updatedAt, cache.expiresAt, cache.stats])

  return (
    <AudienceStatsGrid
      isLive
      stats={cache.stats}
      status={isRefreshing ? 'Updating...' : cache.updatedAt ? `Last updated on ${formatAudienceTimestamp(cache.updatedAt)}` : ''}
      showSpinner={isRefreshing}
    />
  )
}

export function AudienceStatsLoading() {
  return (
    <AudienceStatsGrid
      stats={fallbackAudienceStats}
      status="Updating..."
      showSpinner
    />
  )
}

function AudienceStatsGrid({
  isLive = false,
  stats,
  status,
  showSpinner = false,
}: {
  isLive?: boolean
  stats: AudienceStats
  status: string
  showSpinner?: boolean
}) {
  return (
    <div>
      <div className={clsx(styles.object, styles.board)}>
        <dl className={clsx(styles.face, styles.statsGrid, isLive && styles.liveStats)}>
          {audienceStatItems(stats).map((stat, index) => (
            <div className={styles.stat} key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{isLive && index === 0 ? <RollingNumber value={stat.value} /> : stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.statsStatus} role="status">
        {showSpinner && <ApiSpinner />}
        <p>{status}</p>
      </div>
    </div>
  )
}
