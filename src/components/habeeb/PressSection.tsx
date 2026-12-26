import { clsx } from 'clsx'
import { habeebPressQuotes } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

const [leadQuote, ...otherQuotes] = habeebPressQuotes
const quoteLanguages: Record<string, string> = { Extravafrench: 'fr', 'Beat For Beat': 'pt', Grauu: 'tr' }

export function PressSection() {
  return (
    <section id="press" className={styles.press}>
      <div className={styles.pressIntro}>
        <h2 className="title-l">In the press.</h2>
        <p>
          Selected coverage of <cite>Blocked</cite>, <cite>Stick Together</cite>, and <cite>Money on My Mind</cite>.
        </p>
      </div>
      <div className={styles.wall}>
        <div className={clsx(styles.object, styles.leadPhoto)}>
          <div className={styles.face} data-stamp>
            <img
              src="/images/street-portrait.webp"
              srcSet="/images/street-portrait-800.webp 800w, /images/street-portrait.webp 2400w"
              sizes="(max-width: 760px) 94vw, 54vw"
              width={2400}
              height={1731}
              alt="NY Vice crowd seen from behind a booth"
              loading="lazy"
            />
          </div>
        </div>
        <figure className={clsx(styles.object, styles.quote, styles.leadQuote)}>
          <div className={styles.face} data-stamp>
            <blockquote>“{leadQuote.quote}”</blockquote>
            <figcaption>
              <a className="link lede" href={leadQuote.href} rel="noreferrer" target="_blank">{leadQuote.publication}</a>
            </figcaption>
          </div>
        </figure>
        {otherQuotes.map((item) => (
          <figure className={clsx(styles.object, styles.quote)} key={item.publication}>
            <div className={styles.face} data-stamp>
              <blockquote lang={quoteLanguages[item.publication]}>“{item.quote}”</blockquote>
              {item.translation ? <p className={styles.translation}>English: {item.translation}</p> : null}
              <figcaption>
                <a className="link lede" href={item.href} rel="noreferrer" target="_blank">{item.publication}</a>
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
    </section>
  )
}
