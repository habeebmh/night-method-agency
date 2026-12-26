import { useLayoutEffect, type RefObject } from 'react'

const heroImageDeadline = 1200
const mostlyVisible = 0.4

export function useEpkMotion(page: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    if (!page.current) return

    const stage = page.current.querySelector<HTMLElement>('[data-overture]')
    const openHero = () => stage?.setAttribute('data-overture', 'in')
    stage?.setAttribute('data-overture', 'waiting')
    const deadline = window.setTimeout(openHero, heroImageDeadline)
    const heroImages = [...(stage?.querySelectorAll('img') ?? [])]
    void Promise.allSettled(heroImages.map((image) => image.decode())).then(openHero)

    const targets = page.current.querySelectorAll<HTMLElement>('[data-arrive]')
    // Targets are only held back from inside the callback, so a missing or silent observer leaves them visible.
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          let turn = 0
          for (const { boundingClientRect, intersectionRatio, isIntersecting, target } of entries) {
            const isTooEarly = target.hasAttribute('data-arrive-late') && intersectionRatio < mostlyVisible - 0.01
            if (!isIntersecting || isTooEarly) {
              target.setAttribute('data-arrive', 'waiting')
              continue
            }
            observer?.unobserve(target)
            if (boundingClientRect.bottom > 0) (target as HTMLElement).style.setProperty('--turn', String(turn++))
            target.setAttribute('data-arrive', 'in')
          }
        }, { rootMargin: '100000px 0px -12% 0px', threshold: [0, mostlyVisible] })
      : null
    targets.forEach((target) => observer?.observe(target))

    return () => {
      window.clearTimeout(deadline)
      observer?.disconnect()
      targets.forEach((target) => target.setAttribute('data-arrive', ''))
    }
  }, [page])
}
