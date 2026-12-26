import { useState, type CSSProperties, type TransitionEvent } from 'react'
import styles from './HabeebSections.module.css'

export function RollingNumber({ value }: { value: string }) {
  const [isSettled, setIsSettled] = useState(false)
  if (isSettled) return value

  const handleTransitionEnd = ({ currentTarget, target }: TransitionEvent<HTMLSpanElement>) => {
    if (currentTarget.lastElementChild?.contains(target as Node)) setIsSettled(true)
  }

  return (
    <span className={styles.odometer}>
      <span className={styles.odometerValue}>{value}</span>
      <span className={styles.reel} aria-hidden="true" onTransitionEnd={handleTransitionEnd}>
        {[...value].map((character, place) => /\d/.test(character) ? (
          <span className={styles.digit} style={{ '--digit': character, '--place': place } as CSSProperties} key={place}>
            <span className={styles.strip} />
          </span>
        ) : <span className={styles.separator} data-character={character} key={place} />)}
      </span>
    </span>
  )
}
