import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fallbackAudienceStats, refreshAudienceStats } from './audienceStats.js'

const profileUrl = 'https://soundcloud.com/habeeeeeeeeeeeeeeeb'

for (const followers of [1955, 1800, 0]) {
  test(`uses the direct SoundCloud count of ${followers} over stale proxy data`, async (t) => {
    t.mock.method(globalThis, 'fetch', async (url) => {
      if (url === profileUrl) {
        return new Response(`<meta property="soundcloud:follower_count" content="${followers}">`)
      }
      if (url.includes('soundcloud.com')) {
        return new Response('<meta property="soundcloud:follower_count" content="1898">')
      }
      return new Response('', { status: 503 })
    })

    const result = await refreshAudienceStats(fallbackAudienceStats)
    assert.equal(result.stats.soundCloudFollowers, followers)
  })
}

test('retains the cached count when SoundCloud and its fallbacks are unavailable', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => { throw new Error('Unavailable') })
  const result = await refreshAudienceStats({ ...fallbackAudienceStats, soundCloudFollowers: 1942 })
  assert.equal(result.stats.soundCloudFollowers, 1942)
})

test('does not mistake unrelated follower text for the profile count', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('Related artist: 222 followers'))
  const result = await refreshAudienceStats({ ...fallbackAudienceStats, soundCloudFollowers: 1955 })
  assert.equal(result.stats.soundCloudFollowers, 1955)
})

test('uses the existing fallback when the direct profile has no follower count', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url) => {
    if (url !== profileUrl && url.includes('soundcloud.com')) {
      return new Response('<meta property="soundcloud:follower_count" content="1949">')
    }
    return new Response('')
  })
  const result = await refreshAudienceStats(fallbackAudienceStats)
  assert.equal(result.stats.soundCloudFollowers, 1949)
})
