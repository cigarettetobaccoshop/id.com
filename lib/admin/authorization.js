import { createClient } from '@supabase/supabase-js'
import { ADMIN_UUID } from './constants'
import { ADMIN_SUPABASE_PUBLISHABLE_KEY, ADMIN_SUPABASE_URL } from './supabaseConfig'

export function getBearerToken(req) {
  const value = req.headers.authorization || ''
  return value.startsWith('Bearer ') ? value.slice(7).trim() : ''
}

export function createAuthClient() {
  return createClient(ADMIN_SUPABASE_URL, ADMIN_SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

export async function verifyAdminToken(token) {
  if (!token) return null
  const { data: { user }, error } = await createAuthClient().auth.getUser(token)
  if (error || !user || user.id !== ADMIN_UUID) return null
  return user
}


export function createAdminDataClient(token) {
  if (!token) throw new Error('Missing admin access token')
  return createClient(ADMIN_SUPABASE_URL, ADMIN_SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: 'Bearer ' + token } },
  })
}
export async function requireAdmin(req) {
  return verifyAdminToken(getBearerToken(req))
}
