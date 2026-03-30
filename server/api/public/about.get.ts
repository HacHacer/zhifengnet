import { getLocaleFromEvent } from '../../utils/locale'
import { readAbout } from '../../utils/read-from-db'

export default defineEventHandler(async (event) => {
  const locale = getLocaleFromEvent(event)
  return await readAbout(locale)
})
