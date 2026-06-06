import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const authRoutes = ['/login', '/register', '/forgot-password', '/reset-password'];
const publicPrefixes = [...authRoutes, '/register/', '/forgot-password/'];

function isPublicPath(pathname: string) {
  return publicPrefixes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get('better-auth.session_token');

  if (pathname === '/') {
    if (sessionCookie) {
      return NextResponse.redirect(new URL('/user', request.url));
    }
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (!isPublicPath(pathname) && !sessionCookie) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (sessionCookie && authRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/user', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
};
