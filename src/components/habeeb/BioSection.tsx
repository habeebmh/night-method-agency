import { habeebBio } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

export function BioSection() {
  return (
    <section id="bio" className={`${styles.section} ${styles.bioSection}`}>
      <div className={`wrap ${styles.bioFirst}`}>
        <h2 data-moment="word-highlight" className={styles.sectionTitle}>An independent sound.</h2>
        <div data-scroll-photo className={styles.bioPortrait}>
          <img
            src="/images/habeeb-portrait-retouched.webp"
            srcSet="/images/habeeb-portrait-retouched-800.webp 800w, /images/habeeb-portrait-retouched.webp 1024w"
            sizes="(max-width: 639px) min(calc(100vw - 48px), 416px), (max-width: 767px) min(calc(100vw - 96px), 416px), clamp(256px, 34vw, 416px)"
            alt="Studio portrait of Habeeb in a black shirt"
            width={1024}
            height={1536}
            loading="lazy"
          />
        </div>
        <div className={styles.bioCopy}>
          {habeebBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  )
}
