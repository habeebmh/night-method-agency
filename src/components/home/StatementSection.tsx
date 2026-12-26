import styles from './HomeSections.module.css'

export function StatementSection() {
  return (
    <section className={styles.statement}>
      <div className={styles.booth}>
        <img
          src="/images/street-portrait.webp"
          width={2400}
          height={1731}
          srcSet="/images/street-portrait-800.webp 800w, /images/street-portrait.webp 2400w"
          sizes="(max-width: 760px) 170vw, 110vw"
          alt="A DJ seen from behind at the decks, arms out to a crowd under purple beams"
          loading="lazy"
        />
      </div>
      <p className={styles.statementText}>
        <span data-arrive="">A good night is built on purpose.</span>{' '}
        <span data-arrive="">The right room, the right hour, a set that goes somewhere.</span>{' '}
        <span data-arrive="">That is the part we work on.</span>
      </p>
    </section>
  )
}
