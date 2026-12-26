import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { generateHabeebPdf, stripJpegMetadata, stripPdfMetadata } from '../functions/src/epkPdf.js'
import { audienceStatItems, fallbackAudienceStats } from '../src/audienceStats.js'

// functions/ can have its own jspdf install, so patch the copy that epkPdf.js loads.
const { jsPDF } = createRequire(new URL('../functions/src/epkPdf.js', import.meta.url))('jspdf')

const text = []
const images = []
const textBoxes = []
const photoFrames = []
jsPDF.API.events.push(['initialized', function () {
  const original = this.text
  this.text = function (value, x, y, options = {}) {
    const lines = Array.isArray(value) ? value : [value]
    const width = Math.max(...lines.map((line) => this.getTextWidth(line) + (options.charSpace ?? 0) * line.length))
    const bottom = y + (lines.length - 1) * this.getFontSize() * (options.lineHeightFactor ?? 1.15)
    const left = options.align === 'right' ? x - width : x
    assert(left >= 41 && left + width <= 568, `Text exceeds page edges: ${lines[0]}`)
    assert(bottom <= (y === 763 ? 763 : 730), `Text collides with footer: ${lines[0]}`)
    text.push(lines.join(' '))
    const top = y - this.getFontSize()
    textBoxes.push({ page: this.getCurrentPageInfo().pageNumber, label: lines[0], x: left, y: top, width, height: bottom - top, capTop: y - this.getFontSize() * 0.7 })
    return original.call(this, value, x, y, options)
  }
  const rect = this.rect
  this.rect = function (x, y, width, height, style) {
    if (style === null) photoFrames.push({ page: this.getCurrentPageInfo().pageNumber, x, y, width, height })
    return rect.call(this, x, y, width, height, style)
  }
  const addImage = this.addImage
  this.addImage = function (image, format, x, y, width, height, ...rest) {
    const pixels = this.getImageProperties(image)
    assert(Math.abs(width / height - pixels.width / pixels.height) < 0.001, 'Image is stretched')
    assert(width / 72 * 150 <= pixels.width * 1.3, `Image is upscaled: ${pixels.width}px across ${width}pt`)
    images.push({ format, page: this.getCurrentPageInfo().pageNumber, x, y, width, height })
    return addImage.call(this, image, format, x, y, width, height, ...rest)
  }
}])

const pdf = generateHabeebPdf({ stats: fallbackAudienceStats, updatedAt: Date.UTC(2026, 10, 14) })
assert.equal(pdf.getNumberOfPages(), 5)
assert.equal(pdf.internal.pageSize.getWidth(), 612)
assert.equal(pdf.internal.pageSize.getHeight(), 792)
for (const expected of [
  'building emotional club records across Tech House, UK Speed Garage, Bassline, and melodic dance music.',
  'Breakaway Dallas 2026',
  'edits and mashups have earned thousands of downloads',
  'released on Animarum, on Dailey Blend.',
  'Heavy basslines with emotional vocals',
  'Fast club rhythms with nostalgic melody',
  'Tech House, UK Speed Garage, Bassline, and melodic club records',
  'captures the feeling of a perfect summer night.',
  'enerjik bas hatlarıyla birleşerek akıcı bir akış yaratıyor.',
  'melodies combine with energetic basslines to create a smooth flow.',
  'Public profile data refreshed Nov',
  'prepared by Night Method Agency for Habeeb',
  'bookings@nightmethodagency.com',
]) {
  assert(text.some((value) => value.includes(expected)), `Missing text: ${expected}`)
}
for (const stat of audienceStatItems(fallbackAudienceStats)) {
  for (const label of [stat.value, stat.label]) {
    assert.deepEqual(textBoxes.filter((box) => box.label === label).map((box) => box.page), [1], `Stat must be on page 1 only: ${label}`)
  }
}
const cutouts = images.filter((image) => image.format === 'PNG')
assert.equal(photoFrames.length, 6)
assert.equal(cutouts.length, 3)
assert.deepEqual(images.filter((image) => image.page === 1).map((image) => image.format), ['JPEG', 'PNG', 'PNG'], 'Cover must stack photo, logo, figure')
for (const box of textBoxes) {
  for (const image of [...photoFrames, ...cutouts].filter((item) => item.page === box.page)) {
    const apart = box.x + box.width <= image.x || image.x + image.width <= box.x
      || box.y + box.height <= image.y || image.y + image.height <= box.y
    assert(apart, `Text touches an image: ${box.label}`)
  }
}
for (const [index, box] of textBoxes.entries()) {
  for (const other of textBoxes.slice(index + 1).filter((item) => item.page === box.page && item.label !== box.label)) {
    const apart = box.x + box.width <= other.x || other.x + other.width <= box.x
      || box.y + box.height <= other.capTop || other.y + other.height <= box.capTop
    assert(apart, `Text overlaps text: ${box.label} / ${other.label}`)
  }
}
const logoRatio = pdf.getImageProperties(readFileSync(new URL('../functions/assets/pdf/logo.png', import.meta.url)))
const logos = cutouts.filter((image) => Math.abs(image.width / image.height - logoRatio.width / logoRatio.height) < 0.001)
assert.deepEqual(logos.map((image) => image.page), [1], 'Logo must be on the cover only')
const [logo] = logos
assert(logo.x >= 0 && logo.y >= 0 && logo.x + logo.width <= 612, 'Logo is cropped by the page')
assert(!text.some((value) => /^habeeb$/i.test(value)), 'The name must be the logo, not type')

assert(['normal', 'bold'].every((style) => pdf.getFontList()['Familjen Grotesk']?.includes(style)), 'Familjen Grotesk is not registered')
const raw = pdf.output()
const clean = stripPdfMetadata(raw)
assert.equal(Buffer.byteLength(clean, 'latin1'), Buffer.byteLength(raw, 'latin1'))
assert(!/\/(?:Producer|Creator|CreationDate|ModDate|Metadata)\b/.test(clean))
assert(!/Exif\0|Photoshop 3\.0|http:\/\/ns\.adobe\.com\/xap|c2pa|<x:xmpmeta/i.test(clean))
const xrefOffset = Number(clean.match(/startxref\s+(\d+)/)?.[1])
assert.equal(clean.slice(xrefOffset, xrefOffset + 4), 'xref')
const xrefLines = clean.slice(xrefOffset).split('\n')
const objectCount = Number(xrefLines[1].split(' ')[1])
for (let id = 1; id < objectCount; id += 1) {
  const offset = Number(xrefLines[id + 2].slice(0, 10))
  assert(clean.slice(offset).startsWith(`${id} 0 obj`), `Invalid object offset: ${id}`)
}
for (const platform of ['instagram.com', 'soundcloud.com', 'open.spotify.com', 'music.apple.com', 'youtube.com']) {
  assert(clean.includes(`/URI (https://`) && clean.includes(platform), `Missing ${platform} link`)
}
assert(clean.includes('/URI (mailto:bookings@nightmethodagency.com)'))
assert(clean.includes('/URI (https://tstack.app/habeebhooshmand-AEgqpxD5IWov4QmY4dnqD)'))

const jpeg = readFileSync(new URL('../functions/assets/pdf/street-portrait.jpg', import.meta.url))
const cleanedJpeg = stripJpegMetadata(jpeg)
assert(!cleanedJpeg.includes(Buffer.from('Exif\0')))
assert(!cleanedJpeg.includes(Buffer.from('Photoshop 3.0')))
assert.equal(cleanedJpeg.readUInt16BE(0), 0xffd8)
assert.equal(cleanedJpeg.readUInt16BE(cleanedJpeg.length - 2), 0xffd9)
assert.deepEqual(stripJpegMetadata(cleanedJpeg), cleanedJpeg)
assert.throws(() => stripJpegMetadata(Buffer.from('not a JPEG')))

console.log('EPK PDF checks passed: 5 letter pages, content bounds, text clear of images and other text, font, copy, stats, logo, image resolution, links, metadata, JPEG, and xref offsets.')
