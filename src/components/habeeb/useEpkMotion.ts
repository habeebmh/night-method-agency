import { useEffect, type RefObject } from 'react'

export function useEpkMotion(page: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!page.current) return

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        target.toggleAttribute('data-stamped', true)
      }
    }, { rootMargin: '0px 0px -20% 0px' })

    page.current.querySelectorAll('[data-stamp]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [page])
}
