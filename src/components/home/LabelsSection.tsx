import styles from './HomeSections.module.css'

export function LabelsSection() {
  return (
    <section id="labels" className={styles.labels}>
      <div className={styles.peak} data-arrive="">
        <img
          src="/images/duo.webp"
          width={1599}
          height={2400}
          srcSet="/images/duo-800.webp 800w, /images/duo.webp 1599w"
          sizes="(max-width: 760px) 100vw, 55vw"
          alt="A dark room lit green and blue, a bottle and a neon sign held up over the crowd"
          loading="lazy"
        />
      </div>
      <h2 className={styles.labelsTitle}>Labels and press.</h2>
      <div className={styles.labelsText}>
        <div>
          <h3 className="title-m">Releases</h3>
          <p className="lede">
            Signing, remix and collaboration ideas are welcome. Send a link to the music and a line
            about what you hear in it.
          </p>
        </div>
        <div>
          <h3 className="title-m">Press</h3>
          <p className="lede">
            Interviews, premieres and features. Ask and we'll send the press kit, photos and music.
          </p>
        </div>
      </div>
    </section>
  )
}
