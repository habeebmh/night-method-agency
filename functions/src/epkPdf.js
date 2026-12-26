import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { jsPDF } from 'jspdf'
import { audienceStatItems, formatAudienceTimestamp } from './audienceStats.js'

const assetsDir = resolve(dirname(fileURLToPath(import.meta.url)), '../assets/pdf')

const links = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/habeeeeeeeeeeeeeeeb/',
  },
  {
    label: 'SoundCloud',
    href: 'https://soundcloud.com/habeeeeeeeeeeeeeeeb',
  },
  {
    label: 'Spotify',
    href: 'https://open.spotify.com/artist/6N3UeEjvxjQJBiky7YD2IF?si=pMSf1ELpQbOuu5G1CAbK8A',
  },
  {
    label: 'Apple Music',
    href: 'https://music.apple.com/pl/artist/habeeb/1807136020',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@habeeeeeeeeeeeeeeb',
  },
  {
    label: 'Trackstack',
    href: 'https://tstack.app/habeebhooshmand-AEgqpxD5IWov4QmY4dnqD',
  },
]

const bio = [
  'Habeeb is a Dallas-based DJ and producer whose edits and mashups have earned thousands of downloads. He makes tech house and UK speed garage and has played Breakaway in Dallas and Houston. Black Legend, Gabriel Dancer, Fred Dope, DJ Chiavistelli and Danny Does Disco played his Soave Dusk release “Blocked,” which also aired on Gaydio. Reed Dailey featured “Those Things,” released on Animarum, on Dailey Blend.',
]

const highlights = [
  'Dallas, Texas',
  'Electronic artist and DJ',
  'Tech House / UK Speed Garage / Bassline',
  'Breakaway Dallas 2026',
]

const sounds = [
  'Heavy basslines with emotional vocals',
  'Fast club rhythms with nostalgic melody',
  'Tech House, UK Speed Garage, Bassline, and melodic club records',
]

const leadQuote = {
  publication: 'Conversations About Her',
  lines: ['“Dallas-based producer Habeeb captures', 'the feeling of a perfect summer night.”'],
  href: 'https://conversationsabouther.net/habeeb-captures-endless-summer-longing-on-euphoric-new-single-stick-together/',
}

const pressQuotes = [
  {
    publication: 'Affinity Ascension',
    quote: 'A hypnotic Tech House heater built for late-night club sessions and high-energy gym playlists alike.',
    href: 'https://www.affinityascension.com/featured-tracks/habeeb-money-on-my-mind',
  },
  {
    publication: 'Mugatunes',
    quote: 'The perfect feel-good anthem to add to your summer playlist.',
    href: 'https://mugatunes.com/blog/light-up-the-dance-floor',
  },
  {
    publication: 'Extravafrench',
    quote: 'La basse roule comme une pensée fixe et le désir de réussite finit par prendre possession du corps.',
    translation: 'The bass rolls like a fixed thought, and the desire for success ends up taking possession of the body.',
    href: 'https://extravafrench.com/2026/06/20/habeeb-fait-tourner-lobsession-sur-money-on-my-mind/',
  },
  {
    publication: 'Beat For Beat',
    quote: 'Uma faixa que celebra comunidade, pertencimento e a energia que surge quando diferentes pessoas compartilham o mesmo ritmo.',
    translation: 'A track that celebrates community, belonging, and the energy that arises when different people share the same rhythm.',
    href: 'https://beatforbeat.com.br/site/habeeb-apresenta-o-novo-single-stick-together-pela-hh-records/',
  },
]

const mediaPhotosHref = 'https://www.dropbox.com/scl/fo/w9zi2bpj6bmju437i6o9f/ABbZlK82duliRSiwDjpLbpU?rlkey=1xtwl2anlcdf1xr5rtsztf0nd&dl=0'

const night = [10, 10, 19]
const paper = [241, 239, 230]
const sky = [223, 230, 248]
const lightInk = [244, 242, 234]
const darkInk = [17, 16, 26]
const yellow = [246, 215, 50]

export function generateHabeebPdf(cache) {
  const pdf = new jsPDF({
    compress: true,
    format: 'letter',
    orientation: 'portrait',
    unit: 'pt',
  })

  drawCoverPage(pdf)
  pdf.addPage('letter', 'portrait')
  drawLivePage(pdf)
  pdf.addPage('letter', 'portrait')
  drawBioPage(pdf)
  pdf.addPage('letter', 'portrait')
  drawMusicPage(pdf)
  pdf.addPage('letter', 'portrait')
  drawPressPage(pdf)
  pdf.addPage('letter', 'portrait')
  drawAudiencePage(pdf, cache)

  return pdf
}

function readImageData(filename) {
  const image = stripJpegMetadata(readFileSync(resolve(assetsDir, filename))).toString('base64')
  return `data:image/jpeg;base64,${image}`
}

function drawCoverPage(pdf) {
  const photo = { x: -89, y: 133, scale: 760 / 1536 }
  drawGround(pdf, sky)
  drawPhoto(pdf, 'live.jpg', 0, photo.y, 612, 507, photo.x)
  drawFade(pdf, sky, photo.y + 90, photo.y + 6, 1)
  drawPng(pdf, 'logo.png', 36, 62, 540)
  drawPng(pdf, 'live-head.png', photo.x + 440 * photo.scale, photo.y + 170 * photo.scale, 640 * photo.scale)
  pdf.setFillColor(...night)
  pdf.rect(0, 640, 612, 152, 'F')
  pdf.setTextColor(...darkInk)
  setBody(pdf, 11)
  pdf.text('Night Method', 45, 42)
  pdf.text('Artist representation', 567, 42, { align: 'right' })
  pdf.setTextColor(...lightInk)
  drawParagraph(pdf, 'Independent electronic artist and DJ from Dallas, Texas building emotional club records across Tech House, UK Speed Garage, Bassline, and melodic dance music.', 45, 674, 505, 15)
  drawFooter(pdf, 'Electronic press kit', 'Night Method Agency')
}

function drawLivePage(pdf) {
  drawGround(pdf, night)
  drawPhoto(pdf, 'booth.jpg', 0, 0, 612, 500)
  drawFade(pdf, night, 380, 490, 1)
  pdf.setTextColor(...lightInk)
  drawHeading(pdf, ['Club music.', 'Human connection.'], 45, 560, 54)
  drawParagraph(pdf, 'Independent electronic artist and DJ blending underground club culture with emotional storytelling.', 45, 656, 235, 12)
  setBody(pdf, 12)
  pdf.text(highlights, 330, 656, { lineHeightFactor: 1.45 })
  drawFooter(pdf, 'Habeeb EPK', '2')
}

function drawBioPage(pdf) {
  drawGround(pdf, paper)
  drawPhoto(pdf, 'portrait.jpg', 306, 0, 306, 792)
  pdf.setTextColor(...darkInk)
  drawHeading(pdf, ['An', 'independent', 'sound.'], 45, 92, 42)
  drawParagraph(pdf, bio.join('\n\n'), 45, 400, 228, 13)
  drawFooter(pdf, 'Habeeb EPK', '3', 273)
}

function drawMusicPage(pdf) {
  drawGround(pdf, night)
  drawPhoto(pdf, 'stage.jpg', 0, 296, 612, 496)
  drawFade(pdf, night, 410, 300, 1)
  drawFade(pdf, night, 480, 610, 0.9)
  pdf.setTextColor(...lightInk)
  drawHeading(pdf, ['Music with', 'feeling.'], 45, 96, 68)
  let y = 204
  for (const sound of sounds) y = drawParagraph(pdf, sound, 45, y, 330, 15) + 8

  drawHeading(pdf, ['Listen & follow'], 45, 612, 22)
  links.forEach((link, index) => {
    drawLink(pdf, link.label, link.href, 45 + (index % 3) * 180, 656 + Math.floor(index / 3) * 40, 18)
  })
  drawFooter(pdf, 'Habeeb EPK', '4')
}

function drawPressPage(pdf) {
  drawGround(pdf, night)
  pdf.setTextColor(...lightInk)
  drawHeading(pdf, ['In the press.'], 45, 92, 54)
  drawPhoto(pdf, 'street-portrait.jpg', 0, 124, 612, 360)
  drawFade(pdf, night, 270, 484, 0.92)
  drawHeading(pdf, leadQuote.lines, 45, 418, 26)
  drawLink(pdf, leadQuote.publication, leadQuote.href, 45, 470, 12)

  pressQuotes.forEach((item, index) => {
    const x = 45 + (index % 2) * 273
    let y = drawParagraph(pdf, `“${item.quote}”`, x, index < 2 ? 522 : 618, 249, 11.5)
    if (item.translation) y = drawParagraph(pdf, `English: ${item.translation}`, x, y + 1, 249, 9)
    drawLink(pdf, item.publication, item.href, x, y + 5, 11)
  })
  drawFooter(pdf, 'Habeeb EPK', '5')
}

function drawAudiencePage(pdf, cache) {
  drawGround(pdf, paper)
  pdf.setFillColor(...yellow)
  pdf.rect(0, 400, 612, 392, 'F')
  pdf.setTextColor(...darkInk)
  drawHeading(pdf, ['Audience'], 45, 82, 36)
  const [lead, ...others] = audienceStatItems(cache.stats)
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(100)
  drawHeading(pdf, [lead.value], 41, 220, Math.min(156, 100 * 520 / pdf.getTextWidth(lead.value)))
  setBody(pdf, 15)
  pdf.text(lead.label, 45, 268)
  others.forEach((stat, index) => {
    const x = 45 + index * 180
    drawHeading(pdf, [stat.value], x, 322, 32)
    setBody(pdf, 11)
    pdf.text(stat.label, x, 340)
  })
  setBody(pdf, 9)
  pdf.text(`Public profile data refreshed ${formatAudienceTimestamp(cache.updatedAt)}.`, 45, 372)

  drawPng(pdf, 'headphones.png', 312, 299, 330)
  drawHeading(pdf, ['Book', 'Habeeb.'], 41, 482, 84)
  const contact = 'This EPK was prepared by Night Method Agency for Habeeb. For routing, press materials, performance context, or direct artist inquiries, contact'
  const y = drawParagraph(pdf, contact, 45, 606, 280, 11.5)
  drawLink(pdf, 'bookings@nightmethodagency.com', 'mailto:bookings@nightmethodagency.com', 45, y + 8, 15)
  drawLink(pdf, 'Media Photos', mediaPhotosHref, 45, y + 38, 12)
  drawFooter(pdf, 'Night Method Agency', '6', 325)
}

function drawGround(pdf, color) {
  pdf.setFillColor(...color)
  pdf.rect(0, 0, 612, 792, 'F')
}

function setBody(pdf, size) {
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(size)
}

function drawHeading(pdf, lines, x, y, size) {
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(size)
  pdf.text(lines, x, y, { charSpace: size * -0.035, lineHeightFactor: 1 })
}

function drawParagraph(pdf, text, x, y, width, size) {
  setBody(pdf, size)
  const lines = pdf.splitTextToSize(text, width)
  pdf.text(lines, x, y, { lineHeightFactor: 1.45 })
  return y + lines.length * size * 1.45
}

function drawLink(pdf, label, href, x, y, size) {
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(size)
  pdf.text(label, x, y)
  const width = pdf.getTextWidth(label)
  pdf.setDrawColor(pdf.getTextColor())
  pdf.setLineWidth(size / 16)
  pdf.line(x, y + size * 0.28, x + width, y + size * 0.28)
  pdf.link(x, y - size, width, size * 1.5, { url: href })
}

function drawFooter(pdf, left, right, rightEdge = 567) {
  setBody(pdf, 8.5)
  pdf.text(left, 45, 763)
  pdf.text(right, rightEdge, 763, { align: 'right' })
}

// Overlapping bands, because abutting ones show hairline seams when a viewer antialiases them.
function drawFade(pdf, color, from, to, opacity) {
  const steps = 48
  const end = to > from ? 792 : 0
  pdf.saveGraphicsState()
  pdf.setFillColor(...color)
  for (let step = 0; step < steps; step += 1) {
    const y = from + (to - from) * step / steps
    pdf.setGState(new pdf.GState({ opacity: opacity / (steps - opacity * step) }))
    pdf.rect(0, Math.min(y, end), 612, Math.abs(end - y), 'F')
  }
  pdf.restoreGraphicsState()
}

function drawPhoto(pdf, filename, x, y, width, height, imageX) {
  const imageData = readImageData(filename)
  const image = pdf.getImageProperties(imageData)
  const scale = Math.max(width / image.width, height / image.height)
  pdf.saveGraphicsState()
  pdf.rect(x, y, width, height, null)
  pdf.clip()
  pdf.discardPath()
  pdf.addImage(
    imageData,
    'JPEG',
    imageX ?? x + (width - image.width * scale) / 2,
    y + (height - image.height * scale) / 2,
    image.width * scale,
    image.height * scale,
    undefined,
    'FAST',
  )
  pdf.restoreGraphicsState()
}

function drawPng(pdf, filename, x, y, width) {
  const image = readFileSync(resolve(assetsDir, filename))
  const { width: pixelWidth, height: pixelHeight } = pdf.getImageProperties(image)
  pdf.addImage(image, 'PNG', x, y, width, width * pixelHeight / pixelWidth, undefined, 'SLOW')
}

export function stripPdfMetadata(document) {
  // Keep byte offsets intact so PDF cross-reference entries remain valid.
  return document.replace(/\/(?:Producer|Creator|CreationDate|ModDate)\s*\((?:\\.|[^\\)])*\)/g, (field) => ' '.repeat(field.length))
}

export function stripJpegMetadata(image) {
  if (image.readUInt16BE(0) !== 0xffd8) throw new Error('Expected a JPEG image.')
  const segments = [image.subarray(0, 2)]
  let offset = 2
  while (offset < image.length) {
    const marker = image[offset + 1]
    if (image[offset] !== 0xff) throw new Error('Invalid JPEG marker.')
    if (marker === 0xda || marker === 0xd9) break
    const length = image.readUInt16BE(offset + 2)
    if (length < 2 || offset + length + 2 > image.length) throw new Error('Invalid JPEG segment.')
    // Keep JFIF, ICC colour profiles, Adobe colour transforms, and decoding data.
    const metadata = (marker >= 0xe1 && marker <= 0xef && marker !== 0xe2 && marker !== 0xee) || marker === 0xfe
    if (!metadata) segments.push(image.subarray(offset, offset + length + 2))
    offset += length + 2
  }
  segments.push(image.subarray(offset))
  return Buffer.concat(segments)
}
