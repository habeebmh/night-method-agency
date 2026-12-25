import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { HabeebEpkPage } from './pages/HabeebEpkPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const isEpk = pathname === '/habeeb'
    const isNotFound = !isEpk && pathname !== '/'
    const title = isEpk ? 'Habeeb: electronic artist & DJ | Night Method' : isNotFound ? 'Page not found | Night Method' : 'Night Method: artist management for independent artists'
    const description = isEpk
      ? 'Habeeb is an independent electronic artist and DJ from Dallas, Texas. Music, biography, audience, press and booking contacts.'
      : 'Night Method is an artist management office supporting independent artists and producers with development, release campaigns and live strategy.'
    document.title = title
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.setAttribute('content', `https://nightmethodagency.com/images/${isEpk ? 'habeeb-headphones-retouched' : 'stage'}.webp`)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!isNotFound) {
      canonical?.setAttribute('href', `https://nightmethodagency.com${isEpk ? '/habeeb' : '/'}`)
      return
    }
    canonical?.removeAttribute('href')
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.append(robots)
    return () => robots.remove()
  }, [pathname])

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/habeeb" element={<HabeebEpkPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
}

export default App
