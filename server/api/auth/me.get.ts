import { assertAdmin } from '../../utils/admin-token'

export default defineEventHandler(async (event) => {
  await assertAdmin(event)
  return { ok: true, role: 'admin' as const }
})
