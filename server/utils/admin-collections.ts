import { createError } from 'h3'

export const ADMIN_COLLECTIONS = [
  'solutions',
  'products',
  'resources',
  'news',
  'site_settings',
  'pages',
] as const

export type AdminCollection = (typeof ADMIN_COLLECTIONS)[number]

export function assertCollection(name: string | undefined): AdminCollection {
  if (!name || !ADMIN_COLLECTIONS.includes(name as AdminCollection)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid collection' })
  }
  return name as AdminCollection
}
