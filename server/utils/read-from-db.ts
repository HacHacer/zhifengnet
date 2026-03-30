import { getDb } from './mongo'
import {
  getMockAbout,
  getMockNews,
  getMockProducts,
  getMockResources,
  getMockSite,
  getMockSolutions,
} from './mock-data'
import type {
  AppLocale,
  NewsDoc,
  PageDoc,
  ProductDoc,
  ResourceDoc,
  SiteSettingsDoc,
  SolutionDoc,
} from '../types/content'

export async function readSite(locale: AppLocale): Promise<SiteSettingsDoc> {
  try {
    const db = await getDb()
    const row = await db.collection<SiteSettingsDoc>('site_settings').findOne({ locale })
    if (row) return row
  }
  catch (e) {
    console.warn('[readSite] fallback', e)
  }
  return getMockSite(locale)
}

export async function readSolutions(locale: AppLocale): Promise<SolutionDoc[]> {
  try {
    const db = await getDb()
    const list = await db.collection<SolutionDoc>('solutions').find({ locale }).sort({ order: 1 }).toArray()
    if (list.length) return list
  }
  catch (e) {
    console.warn('[readSolutions] fallback', e)
  }
  return getMockSolutions(locale)
}

export async function readSolutionBySlug(locale: AppLocale, slug: string): Promise<SolutionDoc | null> {
  const list = await readSolutions(locale)
  return list.find((s) => s.slug === slug) ?? null
}

export async function readProducts(locale: AppLocale): Promise<ProductDoc[]> {
  try {
    const db = await getDb()
    const list = await db.collection<ProductDoc>('products').find({ locale }).sort({ order: 1 }).toArray()
    if (list.length) return list
  }
  catch (e) {
    console.warn('[readProducts] fallback', e)
  }
  return getMockProducts(locale)
}

export async function readProductBySlug(locale: AppLocale, slug: string): Promise<ProductDoc | null> {
  const list = await readProducts(locale)
  return list.find((p) => p.slug === slug) ?? null
}

export async function readResources(locale: AppLocale): Promise<ResourceDoc[]> {
  try {
    const db = await getDb()
    const list = await db.collection<ResourceDoc>('resources').find({ locale }).sort({ order: 1 }).toArray()
    if (list.length) return list
  }
  catch (e) {
    console.warn('[readResources] fallback', e)
  }
  return getMockResources(locale)
}

export async function readResourceBySlug(locale: AppLocale, slug: string): Promise<ResourceDoc | null> {
  const list = await readResources(locale)
  return list.find((r) => r.slug === slug) ?? null
}

export async function readNews(locale: AppLocale): Promise<NewsDoc[]> {
  try {
    const db = await getDb()
    const list = await db.collection<NewsDoc>('news').find({ locale }).sort({ order: 1 }).toArray()
    if (list.length) return list
  }
  catch (e) {
    console.warn('[readNews] fallback', e)
  }
  return getMockNews(locale)
}

export async function readNewsBySlug(locale: AppLocale, slug: string): Promise<NewsDoc | null> {
  const list = await readNews(locale)
  return list.find((n) => n.slug === slug) ?? null
}

export async function readAbout(locale: AppLocale): Promise<PageDoc> {
  try {
    const db = await getDb()
    const row = await db.collection<PageDoc>('pages').findOne({ locale, slug: 'about' })
    if (row) return row
  }
  catch (e) {
    console.warn('[readAbout] fallback', e)
  }
  return getMockAbout(locale)
}
