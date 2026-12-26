import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { stripJpegMetadata } from '../functions/src/epkPdf.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(root, 'public/images/pdf')
const functionOutDir = resolve(root, 'functions/assets/pdf')
const outDirs = [outDir, functionOutDir]

const images = [
  {
    source: 'public/images/habeeb-live-retouched.webp',
    output: 'live.jpg',
    maxPixels: 1300,
  },
  {
    source: 'public/images/booth.webp',
    output: 'booth.jpg',
    maxPixels: 1000,
  },
  {
    source: 'public/images/habeeb-portrait-retouched.webp',
    output: 'portrait.jpg',
    maxPixels: 850,
  },
  {
    source: 'public/images/stage.webp',
    output: 'stage.jpg',
    maxPixels: 700,
  },
  {
    source: 'public/images/street-portrait.webp',
    output: 'street-portrait.jpg',
    maxPixels: 800,
  },
  {
    source: 'public/images/city-portrait-2400.webp',
    output: 'city.jpg',
    maxPixels: 1200,
  },
]

const cutouts = [
  {
    source: 'public/images/habeeb-logo-black-border.webp',
    output: 'logo.png',
    resize: ['-Z', '1200'],
  },
  {
    source: 'public/images/habeeb-live-cutout.webp',
    output: 'live-head.png',
    resize: ['--cropToHeightWidth', '260', '640', '--cropOffset', '170', '440'],
  },
  {
    source: 'public/images/habeeb-headphones-cutout.webp',
    output: 'headphones.png',
    resize: ['--resampleWidth', '480', '--cropToHeightWidth', '481', '480', '--cropOffset', '110', '0'],
  },
]

for (const directory of outDirs) {
  mkdirSync(directory, { recursive: true })
}

for (const image of images) {
  for (const directory of outDirs) {
    const output = resolve(directory, image.output)
    execFileSync('sips', [
      '-s',
      'format',
      'jpeg',
      '-s',
      'formatOptions',
      '65',
      '-Z',
      String(image.maxPixels),
      resolve(root, image.source),
      '--out',
      output,
    ])

    writeFileSync(output, stripJpegMetadata(readFileSync(output)))
  }
}

for (const cutout of cutouts) {
  for (const directory of outDirs) {
    execFileSync('sips', [
      '-s',
      'format',
      'png',
      ...cutout.resize,
      resolve(root, cutout.source),
      '--out',
      resolve(directory, cutout.output),
    ])
  }
}

console.log(`Generated ${images.length + cutouts.length} PDF image assets in ${outDirs.join(', ')}`)
