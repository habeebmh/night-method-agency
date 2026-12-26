import { habeebBio } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

export function BioSection() {
  return (
    <section id="bio" className={`on-paper ${styles.bio}`}>
      <div className={styles.bioCopy}>
        <h2 className={styles.bioTitle} data-arrive="rise">An independent sound.</h2>
        <div className={styles.bioText}>
          {habeebBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
      <div className={styles.bioPhoto} data-drift data-arrive="open">
        <img
          src="/images/habeeb-portrait-retouched.webp"
          srcSet="/images/habeeb-portrait-retouched-800.webp 800w, /images/habeeb-portrait-retouched.webp 1024w"
          sizes="(max-width: 760px) 100vw, 45vw"
          alt="Studio portrait of Habeeb in a black shirt"
          width={1024}
          height={1536}
          loading="lazy"
        />
      </div>
    </section>
  )
}
