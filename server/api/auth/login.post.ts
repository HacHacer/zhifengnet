import bcrypt from 'bcryptjs'
import { readBody } from 'h3'
import { setAdminCookie, signAdminJwt } from '../../utils/admin-token'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ username?: string; password?: string }>(event)
  const config = useRuntimeConfig()
  const user = config.adminUsername as string
  const hash = (config.adminPasswordHash as string) || ''
  if (!body?.username || !body?.password) {
    throw createError({ statusCode: 400, statusMessage: 'Missing credentials' })
  }
  if (body.username !== user) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })
  }
  if (!hash || !bcrypt.compareSync(body.password, hash)) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })
  }
  const token = await signAdminJwt(config.jwtSecret as string)
  await setAdminCookie(event, token)
  return { ok: true }
})
