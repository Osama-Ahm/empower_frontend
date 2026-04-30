import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Mocked auth middleware — always allows access in development
// Swap for real JWT/cookie verification before production
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // In production: check session cookie and redirect accordingly
  // const token = request.cookies.get('session')?.value
  // if (!token && pathname.startsWith('/admin')) return NextResponse.redirect(new URL('/login', request.url))
  // if (!token && pathname.startsWith('/app')) return NextResponse.redirect(new URL('/login', request.url))

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/app/:path*'],
}
