import { Suspense } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { habeebLinks, habeebSounds } from '../../data/habeeb'
import { AudienceStatsLoading, LiveAudienceStats } from './AudienceStats'
import styles from './HabeebSections.module.css'

const listeningPlatforms = new Set(['SoundCloud', 'Spotify', 'Apple Music', 'YouTube'])
const musicLinks = [
  ...habeebLinks.filter(link => listeningPlatforms.has(link.label)),
  ...habeebLinks.filter(link => !listeningPlatforms.has(link.label)),
]

export function SoundSection() {
  return (
    <section id="music" className={`${styles.section} ${styles.musicSection}`}>
      <div className={`wrap ${styles.musicWrap}`}>
        <h2 data-moment="word-highlight" className={styles.sectionTitle}>Music with feeling.</h2>
        <div className={styles.musicLinks}>
          <h3>Listen &amp; follow</h3>
          <ul>
            {musicLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  <span>{link.label}</span>
                  <ArrowUpRight aria-hidden="true" size={22} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.musicContext}>
          <ul className={styles.soundList}>
            {habeebSounds.map((sound) => <li key={sound}>{sound}</li>)}
          </ul>
          <div className={styles.audience}>
            <h3>Audience</h3>
            <Suspense fallback={<AudienceStatsLoading />}>
              <LiveAudienceStats />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  )
}
