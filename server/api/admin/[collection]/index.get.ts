import { getQuery } from 'h3'
import { assertAdmin } from '../../../utils/admin-token'
import { assertCollection } from '../../../utils/admin-collections'
import { getDb } from '../../../utils/mongo'
import { parseLocale } from '../../../utils/locale'

export default defineEventHandler(async (event) => {
  await assertAdmin(event)
  const name = assertCollection(getRouterParam(event, 'collection'))
  const q = getQuery(event)
  const locale = q.locale ? parseLocale(String(q.locale)) : undefined
  const db = await getDb()
  const col = db.collection(name)
  if (name === 'site_settings') {
    return await col.find({}).toArray()
  }
  if (locale) {
    return await col.find({ locale }).sort({ order: 1 }).toArray()
  }
  return await col.find({}).sort({ order: 1 }).toArray()
})
