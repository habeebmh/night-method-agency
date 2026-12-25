import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { HabeebEpkPage } from './pages/HabeebEpkPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    const main = document.querySelector('main')
    if (!main) return
    let disposed = false
    let unmount: (() => void) | undefined
    Object.assign(window, { __momentsManual: true })
    const motionPath = '/assets/taste/motion/motion.js'
    const momentsPath = '/assets/taste/moments/moments.js'
    void Promise.all([import(/* @vite-ignore */ motionPath), import(/* @vite-ignore */ momentsPath)])
      .then(async ([motion, moments]) => {
        if (disposed) return
        motion.refresh()
        unmount = () => moments.unmountAll(main)
        await moments.mountAll(main)
        if (disposed) unmount()
      })
      .catch(() => { /* The page remains readable if optional motion cannot load. */ })
    return () => { disposed = true; unmount?.() }
  }, [pathname])
  useEffect(() => {
    const isEpk = pathname === '/habeeb'
    const title = isEpk ? 'Habeeb: electronic artist & DJ | Night Method' : 'Night Method: artist management for independent artists'
    const description = isEpk
      ? 'Habeeb is an independent electronic artist and DJ from Dallas, Texas. Music, biography, audience, press and booking contacts.'
      : 'Night Method is an artist management office supporting independent artists and producers with development, release campaigns and live strategy.'
    document.title = title
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.setAttribute('content', `https://nightmethodagency.com/images/${isEpk ? 'habeeb-headphones-retouched' : 'stage'}.webp`)
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', `https://nightmethodagency.com${isEpk ? '/habeeb' : '/'}`)
  }, [pathname])

  return <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/habeeb" element={<HabeebEpkPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
}

export default App
