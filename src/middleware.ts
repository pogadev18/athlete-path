import { NextRequest, NextResponse } from 'next/server'
import { appConfig } from '@/app-config'

export const config = { 
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}

export async function middleware(request: NextRequest) {
  // MAINTENANCE MODE MIDDLEWARE
  // This middleware redirects all routes to the maintenance page when app is in maintenance mode
  // To disable: Change appConfig.mode to 'live' in /src/app-config.tsx
  
  if (appConfig.mode === 'maintenance') {
    const url = request.nextUrl.clone()
    
    // Allow the root path to serve the maintenance page
    if (url.pathname === '/') {
      return NextResponse.next()
    }
    
    // Redirect all other paths to the root (which shows maintenance page)
    url.pathname = '/'
    return NextResponse.redirect(url)
  }
  
  return NextResponse.next()
}
