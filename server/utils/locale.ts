import { getHeader, getQuery } from 'h3'
import type { H3Event } from 'h3'
import type { AppLocale } from '../types/content'

const allowed: AppLocale[] = ['zh-CN', 'en', 'kk']

export function parseLocale(input: string | undefined | null): AppLocale {
  if (!input) return 'zh-CN'
  const v = input.trim()
  if (allowed.includes(v as AppLocale)) return v as AppLocale
  return 'zh-CN'
}

export function getLocaleFromEvent(event: H3Event): AppLocale {
  const q = getQuery(event)
  if (q.locale) return parseLocale(String(q.locale))
  const x = getHeader(event, 'x-locale')
  if (x) return parseLocale(x)
  return 'zh-CN'
}
