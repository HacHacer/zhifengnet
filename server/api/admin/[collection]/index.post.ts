import { readBody } from 'h3'
import { assertAdmin } from '../../../utils/admin-token'
import { assertCollection } from '../../../utils/admin-collections'
import { getDb } from '../../../utils/mongo'

export default defineEventHandler(async (event) => {
  await assertAdmin(event)
  const name = assertCollection(getRouterParam(event, 'collection'))
  const body = await readBody<Record<string, unknown>>(event)
  if (!body || typeof body !== 'object') {
    throw createError({ statusCode: 400 })
  }
  const doc = { ...body }
  delete doc._id
  doc.updatedAt = new Date()
  const db = await getDb()
  const col = db.collection(name)
  if (name === 'site_settings' && !doc.locale) {
    throw createError({ statusCode: 400, statusMessage: 'locale required' })
  }
  const r = await col.insertOne(doc)
  return { _id: r.insertedId }
})
