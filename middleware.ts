import { NextResponse } from 'next/server'
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import type { NextRequest } from 'next/server'

import { ADMIN_UUID } from './lib/admin/constants'
import { ADMIN_SUPABASE_PUBLISHABLE_KEY, ADMIN_SUPABASE_URL } from './lib/admin/supabaseConfig'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient(
    { req, res },
    {
      supabaseUrl: ADMIN_SUPABASE_URL,
      supabaseKey: ADMIN_SUPABASE_PUBLISHABLE_KEY,
    },
  )
  const path = req.nextUrl.pathname

  if (path.startsWith('/admin')) {
    try {
      const { data: { user }, error } = await supabase.auth.getUser()
      if (error || !user) return NextResponse.redirect(new URL('/login?next=/admin/dashboard', req.url))
      if (user.id !== ADMIN_UUID) return NextResponse.redirect(new URL('/', req.url))
      res.headers.set('Cache-Control', 'private, no-store')
    } catch (err) {
      console.error('Supabase admin middleware error', err)
      return NextResponse.redirect(new URL('/login?next=/admin/dashboard', req.url))
    }
  }

  return res
}

export const config = {
  matcher: ['/admin/:path*'],
}
