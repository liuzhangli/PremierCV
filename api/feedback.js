import { put } from '@vercel/blob'
import { FEEDBACK_FEATURES, FEEDBACK_PROFILES, FEEDBACK_MAX_LENGTH } from '../src/data/feedback.js'

const MAX_BODY_BYTES = 8192
const SUBMISSION_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
const VALID_FEATURES = new Set(FEEDBACK_FEATURES.map(([value]) => value))
const VALID_PROFILES = new Set(FEEDBACK_PROFILES.map(([value]) => value))

function reply(status, body, headers = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
}

export default {
  async fetch(request) {
    if (request.method !== 'POST') {
      return reply(405, { saved: false }, { Allow: 'POST' })
    }

    const origin = request.headers.get('origin')
    if (origin && origin !== new URL(request.url).origin) return reply(403, { saved: false })

    const contentType = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
    if (contentType !== 'application/json') return reply(415, { saved: false })
    if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) return reply(413, { saved: false })

    let body
    try {
      const input = await request.text()
      if (Buffer.byteLength(input) > MAX_BODY_BYTES) return reply(413, { saved: false })
      body = JSON.parse(input)
    } catch {
      return reply(400, { saved: false })
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) return reply(400, { saved: false })

    const { id, rating, features, profile, suggestion, website } = body
    if (
      typeof id !== 'string' || !SUBMISSION_ID.test(id) ||
      (rating !== null && (!Number.isInteger(rating) || rating < 1 || rating > 5)) ||
      !Array.isArray(features) || features.length > VALID_FEATURES.size ||
      features.some(feature => !VALID_FEATURES.has(feature)) ||
      (profile !== '' && !VALID_PROFILES.has(profile)) ||
      typeof suggestion !== 'string' || suggestion.length > FEEDBACK_MAX_LENGTH ||
      website !== ''
    ) {
      return reply(400, { saved: false })
    }

    const comment = suggestion.trim()
    if (rating === null && features.length === 0 && !profile && !comment) return reply(400, { saved: false })

    const environment = process.env.VERCEL_ENV === 'production' ? 'production' : 'test'
    const record = {
      receivedAt: new Date().toISOString(),
      rating,
      features: [...new Set(features)],
      profile: profile || null,
      suggestion: comment || null,
    }

    try {
      await put(`avis/${environment}/${id}.json`, JSON.stringify(record, null, 2), {
        access: 'private',
        contentType: 'application/json',
        allowOverwrite: true,
      })
      return reply(201, { saved: true })
    } catch (error) {
      console.error('Enregistrement de l’avis impossible', error.name)
      return reply(503, { saved: false })
    }
  },
}
