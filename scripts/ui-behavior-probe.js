// Run with Taste Skill consistency.mjs --probe "$(cat scripts/ui-behavior-probe.js)".
(async () => {
  const assert = (condition, message) => { if (!condition) throw new Error(message) }
  const results = []
  const details = [...document.querySelectorAll('details')].find(el => getComputedStyle(el).display !== 'none')
  if (details) {
    const summary = details.querySelector('summary')
    const first = details.querySelector('a')
    summary.click()
    assert(details.open, 'Menu must open')
    first.focus()
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    assert(!details.open && document.activeElement === summary, 'Escape must close menu and restore focus')
    summary.click()
    first.focus()
    document.querySelector('#main-content').focus()
    assert(!details.open, 'Menu must close when keyboard focus leaves it')
    summary.click()
    const stopNavigation = event => event.preventDefault()
    first.addEventListener('click', stopNavigation, { once: true })
    first.click()
    assert(!details.open, 'Choosing a menu link must close menu')
    results.push('mobile menu: open, Escape, focus exit, selection')
  }
  const photos = [...document.querySelectorAll('main img')].filter(img => !img.src.includes('logo'))
  assert(new Set(photos.map(img => img.src)).size === photos.length, 'Each page must use each photo only once')
  if (document.querySelector('#bio')) {
    const hero = document.querySelector('main > section')
    const photo = hero.querySelector('img').getBoundingClientRect()
    const logo = hero.querySelector('h1').getBoundingClientRect()
    if (innerWidth < 768) {
      const booking = hero.querySelector('h1').parentElement.nextElementSibling.getBoundingClientRect()
      assert(photo.bottom <= booking.top + 1, 'Mobile centering bounds must exclude the booking panel')
    }
    assert(Math.abs((logo.left + logo.width / 2) - (photo.left + photo.width / 2)) < 2, 'Hero logo must be horizontally centered on photo')
    assert(Math.abs((logo.top + logo.height / 2) - (photo.top + photo.height / 2)) < 2, 'Hero logo must be vertically centered on photo')

    assert([...document.querySelectorAll('#bio p')].every(p => p.textContent.trim()), 'Biography must not reserve panels for missing paragraphs')
    assert(!document.querySelector('header details'), 'EPK header must not contain a menu')
    results.push('logo centered in visible photo, unique photos, biography content, and menu-free EPK header')
  }
  assert(document.querySelectorAll('h1').length === 1, 'One page heading required')
  assert(document.querySelector('a.skip-link')?.getAttribute('href') === '#main-content', 'Skip link target required')
  assert(document.documentElement.scrollWidth <= innerWidth + 1, 'No horizontal overflow')
  for (const link of document.querySelectorAll('a[href^="#"]')) {
    const id = link.getAttribute('href').slice(1)
    assert(id && document.getElementById(id), `Missing anchor: ${id}`)
  }
  assert(!document.querySelector('video'), 'No video should be present')
  results.push('photo-only presentation')
  const pdf = document.querySelector('a[href="/api/habeeb/epk-pdf"]')
  if (pdf) {
    const originalOpen = window.open
    let opened = ''
    window.open = () => ({ document: { write() {} }, location: { set href(value) { opened = value } } })
    try {
      pdf.click()
      for (let i = 0; i < 50 && !opened; i++) await new Promise(resolve => setTimeout(resolve, 100))
      assert(opened.startsWith('blob:'), 'PDF handler must deliver local fixture as a blob')
      URL.revokeObjectURL(opened)
      results.push('PDF download: fixture response delivered')
    } finally { window.open = originalOpen }
  }
  return { passed: [...results, 'heading, skip link, anchors, horizontal fit'], width: innerWidth }
})()
