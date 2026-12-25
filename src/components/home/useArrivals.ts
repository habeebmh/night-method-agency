import { useEffect, type RefObject } from 'react'

export function useArrivals(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!root.current || !('IntersectionObserver' in window)) return
    const targets = [...root.current.querySelectorAll<HTMLElement>('[data-arrive]')]
      .filter((target) => target.getBoundingClientRect().top > window.innerHeight)
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue
        entry.target.setAttribute('data-arrive', 'in')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -12% 0px' })
    for (const target of targets) {
      target.setAttribute('data-arrive', 'waiting')
      observer.observe(target)
    }
    return () => {
      observer.disconnect()
      for (const target of targets) target.setAttribute('data-arrive', '')
    }
  }, [root])
}
