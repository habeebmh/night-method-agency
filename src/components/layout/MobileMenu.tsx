import { useRef } from 'react'
import styles from './Layout.module.css'

type MobileMenuProps = { links: { label: string; href: string }[] }

export function MobileMenu({ links }: MobileMenuProps) {
  const menu = useRef<HTMLDetailsElement>(null)
  return (
    <details ref={menu} className={styles.mobileMenu} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
    }} onKeyDown={(event) => {
      if (event.key === 'Escape' && menu.current) {
        menu.current.open = false
        menu.current.querySelector('summary')?.focus()
      }
    }}>
      <summary>
        <span className={styles.whenClosed}>Menu</span>
        <span className={styles.whenOpen}>Close</span>
      </summary>
      <div className={styles.mobileLinks}>
        {links.map(({ label, href }) => (
          <a key={href} href={href} onClick={() => { if (menu.current) menu.current.open = false }}>{label}</a>
        ))}
      </div>
    </details>
  )
}
