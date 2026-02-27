import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
  const token = request.cookies.get('jwt_token')?.value;
  const { pathname } = request.nextUrl;

  // Define routes that require authentication
  const protectedRoutes = ['/admin', '/checkout'];
  const adminRoutes = ['/admin'];
  const publicRoutes = ['/admin/login', '/admin/register', '/login', '/register'];

  // 1. If it's a public route, allow access (don't redirect even if token exists)
  if (publicRoutes.some(route => pathname === route)) {
    return NextResponse.next();
  }

  // 2. Redirect to login if trying to access protected routes without a token
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  
  if (isProtectedRoute && !token) {
    const url = request.nextUrl.clone();
    if (pathname.startsWith('/admin')) {
      url.pathname = '/admin/login';
    } else {
      url.pathname = '/login';
    }
    return NextResponse.redirect(url);
  }

  // Example: Protect admin routes based on a role (this would typically come from the token payload)
  // For now, we'll assume a token implies a non-admin, and a specific admin token for admin routes.
  // In a real application, you would decode the JWT token here and check the user's role.
  if (adminRoutes.some(route => pathname.startsWith(route))) {
    // Placeholder for role-based check
    // If user is not admin, redirect to homepage or a forbidden page
    // if (!userIsAdmin(token)) {
    //   const url = request.nextUrl.clone();
    //   url.pathname = '/'; // Or '/403'
    //   return NextResponse.redirect(url);
    // }
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/admin', '/admin/:path*', '/checkout', '/login', '/register'], // Apply middleware to these paths
};
