import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const session = request.cookies.get('admin-session');
    const isLoginPage = request.nextUrl.pathname === '/login';
    const isUploads = request.nextUrl.pathname.startsWith('/uploads');
    const isPublicApi = request.nextUrl.pathname.startsWith('/api/config') ||
        request.nextUrl.pathname.startsWith('/api/devices') ||
        request.nextUrl.pathname.startsWith('/api/health');
    const isOptions = request.method === 'OPTIONS';

    const response = NextResponse.next();

    // Credentialed CORS is restricted to explicitly trusted origins.
    const origin = request.headers.get('origin');
    const trustedOrigins = (process.env.CORS_ALLOWED_ORIGINS || '').split(',').map(value => value.trim()).filter(Boolean);
    const trusted = !!origin && (origin === request.nextUrl.origin || trustedOrigins.includes(origin));
    if (origin && !trusted && !['GET', 'HEAD', 'OPTIONS'].includes(request.method) && session) {
        return NextResponse.json({ success: false, message: 'Origin not allowed' }, { status: 403 });
    }
    if (isPublicApi || isUploads || isOptions) {
        response.headers.set('Access-Control-Allow-Origin', trusted && origin ? origin : '*');
        response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-clock-client, x-device-id');
        response.headers.append('Vary', 'Origin');
        if (trusted) response.headers.set('Access-Control-Allow-Credentials', 'true');
    }

    // Handle OPTIONS early
    if (isOptions) {
        return new NextResponse(null, {
            status: 204,
            headers: response.headers
        });
    }

    // Auth logic
    if (isLoginPage && session) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    if (!session && !isLoginPage && !isPublicApi && !isUploads && !request.nextUrl.pathname.startsWith('/api/auth')) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    return response;
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!_next/static|_next/image|favicon.ico|uploads|api/media|api/upload).*)',
    ],
};
