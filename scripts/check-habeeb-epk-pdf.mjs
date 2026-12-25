import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { jsPDF } from 'jspdf'
import { generateHabeebPdf, stripJpegMetadata, stripPdfMetadata } from '../functions/src/epkPdf.js'
import { fallbackAudienceStats } from '../src/audienceStats.js'

const text = []
jsPDF.API.events.push(['initialized', function () {
  const original = this.text
  this.text = function (value, x, y, options = {}) {
    const lines = Array.isArray(value) ? value : [value]
    const width = Math.max(...lines.map((line) => this.getTextWidth(line)))
    const bottom = y + (lines.length - 1) * this.getFontSize() * (options.lineHeightFactor ?? 1.15)
    const left = options.align === 'right' ? x - width : x
    assert(left >= 41 && left + width <= 568, `Text exceeds page edges: ${lines[0]}`)
    assert(bottom <= (y === 763 ? 763 : 730), `Text collides with footer: ${lines[0]}`)
    text.push(lines.join(' '))
    return original.call(this, value, x, y, options)
  }
}])

const pdf = generateHabeebPdf({ stats: fallbackAudienceStats, updatedAt: Date.UTC(2026, 10, 14) })
assert.equal(pdf.getNumberOfPages(), 3)
assert.equal(pdf.internal.pageSize.getWidth(), 612)
assert.equal(pdf.internal.pageSize.getHeight(), 792)
assert(text.some((value) => value.includes('Breakaway Dallas 2026')))
assert(text.some((value) => value.includes('dance music should feel human')))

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

console.log('EPK PDF checks passed: 3 letter pages, content bounds, biography, links, metadata, JPEG, and xref offsets.')
