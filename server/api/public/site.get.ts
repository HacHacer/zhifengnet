import { getLocaleFromEvent } from '../../utils/locale'
import { readSite } from '../../utils/read-from-db'

export default defineEventHandler(async (event) => {
  const locale = getLocaleFromEvent(event)
  const site = await readSite(locale)
  return {
    siteName: site.siteName,
    tagline: site.tagline,
    logoUrl: site.logoUrl,
    phone: site.phone,
    email: site.email,
    address: site.address,
    footerNote: site.footerNote,
  }
})
