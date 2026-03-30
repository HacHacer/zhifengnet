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
  const row = await db.collection(name).findOne({ _id: new ObjectId(id) })
  if (!row) {
    throw createError({ statusCode: 404 })
  }
  return row
})
