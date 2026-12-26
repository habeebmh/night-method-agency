import { clsx } from 'clsx'
import type { AnchorHTMLAttributes, ReactNode } from 'react'
import styles from './BrandButton.module.css'

type BrandButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode
  variant?: 'primary' | 'secondary'
}

export function BrandButton({ children, className, variant = 'primary', ...props }: BrandButtonProps) {
  return (
    <a className={clsx('btn', styles.button, variant === 'secondary' && styles.secondary, className)} {...props}>
      {children}
    </a>
  )
}
