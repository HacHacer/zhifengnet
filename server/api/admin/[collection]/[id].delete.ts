import { ObjectId } from 'mongodb'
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
  const db = await getDb()
  const col = db.collection(name)
  const r = await col.deleteOne({ _id: new ObjectId(id) })
  if (r.deletedCount === 0) {
    throw createError({ statusCode: 404 })
  }
  return { ok: true }
})
