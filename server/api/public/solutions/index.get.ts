import { getLocaleFromEvent } from '../../../utils/locale'
import { readSolutions } from '../../../utils/read-from-db'

export default defineEventHandler(async (event) => {
  const locale = getLocaleFromEvent(event)
  return { items: await readSolutions(locale) }
})
