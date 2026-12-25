import { habeebPressQuotes } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

const [leadQuote, ...otherQuotes] = habeebPressQuotes
const quoteLanguages: Record<string, string> = { Extravafrench: 'fr', 'Beat For Beat': 'pt', Grauu: 'tr' }

export function PressSection() {
  return (
    <section id="press" className={styles.press}>
      <div className={`wrap ${styles.pressIntro}`}>
        <h2 className="title-l" data-arrive="rise">In the press.</h2>
        <p>
          Selected coverage of <cite>Blocked</cite>, <cite>Stick Together</cite>, and <cite>Money on My Mind</cite>.
        </p>
      </div>
      <div className={styles.leadPress} data-drift>
        <div className={styles.leadPhoto} data-arrive="open">
          <img
            src="/images/street-portrait.webp"
            srcSet="/images/street-portrait-800.webp 800w, /images/street-portrait.webp 2400w"
            sizes="max(107vw, 163vh)"
            width={2400}
            height={1731}
            alt="NY Vice crowd seen from behind a booth"
            loading="lazy"
          />
        </div>
        <figure className={styles.leadQuote}>
          <blockquote data-arrive="settle">“{leadQuote.quote}”</blockquote>
          <figcaption>
            <a className="link lede" href={leadQuote.href} rel="noreferrer" target="_blank">{leadQuote.publication}</a>
          </figcaption>
        </figure>
      </div>
      <div className={`wrap ${styles.quotes}`}>
        {otherQuotes.map((item) => (
          <figure className={styles.quote} key={item.publication} data-arrive="settle">
            <blockquote lang={quoteLanguages[item.publication]}>“{item.quote}”</blockquote>
            {item.translation ? <p className={styles.translation}>English: {item.translation}</p> : null}
            <figcaption>
              <a className="link lede" href={item.href} rel="noreferrer" target="_blank">{item.publication}</a>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
