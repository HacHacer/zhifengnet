import { createError } from 'h3'
import { getLocaleFromEvent } from '../../../utils/locale'
import { readResourceBySlug } from '../../../utils/read-from-db'

export default defineEventHandler(async (event) => {
  const locale = getLocaleFromEvent(event)
  const slug = getRouterParam(event, 'slug')
  if (!slug) throw createError({ statusCode: 400 })
  const item = await readResourceBySlug(locale, slug)
  if (!item) throw createError({ statusCode: 404 })
  return item
})
