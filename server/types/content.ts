export type AppLocale = 'zh-CN' | 'en' | 'kk'

export interface SiteSettingsDoc {
  locale: AppLocale
  siteName: string
  tagline: string
  logoUrl?: string
  phone?: string
  email?: string
  address?: string
  footerNote?: string
  updatedAt?: Date
}

export interface SolutionDoc {
  locale: AppLocale
  slug: string
  title: string
  summary: string
  coverUrl: string
  content: string
  order: number
  updatedAt?: Date
}

export interface ProductDoc {
  locale: AppLocale
  slug: string
  title: string
  category: string
  summary: string
  coverUrl: string
  specs: string[]
  images: string[]
  content: string
  order: number
  updatedAt?: Date
}

export interface ResourceDoc {
  locale: AppLocale
  slug: string
  title: string
  type: string
  fileUrl: string
  summary: string
  order: number
  updatedAt?: Date
}

export interface NewsDoc {
  locale: AppLocale
  slug: string
  title: string
  summary: string
  coverUrl: string
  content: string
  publishedAt: string
  order: number
  updatedAt?: Date
}

export interface PageDoc {
  locale: AppLocale
  slug: string
  blocks: Array<{ type: string; title?: string; body?: string; items?: string[] }>
  updatedAt?: Date
}
