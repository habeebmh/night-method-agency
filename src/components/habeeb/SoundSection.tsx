import { habeebLinks, habeebSounds } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

const listeningPlatforms = new Set(['SoundCloud', 'Spotify', 'Apple Music', 'YouTube'])
const musicLinks = [
  ...habeebLinks.filter(link => listeningPlatforms.has(link.label)),
  ...habeebLinks.filter(link => !listeningPlatforms.has(link.label) && link.label !== 'Media Photos'),
]

export function SoundSection() {
  return (
    <section id="music" className={styles.sound}>
      <div className={styles.soundIntro}>
        <h2 className={styles.soundTitle}>Music with feeling.</h2>
        <ul className={styles.soundList}>
          {habeebSounds.map((sound) => <li key={sound}>{sound}</li>)}
        </ul>
      </div>
      <div className={styles.listen}>
        <h3 className="title-m">Listen &amp; follow</h3>
        <ul className={styles.platforms}>
          {musicLinks.map((link) => (
            <li key={link.label}>
              <a className={styles.object} href={link.href} target="_blank" rel="noreferrer"><span className={styles.face} data-stamp>{link.label}</span></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
