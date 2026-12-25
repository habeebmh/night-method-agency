import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { generateHabeebPdf, stripPdfMetadata } from '../functions/src/epkPdf.js'
import {
  fallbackAudienceStats,
  isAudienceStatsStale,
  refreshAudienceStats,
} from '../src/audienceStats.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(root, 'public')
const tmpDir = resolve(root, '.tmp')
const pdfPath = resolve(outDir, 'habeeb-epk.pdf')
const fallbackPdfPath = resolve(outDir, 'habeeb-epk-build.pdf')
const audienceStatsCachePath = resolve(tmpDir, 'habeeb-audience-stats-cache.json')
const pdfStatsRefreshTimeoutMs = 2500

mkdirSync(outDir, { recursive: true })
mkdirSync(tmpDir, { recursive: true })
const audienceStatsCache = await getPdfAudienceStatsCache()
const pdf = generateHabeebPdf(audienceStatsCache)
const document = Buffer.from(stripPdfMetadata(pdf.output()), 'latin1')
for (const output of [pdfPath, fallbackPdfPath]) {
  writeFileSync(output, document)
  console.log(`Generated ${output}`)
}

function readAudienceStatsCache() {
  try {
    const cache = JSON.parse(readFileSync(audienceStatsCachePath, 'utf8'))
    if (!cache?.stats || typeof cache.updatedAt !== 'number') {
      return null
    }

    return cache
  } catch {
    return null
  }
}

function writeAudienceStatsCache(cache) {
  writeFileSync(audienceStatsCachePath, JSON.stringify(cache, null, 2))
}

async function refreshAndCacheAudienceStats(seedStats) {
  const cache = await refreshAudienceStats(seedStats)
  writeAudienceStatsCache(cache)
  return cache
}

async function getPdfAudienceStatsCache() {
  const cached = readAudienceStatsCache()
  if (cached && !isAudienceStatsStale(cached.updatedAt, cached.expiresAt)) {
    return cached
  }

  const fallbackCache = cached ?? {
    stats: fallbackAudienceStats,
    updatedAt: Date.now(),
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
  }

  return Promise.race([
    refreshAndCacheAudienceStats(fallbackCache.stats).catch(() => fallbackCache),
    resolveAfter(pdfStatsRefreshTimeoutMs, fallbackCache),
  ])
}

function resolveAfter(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms)
  })
}
