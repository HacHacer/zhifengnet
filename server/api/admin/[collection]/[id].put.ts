import { ObjectId } from 'mongodb'
import { readBody } from 'h3'
import { assertAdmin } from '../../../utils/admin-token'
import { assertCollection } from '../../../utils/admin-collections'
import { getDb } from '../../../utils/mongo'

export default defineEventHandler(async (event) => {
  await assertAdmin(event)
  const name = assertCollection(getRouterParam(event, 'collection'))
  const id = getRouterParam(event, 'id')
  if (!id || !ObjectId.isValid(id)) {
    throw createError({ statusCode: 400 })
  }
  const body = await readBody<Record<string, unknown>>(event)
  const doc = { ...body }
  delete doc._id
  doc.updatedAt = new Date()
  const db = await getDb()
  const col = db.collection(name)
  const r = await col.updateOne({ _id: new ObjectId(id) }, { $set: doc })
  if (r.matchedCount === 0) {
    throw createError({ statusCode: 404 })
  }
  return { ok: true }
})
