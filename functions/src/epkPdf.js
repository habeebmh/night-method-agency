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
  lines: ['“Dallas-based', 'producer Habeeb', 'captures the feeling', 'of a perfect', 'summer night.”'],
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
  {
    publication: 'Grauu',
    quote: 'Tech house ritimleri ve jackin house melodileri, enerjik bas hatlarıyla birleşerek akıcı bir akış yaratıyor.',
    translation: 'Tech house rhythms and jackin house melodies combine with energetic basslines to create a smooth flow.',
    href: 'https://grauu.com/habeeb-blocked',
  },
]

const mediaPhotosHref = 'https://www.dropbox.com/scl/fo/w9zi2bpj6bmju437i6o9f/ABbZlK82duliRSiwDjpLbpU?rlkey=1xtwl2anlcdf1xr5rtsztf0nd&dl=0'

const paper = [241, 239, 230]
const white = [255, 255, 255]
const ink = [17, 16, 26]
const yellow = [246, 215, 50]
const navy = [16, 18, 51]
const sky = [223, 230, 248]

export function generateHabeebPdf(cache) {
  const pdf = new jsPDF({
    compress: true,
    format: 'letter',
    orientation: 'portrait',
    unit: 'pt',
  })

  registerFont(pdf, 'FamiljenGrotesk-Regular.ttf', 'normal')
  registerFont(pdf, 'FamiljenGrotesk-Bold.ttf', 'bold')

  drawCoverPage(pdf, cache)
  pdf.addPage('letter', 'portrait')
  drawArtistPage(pdf)
  pdf.addPage('letter', 'portrait')
  drawLivePage(pdf)
  pdf.addPage('letter', 'portrait')
  drawPressPage(pdf)
  pdf.addPage('letter', 'portrait')
  drawBookingPage(pdf)

  return pdf
}

function registerFont(pdf, filename, style) {
  pdf.addFileToVFS(filename, readFileSync(resolve(assetsDir, filename)).toString('base64'))
  pdf.addFont(filename, 'Familjen Grotesk', style)
}

function readImageData(filename) {
  const image = stripJpegMetadata(readFileSync(resolve(assetsDir, filename))).toString('base64')
  return `data:image/jpeg;base64,${image}`
}

function drawCoverPage(pdf, cache) {
  drawPaper(pdf)
  setBody(pdf, 11)
  pdf.text('Night Method', 45, 42)
  pdf.text('Artist representation', 567, 42, { align: 'right' })
  const photo = { x: 176, y: 160, width: 468 }
  const scale = photo.width / 1536
  drawFramedPhoto(pdf, 'live.jpg', 270, 222, 289, 250, photo)
  drawPng(pdf, 'logo.png', 32, 60, 500)
  drawPng(pdf, 'live-head.png', photo.x + 440 * scale, photo.y + 170 * scale, 640 * scale)

  let y = 314
  for (const highlight of highlights) y = drawParagraph(pdf, highlight, 45, y, 212, 11) + 1
  drawHeading(pdf, ['Listen & follow'], 45, 414, 15)
  links.forEach((link, index) => {
    drawLink(pdf, link.label, link.href, 45 + Math.floor(index / 3) * 110, 436 + (index % 3) * 20, 11.5)
  })
  drawAudience(pdf, cache)
  drawParagraph(pdf, 'Independent electronic artist and DJ from Dallas, Texas building emotional club records across Tech House, UK Speed Garage, Bassline, and melodic dance music.', 45, 682, 514, 13.5)
  drawFooter(pdf, 'Electronic press kit', 'Night Method Agency')
}

function drawAudience(pdf, cache) {
  const [lead, ...others] = audienceStatItems(cache.stats)
  drawBlock(pdf, 45, 506, 290, 120, yellow)
  pdf.setFont('Familjen Grotesk', 'bold')
  pdf.setFontSize(100)
  drawHeading(pdf, [lead.value], 57, 582, Math.min(90, 100 * 264 / pdf.getTextWidth(lead.value)))
  setBody(pdf, 13)
  pdf.text(lead.label, 60, 612)
  drawBlock(pdf, 357, 506, 202, 120, white)
  others.forEach((stat, index) => {
    const y = 506 + index * 40
    if (index > 0) pdf.line(357, y, 559, y)
    drawHeading(pdf, [stat.value], 369, y + 28, 22)
    setBody(pdf, 10)
    pdf.text(stat.label, 548, y + 26, { align: 'right' })
  })
  setBody(pdf, 9)
  pdf.text(`Public profile data refreshed ${formatAudienceTimestamp(cache.updatedAt)}.`, 45, 650)
}

function drawArtistPage(pdf) {
  drawPaper(pdf)
  drawHeading(pdf, ['An independent', 'sound.'], 45, 88, 45)
  drawBlock(pdf, 45, 150, 299, 262, white)
  drawParagraph(pdf, bio.join('\n\n'), 63, 181, 258, 14)
  drawFramedPhoto(pdf, 'portrait.jpg', 372, 56, 187, 356)
  drawHeading(pdf, ['Music with feeling.'], 45, 486, 62)
  drawBlock(pdf, 45, 512, 232, 210, yellow)
  let y = 542
  for (const sound of sounds) {
    const lines = pdf.setFont('Familjen Grotesk', 'bold').setFontSize(18).splitTextToSize(sound, 212)
    drawHeading(pdf, lines, 61, y, 18)
    y += lines.length * 18 + 18
  }
  drawFramedPhoto(pdf, 'stage.jpg', 305, 512, 254, 210)
  drawFooter(pdf, 'Habeeb EPK', '2')
}

function drawLivePage(pdf) {
  drawPaper(pdf)
  drawHeading(pdf, ['Club music.', 'Human connection.'], 45, 98, 62)
  drawFramedPhoto(pdf, 'booth.jpg', 45, 186, 206, 309)
  drawFramedPhoto(pdf, 'city.jpg', 279, 186, 280, 309)
  drawBlock(pdf, 45, 531, 514, 183, yellow)
  drawHeading(pdf, ['Independent electronic artist and DJ', 'blending underground club culture', 'with emotional storytelling.'], 63, 574, 27)
  drawLink(pdf, 'Media Photos', mediaPhotosHref, 63, 690, 15)
  drawFooter(pdf, 'Habeeb EPK', '3')
}

function drawPressPage(pdf) {
  drawPaper(pdf)
  drawHeading(pdf, ['In the press.'], 45, 92, 62)
  drawBlock(pdf, 45, 124, 304, 180, yellow)
  drawHeading(pdf, leadQuote.lines, 63, 156, 27)
  drawLink(pdf, leadQuote.publication, leadQuote.href, 63, 288, 12)
  drawFramedPhoto(pdf, 'street-portrait.jpg', 377, 124, 182, 180)
  drawQuote(pdf, pressQuotes[0], 45, 332, 244, 104, white, 13.5)
  drawQuote(pdf, pressQuotes[2], 45, 460, 244, 150, white, 12)
  drawQuote(pdf, pressQuotes[1], 45, 634, 244, 88, white, 13.5)
  drawQuote(pdf, pressQuotes[3], 317, 332, 242, 196, navy, 13.5)
  drawQuote(pdf, pressQuotes[4], 317, 552, 242, 170, white, 12.5)
  drawFooter(pdf, 'Habeeb EPK', '4')
}

function drawBookingPage(pdf) {
  pdf.setFillColor(...yellow)
  pdf.rect(0, 0, 612, 792, 'F')
  pdf.setTextColor(...ink)
  drawHeading(pdf, ['Book'], 41, 132, 136)
  drawOutlinedHeading(pdf, 'Habeeb.', 42, 262, 144)
  drawBlock(pdf, 290, 336, 269, 240, sky)
  drawPng(pdf, 'headphones.png', 269.5, 286, 290)
  pdf.lines([[0, 240], [269, 0], [0, -240]], 290, 336)
  drawParagraph(pdf, 'Bookings, press, and management inquiries.', 45, 360, 215, 25)
  drawBlock(pdf, 45, 606, 514, 114, white)
  const contact = 'This EPK was prepared by Night Method Agency for Habeeb. For routing, press materials, performance context, or direct artist inquiries, contact'
  const y = drawParagraph(pdf, contact, 63, 634, 480, 13)
  drawLink(pdf, 'bookings@nightmethodagency.com', 'mailto:bookings@nightmethodagency.com', 63, y + 14, 22)
  drawFooter(pdf, 'Night Method Agency', '5')
}

function drawPaper(pdf) {
  pdf.setFillColor(...paper)
  pdf.rect(0, 0, 612, 792, 'F')
  pdf.setTextColor(...ink)
}

function drawBlock(pdf, x, y, width, height, color) {
  pdf.setFillColor(...ink)
  pdf.rect(x + 8, y + 8, width, height, 'F')
  pdf.setFillColor(...color)
  pdf.setDrawColor(...ink)
  pdf.setLineWidth(3)
  pdf.rect(x, y, width, height, 'FD')
}

function drawFramedPhoto(pdf, filename, x, y, width, height, placement) {
  drawBlock(pdf, x, y, width, height, ink)
  drawPhoto(pdf, filename, x, y, width, height, placement)
  pdf.rect(x, y, width, height)
}

function drawQuote(pdf, item, x, y, width, height, color, size) {
  drawBlock(pdf, x, y, width, height, color)
  pdf.setTextColor(...(color === navy ? paper : ink))
  let textY = drawParagraph(pdf, `“${item.quote}”`, x + 16, y + 28, width - 30, size)
  if (item.translation) textY = drawParagraph(pdf, `English: ${item.translation}`, x + 16, textY + 3, width - 30, 9.5)
  drawLink(pdf, item.publication, item.href, x + 16, y + height - 16, 12)
  pdf.setTextColor(...ink)
}

function setBody(pdf, size) {
  pdf.setFont('Familjen Grotesk', 'normal')
  pdf.setFontSize(size)
}

function drawHeading(pdf, lines, x, y, size) {
  pdf.setFont('Familjen Grotesk', 'bold')
  pdf.setFontSize(size)
  pdf.text(lines, x, y, { charSpace: size * -0.035, lineHeightFactor: 1 })
}

function drawOutlinedHeading(pdf, text, x, y, size) {
  const options = { charSpace: size * -0.02, renderingMode: 'fillThenStroke' }
  pdf.setFont('Familjen Grotesk', 'bold')
  pdf.setFontSize(size)
  pdf.setDrawColor(...ink)
  pdf.setLineWidth(9)
  pdf.setLineJoin('round')
  pdf.text(text, x + 7, y + 7, options)
  pdf.text(text, x, y, options)
  pdf.setTextColor(...white)
  pdf.text(text, x, y, { ...options, renderingMode: 'fill' })
  pdf.setTextColor(...ink)
  pdf.setLineJoin('miter')
}

function drawParagraph(pdf, text, x, y, width, size) {
  setBody(pdf, size)
  const lines = pdf.splitTextToSize(text, width)
  pdf.text(lines, x, y, { lineHeightFactor: 1.45 })
  return y + lines.length * size * 1.45
}

function drawLink(pdf, label, href, x, y, size) {
  pdf.setFont('Familjen Grotesk', 'bold')
  pdf.setFontSize(size)
  pdf.text(label, x, y)
  const width = pdf.getTextWidth(label)
  pdf.setDrawColor(pdf.getTextColor())
  pdf.setLineWidth(size / 12)
  pdf.line(x, y + size * 0.28, x + width, y + size * 0.28)
  pdf.link(x, y - size, width, size * 1.5, { url: href })
}

function drawFooter(pdf, left, right, rightEdge = 567) {
  setBody(pdf, 8.5)
  pdf.text(left, 45, 763)
  pdf.text(right, rightEdge, 763, { align: 'right' })
}

function drawPhoto(pdf, filename, x, y, width, height, placement) {
  const imageData = readImageData(filename)
  const image = pdf.getImageProperties(imageData)
  const imageWidth = placement?.width ?? Math.max(width, height * image.width / image.height)
  const imageHeight = imageWidth * image.height / image.width
  pdf.saveGraphicsState()
  pdf.rect(x, y, width, height, null)
  pdf.clip()
  pdf.discardPath()
  pdf.addImage(
    imageData,
    'JPEG',
    placement?.x ?? x + (width - imageWidth) / 2,
    placement?.y ?? y + (height - imageHeight) / 2,
    imageWidth,
    imageHeight,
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
