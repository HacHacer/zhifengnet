import { getLocaleFromEvent } from '../../../utils/locale'
import { readProducts } from '../../../utils/read-from-db'

export default defineEventHandler(async (event) => {
  const locale = getLocaleFromEvent(event)
  return { items: await readProducts(locale) }
})
