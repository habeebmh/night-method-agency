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

export function generateHabeebPdf(cache) {
  const pdf = new jsPDF({
    compress: true,
    format: 'letter',
    orientation: 'portrait',
    unit: 'pt',
  })
  const coverImage = readImageData('booth.jpg')
  const bioImage = readImageData('street-portrait.jpg')

  drawCoverPage(pdf, coverImage)
  pdf.addPage('letter', 'portrait')
  drawBioPage(pdf, bioImage)
  pdf.addPage('letter', 'portrait')
  drawSoundPage(pdf, cache)

  return pdf
}

function readImageData(filename) {
  const image = stripJpegMetadata(readFileSync(resolve(assetsDir, filename))).toString('base64')
  return `data:image/jpeg;base64,${image}`
}

function drawCoverPage(pdf, backgroundImage) {
  drawImage(pdf, backgroundImage, 0, 0, 612, 792)
  pdf.saveGraphicsState()
  pdf.setGState(new pdf.GState({ opacity: 0.18 }))
  pdf.setFillColor(10, 10, 19)
  pdf.rect(0, 0, 612, 792, 'F')
  for (let y = 0; y < 288; y += 1) {
    pdf.setGState(new pdf.GState({ opacity: 0.6 * (1 - y / 288) }))
    pdf.rect(0, y, 612, 1, 'F')
  }
  pdf.restoreGraphicsState()
  pdf.setFillColor(10, 10, 19)
  pdf.rect(0, 610, 612, 182, 'F')
  pdf.setTextColor(244, 242, 234)
  pdf.setDrawColor(92, 91, 87)
  drawBrand(pdf)
  pdf.setFont('helvetica', 'bold')
  pdf.setTextColor(246, 215, 50)
  pdf.setFontSize(9)
  pdf.text('ELECTRONIC PRESS KIT / DALLAS, TEXAS', 45, 107)
  pdf.setTextColor(244, 242, 234)
  pdf.setFontSize(102)
  pdf.text('HABEEB', 41, 202)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(15)
  const lead = 'Independent electronic artist and DJ from Dallas, Texas building emotional club records across Tech House, UK Speed Garage, Bassline, and melodic dance music.'
  pdf.text(pdf.splitTextToSize(lead, 505), 45, 650, { lineHeightFactor: 1.45 })
  drawFooter(pdf, 'Habeeb EPK', 'Night Method Agency')
}

function drawBioPage(pdf, bioImage) {
  drawPaper(pdf)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(9)
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(24)
  pdf.text('BIOGRAPHY', 45, 54)
  pdf.setFont('helvetica', 'normal')
  drawImage(pdf, bioImage, 45, 78, 522, 245)
  pdf.setFontSize(9.75)
  for (const [column, paragraphs] of [bio.slice(0, 2), bio.slice(2)].entries()) {
    let y = 354
    for (const paragraph of paragraphs) {
      const lines = pdf.splitTextToSize(paragraph, 249)
      pdf.text(lines, 45 + column * 273, y, { lineHeightFactor: 1.52 })
      y += lines.length * 14.82 + 11.5
    }
  }
  drawFooter(pdf, 'Habeeb EPK', '02')
}

function drawSoundPage(pdf, cache) {
  pdf.setFillColor(10, 10, 19)
  pdf.rect(0, 0, 612, 792, 'F')
  pdf.setTextColor(244, 242, 234)
  pdf.setDrawColor(82, 81, 77)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(9)
  pdf.text('Habeeb / Electronic press kit', 45, 54)
  pdf.setFont('helvetica', 'normal')
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(36)
  pdf.text('MUSIC & AUDIENCE', 43, 116)

  const soundLines = [
    'Heavy basslines with emotional vocals',
    'Fast club rhythms with nostalgic melody',
    'Tech House, UK Speed Garage, Bassline, and melodic club records',
  ]
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(11)
  soundLines.forEach((text, index) => {
    const y = 198 + index * 65
    if (index > 0) pdf.line(45, y - 15, 300, y - 15)
    pdf.text(pdf.splitTextToSize(text, 250), 45, y, { lineHeightFactor: 1.4 })
  })

  audienceStatItems(cache.stats).forEach((stat, index) => {
    const y = 198 + index * 48
    pdf.setFont('helvetica', 'normal')
    pdf.setTextColor(246, 215, 50)
    pdf.setFontSize(28)
    pdf.text(stat.value, 330, y)
    pdf.setFont('helvetica', 'normal')
    pdf.setTextColor(244, 242, 234)
    pdf.setFontSize(8)
    pdf.text(pdf.splitTextToSize(stat.label, 100), 567, y - 7, { align: 'right', lineHeightFactor: 1.3 })
    pdf.line(330, y + 12, 567, y + 12)
  })
  pdf.setFontSize(7.5)
  pdf.text(
    pdf.splitTextToSize(`Public profile data refreshed ${formatAudienceTimestamp(cache.updatedAt)}.`, 237),
    330,
    399,
    { lineHeightFactor: 1.4 },
  )

  links.forEach((link, index) => {
    const y = 439 + index * 35
    pdf.line(45, y - 15, 567, y - 15)
    pdf.setFontSize(9)
    pdf.text(link.label, 45, y)
    pdf.setFontSize(7.5)
    pdf.text(`Open ${link.label}`, 567, y, { align: 'right' })
    pdf.link(45, y - 14, 522, 35, { url: link.href })
  })

  pdf.setFillColor(21, 20, 33)
  pdf.rect(45, 637, 522, 93, 'F')
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(20)
  pdf.text('Bookings & inquiries', 62, 665)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(9)
  const contact = 'This EPK was prepared by Night Method Agency for Habeeb. For routing, press materials, performance context, or direct artist inquiries, contact bookings@nightmethodagency.com.'
  pdf.text(pdf.splitTextToSize(contact, 485), 62, 688, { lineHeightFactor: 1.5 })
  pdf.link(62, 680, 485, 40, { url: 'mailto:bookings@nightmethodagency.com' })
  drawFooter(pdf, 'bookings@nightmethodagency.com', '03')
}

function drawPaper(pdf) {
  pdf.setFillColor(241, 239, 230)
  pdf.rect(0, 0, 612, 792, 'F')
  pdf.setTextColor(17, 16, 26)
  pdf.setDrawColor(195, 195, 195)
  pdf.setLineWidth(0.5)
}

function drawBrand(pdf) {
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(10)
  pdf.text('Night Method', 45, 48)
  pdf.text('Artist representation', 567, 48, { align: 'right' })
}

function drawFooter(pdf, left, right) {
  pdf.line(45, 749, 567, 749)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(7.5)
  pdf.text(left, 45, 763)
  pdf.text(right, 567, 763, { align: 'right' })
}

function drawImage(pdf, imageData, x, y, width, height) {
  const image = pdf.getImageProperties(imageData)
  const scale = Math.max(width / image.width, height / image.height)
  pdf.saveGraphicsState()
  pdf.rect(x, y, width, height, null)
  pdf.clip()
  pdf.discardPath()
  pdf.addImage(
    imageData,
    'JPEG',
    x + (width - image.width * scale) / 2,
    y + (height - image.height * scale) / 2,
    image.width * scale,
    image.height * scale,
    undefined,
    'FAST',
  )
  pdf.restoreGraphicsState()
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
