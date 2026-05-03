import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose' // Standard for Next.js Edge runtime

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value
  const { pathname } = request.nextUrl

  // 1. If no token and trying to access protected routes
  if (!token && (pathname.startsWith('/dashboard') || pathname.startsWith('/admin') 
    || pathname.startsWith('/me') || pathname.startsWith('/edituser') || pathname.startsWith('/verifyemail') || pathname.startsWith('/about'))) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  try {
    if (token) {
      // 2. Verify the JWT
      const secret = new TextEncoder().encode(process.env.TOKEN_SECRET!)
      const { payload } = await jwtVerify(token, secret)

      // 3. Role-Based Access Control
      // payload contains { id, name, email, role } from your login API
      if (pathname.startsWith('/admin') && payload.role !== 'user') {
        return NextResponse.redirect(new URL('/dashboard', request.url))
      }

      // 4. Redirect logged-in users away from login page
      if (pathname === '/login') {
        return NextResponse.redirect(new URL('/dashboard', request.url))
      }
    } 
  } catch (error) {
    // If token is expired or invalid, clear it and redirect to login
    const response = NextResponse.redirect(new URL('/login', request.url))
    response.cookies.delete('token')
    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*', 
    '/admin/:path*', 
    '/login',
    '/me',
    '/edituser',
    '/about/:path*',
    '/verifyemail'
  ],
}