import { habeebLinks, habeebSounds } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

const listeningPlatforms = new Set(['SoundCloud', 'Spotify', 'Apple Music', 'YouTube'])
const musicLinks = [
  ...habeebLinks.filter(link => listeningPlatforms.has(link.label)),
  ...habeebLinks.filter(link => !listeningPlatforms.has(link.label) && link.label !== 'Media Photos'),
]

export function SoundSection() {
  return (
    <section id="music" className={`on-paper ${styles.sound}`}>
      <div className={`wrap ${styles.soundGrid}`}>
        <h2 className={`title-l ${styles.soundTitle}`}>Music with feeling.</h2>
        <ul className={`lede ${styles.soundList}`}>
          {habeebSounds.map((sound) => <li key={sound}>{sound}</li>)}
        </ul>
        <div className={styles.listen}>
          <h3 className={styles.listenTitle}>Listen &amp; follow</h3>
          <ul className="title-l">
            {musicLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
