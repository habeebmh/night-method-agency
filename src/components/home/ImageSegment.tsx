import type { ImagePanel } from '../../data/home'
import styles from './HomeSections.module.css'

type ImageSegmentProps = {
  panels: readonly ImagePanel[]
}

export function ImageSegment({ panels }: ImageSegmentProps) {
  return (
    <section className={styles.work}>
      <div className={`wrap ${styles.sectionWrap}`}>
        <h2 data-moment="word-highlight" className={styles.sectionTitle}>Artist development and live strategy.</h2>
        <div className={styles.workGrid}>
          {panels.map((panel, index) => (
            <article className={styles.workArticle} key={panel.title}>
              <h3>{panel.title}</h3>
              <p
                className={styles.workCopy}
                data-moment={index === 0 ? 'word-highlight' : undefined}
              >
                {panel.copy}
              </p>
              <ul className={styles.inlineList} aria-label={`${panel.eyebrow} services`}>
                {panel.meta.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div data-scroll-photo className={styles.workImage}>
                <img
                  src={panel.src}
                  width={panel.width}
                  height={panel.height}
                  srcSet={`${panel.src.replace('.webp', '-800.webp')} 800w`}
                  sizes="(max-width: 639px) calc(100vw - 48px), 45vw"
                  alt={panel.alt}
                  loading="lazy"
                  data-source="client"
                  data-subject="live performance"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
