import { habeebPressQuotes } from '../../data/habeeb'
import styles from './HabeebSections.module.css'

const [leadQuote, ...otherQuotes] = habeebPressQuotes
const quoteLanguages: Record<string, string> = { Extravafrench: 'fr', 'Beat For Beat': 'pt', Grauu: 'tr' }

export function PressSection() {
  return (
    <section id="press" className={`wrap ${styles.press}`}>
      <div className={styles.pressIntro}>
        <h2 className="title-m">In the press.</h2>
        <p>
          Selected coverage of <cite>Blocked</cite>, <cite>Stick Together</cite>, and <cite>Money on My Mind</cite>.
        </p>
      </div>
      <figure className={styles.leadQuote}>
        <blockquote className="title-l">“{leadQuote.quote}”</blockquote>
        <figcaption>
          <a className="link lede" href={leadQuote.href} rel="noreferrer" target="_blank">{leadQuote.publication}</a>
        </figcaption>
      </figure>
      {otherQuotes.map((item) => (
        <figure className={styles.quote} key={item.publication}>
          <figcaption>
            <a className="link title-m" href={item.href} rel="noreferrer" target="_blank">{item.publication}</a>
          </figcaption>
          <div>
            <blockquote className="lede" lang={quoteLanguages[item.publication]}>“{item.quote}”</blockquote>
            {item.translation ? <p className={styles.translation}>English: {item.translation}</p> : null}
          </div>
        </figure>
      ))}
    </section>
  )
}
