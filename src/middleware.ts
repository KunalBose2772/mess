import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET_STRING = process.env.JWT_SECRET;

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only intercept /admin routes
  if (pathname.startsWith('/admin')) {
    const sessionToken = req.cookies.get('admin_session')?.value;
    let isAuthenticated = false;

    if (sessionToken && JWT_SECRET_STRING) {
      try {
        await jwtVerify(sessionToken, new TextEncoder().encode(JWT_SECRET_STRING));
        isAuthenticated = true;
      } catch {
        isAuthenticated = false;
      }
    }

    // If on /admin/login and authenticated, redirect to /admin dashboard
    if (pathname === '/admin/login') {
      if (isAuthenticated) {
        return NextResponse.redirect(new URL('/admin', req.url));
      }
      return NextResponse.next();
    }

    // If on any other /admin page and unauthenticated, redirect to login
    if (!isAuthenticated) {
      const loginUrl = new URL('/admin/login', req.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};

