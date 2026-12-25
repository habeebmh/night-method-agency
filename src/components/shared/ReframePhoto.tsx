import { useEffect, useRef } from 'react'
import styles from './ReframePhoto.module.css'

type ReframePhotoProps = {
  src: string
  srcSet: string
  sizes: string
  width: number
  height: number
  alt: string
}

const scaleAt = (progress: number) => {
  const t = Math.max(0, Math.min(1, progress))
  const eased = t * t * (3 - 2 * t)
  return 1 + 1.25 * (1 - eased) ** 2
}

export function ReframePhoto(props: ReframePhotoProps) {
  const track = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const trackElement = track.current
    const frameElement = frame.current
    if (!trackElement || !frameElement) return

    let request = 0
    const sync = () => {
      request = 0
      const rect = trackElement.getBoundingClientRect()
      const distance = rect.height - frameElement.offsetHeight
      const pinTop = parseFloat(getComputedStyle(frameElement).top) || 0
      const scale = distance > 1 ? scaleAt((pinTop - rect.top) / distance) : 1
      frameElement.style.setProperty('--reframe-scale', String(scale))
    }
    const schedule = () => {
      if (!request) request = requestAnimationFrame(sync)
    }

    sync()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('pageshow', schedule)
    return () => {
      cancelAnimationFrame(request)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('pageshow', schedule)
    }
  }, [])

  return (
    <div ref={track} className={styles.track}>
      <div ref={frame} className={styles.frame}>
        <img className={styles.image} {...props} loading="lazy" />
      </div>
    </div>
  )
}
