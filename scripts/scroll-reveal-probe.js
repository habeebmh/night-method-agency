// Taste consistency.mjs: --probe "$(cat scripts/scroll-reveal-probe.js)".
(async () => {
  const assert = (ok, message) => { if (!ok) throw new Error(message) }
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms))
  const frames = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  const settle = async () => { await frames(); await pause(200); await frames() }
  const original = { x: scrollX, y: scrollY }
  const go = async y => { scrollTo({ left: 0, top: y, behavior: 'instant' }); await settle() }
  const maxY = () => document.documentElement.scrollHeight - innerHeight
  const box = el => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, height: r.height } }
  const headings = [...document.querySelectorAll('h2[data-moment="word-highlight"]')]
  const photos = [...document.querySelectorAll('[data-scroll-photo]')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const nativeTimeline = CSS.supports('animation-timeline: view()')
  const result = { reduced, nativeTimeline, headings: headings.length, photos: photos.length, wordChecks: 0, photoChecks: 0 }
  try {
    assert(!document.querySelector('video'), 'No video should be present')
    assert(headings.length >= 2, 'Multiple heading word reveals required')
    assert(photos.length > 0, 'Below-fold photo reveals required')
    for (let tries = 0; tries < 30 && headings.some(h => !h.querySelector('.mo-w')); tries++) await pause(100)
    assert(headings.every(h => h.querySelector('.mo-w')), 'Heading moments must mount before testing')
    const staticPhoto = image => {
      const style = getComputedStyle(image)
      assert(Number(style.opacity) >= .999, 'Static photo must be fully opaque')
      assert(style.transform === 'none' || new DOMMatrixReadOnly(style.transform).isIdentity, 'Static photo must have no transform')
      assert(style.clipPath === 'none' || /^inset\(0(?:px|%)(?: 0(?:px|%)){0,3}\)$/.test(style.clipPath), 'Static photo must not be clipped')
      assert(style.animationName.split(',').every(name => name.trim() === 'none'), 'Static photo must have no animation')
    }
    if (reduced) {
      for (const heading of headings) {
        const color = getComputedStyle(heading).color
        for (const word of heading.querySelectorAll('.mo-w')) {
          const style = getComputedStyle(word)
          assert(style.color === color && Number(style.opacity) >= .999, 'Reduced-motion words must show their final color')
          assert(style.animationName === 'none', 'Reduced-motion words must not animate')
        }
        result.wordChecks++
      }
      for (const host of photos) {
        await go(box(host).top - innerHeight / 2)
        const image = host.querySelector(':scope > img')
        assert(image, 'Photo wrapper must contain a direct image')
        staticPhoto(image)
        result.photoChecks++
      }
      return result
    }

    const candidates = headings.map(el => ({ el, ...box(el) })).filter(({ top, height }) => top - innerHeight * .9 > 0 && top - innerHeight * .4 + height < maxY() - 20)
    assert(candidates.length >= 2, 'Need two headings with room to test both scroll directions')
    for (const { el, top, height } of candidates.slice(0, 2)) {
      const start = top - innerHeight * .9
      const end = top - innerHeight * .4 + height
      const values = []
      for (const y of [start, (start + end) / 2, end, start]) {
        await go(y)
        values.push(el.querySelectorAll('.mo-w.is-on').length)
      }
      assert(values[0] <= values[1] && values[1] <= values[2] && values[2] > values[0], `Words must progress with scrolling: ${values}`)
      assert(values[3] === values[0], `Words must reverse when scrolling back: ${values}`)
      result.wordChecks++
    }

    if (!nativeTimeline) {
      for (const host of photos) { staticPhoto(host.querySelector(':scope > img')); result.photoChecks++ }
      result.photoFallback = 'native view timelines unavailable; static photos checked'
      return result
    }
    const target = photos.map(el => ({ el, ...box(el) })).find(({ top, height }) => top - innerHeight > 0 && top - innerHeight + .45 * (innerHeight + height) < maxY() - 20)
    assert(target, 'Need a below-fold photo with room for its entire timeline')
    const image = target.el.querySelector(':scope > img')
    assert(image, 'Photo wrapper must contain a direct image')
    const start = target.top - innerHeight
    const range = .45 * (innerHeight + target.height)
    const samples = []
    for (const progress of [.05, .5, .95, .05]) {
      await go(start + range * progress)
      const style = getComputedStyle(image)
      samples.push({ opacity: Number(style.opacity), scale: style.transform === 'none' ? 1 : new DOMMatrixReadOnly(style.transform).a })
    }
    assert(samples[0].opacity <= samples[1].opacity && samples[1].opacity <= samples[2].opacity && samples[2].opacity - samples[0].opacity > .05, 'Photo opacity must progress with scrolling')
    assert(samples[0].scale >= samples[1].scale && samples[1].scale >= samples[2].scale && samples[0].scale - samples[2].scale > .005, 'Photo scale must settle with scrolling')
    assert(Math.abs(samples[3].opacity - samples[0].opacity) < .01 && Math.abs(samples[3].scale - samples[0].scale) < .002, 'Photo motion must reverse when scrolling back')
    assert(image.complete && image.naturalWidth > 0, 'Revealed photo must load')
    result.photoChecks++
    result.photoSamples = samples.map(s => ({ opacity: +s.opacity.toFixed(3), scale: +s.scale.toFixed(3) }))
    return result
  } finally {
    scrollTo({ left: original.x, top: original.y, behavior: 'instant' })
    await settle()
  }
})()
