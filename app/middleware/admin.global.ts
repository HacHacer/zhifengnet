function isAdminPath(path: string) {
  if (path.startsWith('/admin')) return true
  return /^\/(en|kk)\/admin/.test(path)
}

function isAdminLogin(path: string) {
  return path === '/admin/login' || path === '/en/admin/login' || path === '/kk/admin/login'
}

export default defineNuxtRouteMiddleware(async (to) => {
  if (!isAdminPath(to.path)) return
  if (isAdminLogin(to.path)) return
  const headers = import.meta.server ? useRequestHeaders(['cookie']) : undefined
  try {
    await $fetch('/api/auth/me', { headers, credentials: 'include' })
  }
  catch {
    const localePrefix = to.path.match(/^\/(en|kk)\//)?.[1]
    const loginPath = localePrefix ? `/${localePrefix}/admin/login` : '/admin/login'
    return navigateTo(loginPath)
  }
})
