import { clsx } from 'clsx'
import { habeebBio } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

export function BioSection() {
  return (
    <section id="bio" className={styles.bio}>
      <h2 className={styles.bioTitle}>An independent sound.</h2>
      <div className={styles.bioText}>
        {habeebBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className={clsx(styles.object, styles.bioPhoto)} data-arrive="">
        <div className={styles.face}>
          <img
            src="/images/habeeb-portrait-retouched.webp"
            srcSet="/images/habeeb-portrait-retouched-800.webp 800w, /images/habeeb-portrait-retouched.webp 1024w"
            sizes="(max-width: 760px) 94vw, 38vw"
            alt="Studio portrait of Habeeb in a black shirt"
            width={1024}
            height={1536}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
