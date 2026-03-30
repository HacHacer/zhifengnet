import { SignJWT, jwtVerify } from 'jose'
import { createError, deleteCookie, getCookie, setCookie } from 'h3'
import type { H3Event } from 'h3'

const COOKIE = 'zhifeng_admin'

export async function signAdminJwt(secret: string): Promise<string> {
  const key = new TextEncoder().encode(secret)
  return new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(key)
}

export async function verifyAdminJwt(token: string, secret: string): Promise<boolean> {
  try {
    const key = new TextEncoder().encode(secret)
    const { payload } = await jwtVerify(token, key)
    return payload.role === 'admin'
  }
  catch {
    return false
  }
}

export function getAdminToken(event: H3Event): string | undefined {
  return getCookie(event, COOKIE)
}

export async function assertAdmin(event: H3Event): Promise<void> {
  const config = useRuntimeConfig()
  const token = getAdminToken(event)
  if (!token || !(await verifyAdminJwt(token, config.jwtSecret as string))) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }
}

export async function setAdminCookie(event: H3Event, token: string): Promise<void> {
  setCookie(event, COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })
}

export function clearAdminCookie(event: H3Event): void {
  deleteCookie(event, COOKIE, { path: '/' })
}
