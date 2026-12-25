import { Firestore } from '@google-cloud/firestore'
import { onRequest } from 'firebase-functions/v2/https'
import { generateHabeebPdf, stripPdfMetadata } from './epkPdf.js'
import {
  fallbackAudienceStats,
  getAudienceStatsExpiresAt,
  isAudienceStatsStale,
  refreshAudienceStats,
} from './audienceStats.js'

const firestore = new Firestore({ databaseId: 'audience-cache' })
const cacheRef = firestore.collection('audienceStats').doc('habeeb')
const functionOptions = {
  region: 'us-central1',
  memory: '512MiB',
}

export const getHabeebAudienceStats = onRequest(functionOptions, async (request, response) => {
  if (!handleCors(request, response)) {
    return
  }

  try {
    const cache = await refreshAudienceStatsCache()
    response.set('Cache-Control', 'no-store')
    response.json(cache)
  } catch (error) {
    console.error('Audience stats API failed.', error)
    response.status(500).json({
      stats: fallbackAudienceStats,
      updatedAt: Date.now(),
      expiresAt: getAudienceStatsExpiresAt(),
    })
  }
})

export const getHabeebEpkPdf = onRequest(functionOptions, async (request, response) => {
  if (!handleCors(request, response)) {
    return
  }

  try {
    const cache = await getAudienceStatsCache()
    const pdf = generateHabeebPdf(cache)
    const pdfBuffer = Buffer.from(stripPdfMetadata(pdf.output()), 'latin1')

    response.set('Cache-Control', 'public, max-age=300')
    response.set('Content-Type', 'application/pdf')
    response.set('Content-Disposition', `inline; filename="${formatPdfFilename(cache.updatedAt)}"`)
    response.status(200).send(pdfBuffer)
  } catch (error) {
    console.error('EPK PDF generation failed.', error)
    response.status(500).json({ error: 'EPK PDF generation failed.' })
  }
})

async function getAudienceStatsCache() {
  const snapshot = await cacheRef.get()
  const cached = snapshot.exists ? normalizeCache(snapshot.data()) : null

  if (cached && !isAudienceStatsStale(cached.updatedAt, cached.expiresAt)) {
    return cached
  }

  const seedStats = cached?.stats ?? fallbackAudienceStats
  const freshCache = await refreshAudienceStats(seedStats)
  await cacheRef.set(freshCache)

  return freshCache
}

async function refreshAudienceStatsCache() {
  const snapshot = await cacheRef.get()
  const cached = snapshot.exists ? normalizeCache(snapshot.data()) : null
  const seedStats = cached?.stats ?? fallbackAudienceStats
  const freshCache = await refreshAudienceStats(seedStats)
  await cacheRef.set(freshCache)

  return freshCache
}

function normalizeCache(cache) {
  if (!cache?.stats || typeof cache.updatedAt !== 'number') {
    return null
  }

  return {
    stats: {
      spotifyMonthlyListeners: numericOrFallback(
        cache.stats.spotifyMonthlyListeners,
        fallbackAudienceStats.spotifyMonthlyListeners,
      ),
      spotifyFollowers: numericOrFallback(cache.stats.spotifyFollowers, fallbackAudienceStats.spotifyFollowers),
      instagramFollowers: Math.max(
        numericOrFallback(cache.stats.instagramFollowers, fallbackAudienceStats.instagramFollowers),
        fallbackAudienceStats.instagramFollowers,
      ),
      soundCloudFollowers: numericOrFallback(cache.stats.soundCloudFollowers, fallbackAudienceStats.soundCloudFollowers),
    },
    updatedAt: cache.updatedAt,
    expiresAt: typeof cache.expiresAt === 'number' ? cache.expiresAt : getAudienceStatsExpiresAt(cache.updatedAt),
  }
}

function numericOrFallback(value, fallback) {
  return Number.isFinite(value) ? value : fallback
}

function formatPdfFilename(updatedAt) {
  const date = new Date(updatedAt)
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const day = String(date.getUTCDate()).padStart(2, '0')

  return `habeeb-epk-${year}-${month}-${day}.pdf`
}

function handleCors(request, response) {
  response.set('Access-Control-Allow-Origin', '*')
  response.set('Access-Control-Allow-Methods', 'GET, OPTIONS')
  response.set('Access-Control-Allow-Headers', 'Content-Type')

  if (request.method === 'OPTIONS') {
    response.status(204).send('')
    return false
  }

  if (request.method !== 'GET') {
    response.status(405).json({ error: 'Method not allowed.' })
    return false
  }

  return true
}
