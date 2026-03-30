import { getLocaleFromEvent } from '../../utils/locale'
import {
  readNews,
  readProducts,
  readSite,
  readSolutions,
} from '../../utils/read-from-db'

export default defineEventHandler(async (event) => {
  const locale = getLocaleFromEvent(event)
  const [site, solutions, products, news] = await Promise.all([
    readSite(locale),
    readSolutions(locale),
    readProducts(locale),
    readNews(locale),
  ])
  return {
    siteName: site.siteName,
    tagline: site.tagline,
    stats: {
      factory: locale === 'zh-CN' ? '自有工厂 · 数智产线' : locale === 'kk' ? 'Өз зауыт · сандық желілер' : 'In-house plants · smart lines',
      network: locale === 'zh-CN' ? '全国销售与服务网络' : locale === 'kk' ? 'Ұлттық сату желісі' : 'Nationwide sales & service',
      years: locale === 'zh-CN' ? '多年行业经验' : locale === 'kk' ? 'Тәжірибе' : 'Years of experience',
    },
    solutionsPreview: solutions.slice(0, 3),
    productsPreview: products.slice(0, 4),
    newsPreview: news.slice(0, 6),
  }
})
