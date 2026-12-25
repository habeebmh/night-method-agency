import { developmentPanel } from '../../data/home'
import styles from './HomeSections.module.css'

export function ImageSegment() {
  const { src, width, height, alt, title, copy, meta } = developmentPanel

  return (
    <section className={`on-paper ${styles.development}`}>
      <div className={styles.developmentCopy}>
        <h2 className="title-l">{title}</h2>
        <div className={styles.developmentText}>
          <p className="lede">{copy}</p>
          <ul>{meta.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
      <div className={styles.developmentPhoto}>
        <img
          src={src}
          width={width}
          height={height}
          srcSet={`${src.replace('.webp', '-800.webp')} 800w, ${src} ${width}w`}
          sizes="(max-width: 760px) 100vw, 50vw"
          alt={alt}
          loading="lazy"
        />
      </div>
    </section>
  )
}
