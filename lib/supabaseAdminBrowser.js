import { createBrowserSupabaseClient } from '@supabase/auth-helpers-nextjs'
import { ADMIN_SUPABASE_PUBLISHABLE_KEY, ADMIN_SUPABASE_URL } from './admin/supabaseConfig'

let client

export function getAdminSupabase() {
  if (typeof window === 'undefined') return null
  if (!client) {
    client = createBrowserSupabaseClient({
      supabaseUrl: ADMIN_SUPABASE_URL,
      supabaseKey: ADMIN_SUPABASE_PUBLISHABLE_KEY,
    })
  }
  return client
}
