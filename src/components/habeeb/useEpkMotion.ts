import { useEffect, type RefObject } from 'react'

const arrivals: Record<string, Keyframe[]> = {
  rise: [
    { transform: 'translateY(.55em)', clipPath: 'inset(-10% -5% 100% -5%)' },
    { transform: 'none', clipPath: 'inset(-10% -5% -20% -5%)' },
  ],
  settle: [
    { transform: 'translateY(32px)', opacity: 0 },
    { transform: 'none', opacity: 1 },
  ],
  open: [
    { clipPath: 'inset(14% 10% 14% 10%)' },
    { clipPath: 'inset(0)' },
  ],
}

export function useEpkMotion(page: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = page.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!root || reducedMotion.matches) return

    const drifting = [...root.querySelectorAll<HTMLElement>('[data-drift]')]
    const coarsePointer = window.matchMedia('(pointer: coarse)')
    let width = window.innerWidth
    let viewport = window.innerHeight
    let request = 0
    const syncDrift = () => {
      request = 0
      for (const element of drifting) {
        const { top, height } = element.getBoundingClientRect()
        const progress = (viewport - top) / (viewport + height)
        if (progress > -0.2 && progress < 1.2) element.style.setProperty('--p', progress.toFixed(4))
      }
    }
    const schedule = () => {
      if (!request) request = requestAnimationFrame(syncDrift)
    }

    // Safari resizes innerHeight as its toolbar collapses; reacting to that makes the photos jump mid-scroll.
    const remeasure = () => {
      if (coarsePointer.matches && window.innerWidth === width) return
      width = window.innerWidth
      viewport = window.innerHeight
      schedule()
    }

    const playing = new Set<Animation>()
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, boundingClientRect, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (boundingClientRect.top < window.innerHeight * 0.5) continue
        const kind = (target as HTMLElement).dataset.arrive ?? 'settle'
        const animation = target.animate(arrivals[kind], {
          duration: kind === 'open' ? 1300 : 900,
          delay: Number((target as HTMLElement).dataset.delay ?? 0),
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'backwards',
        })
        playing.add(animation)
        animation.onfinish = () => playing.delete(animation)
      }
    })

    const stop = () => {
      cancelAnimationFrame(request)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', remeasure)
      window.removeEventListener('pageshow', schedule)
      reducedMotion.removeEventListener('change', stop)
      playing.forEach((animation) => animation.cancel())
      drifting.forEach((element) => element.style.removeProperty('--p'))
    }

    syncDrift()
    root.querySelectorAll('[data-arrive]').forEach((element) => observer.observe(element))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', remeasure)
    window.addEventListener('pageshow', schedule)
    reducedMotion.addEventListener('change', stop)
    return stop
  }, [page])
}
