import { habeebBio } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

export function BioSection() {
  return (
    <section id="bio" className={styles.bio}>
      <div className={styles.bioCopy}>
        <h2 className="title-l">An independent sound.</h2>
        <div className={`lede ${styles.bioText}`}>
          {habeebBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
      <div className={styles.bioPhoto}>
        <img
          src="/images/habeeb-portrait-retouched.webp"
          srcSet="/images/habeeb-portrait-retouched-800.webp 800w, /images/habeeb-portrait-retouched.webp 1024w"
          sizes="(max-width: 760px) 100vw, max(50vw, 67vh)"
          alt="Studio portrait of Habeeb in a black shirt"
          width={1024}
          height={1536}
          loading="lazy"
        />
      </div>
    </section>
  )
}
