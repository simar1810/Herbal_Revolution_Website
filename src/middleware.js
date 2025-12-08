import { NextResponse } from 'next/server';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.wellnessz.herbalrevolution';
const APP_STORE_URL =
  'https://apps.apple.com/us/app/wellnessz/id6478812964';

const IOS_REGEX = /iPhone|iPad|iPod/i;
const ANDROID_REGEX = /Android/i;

export function middleware(request) {
  const pathname = request.nextUrl.pathname;
  
  // Only redirect if the path is exactly '/app', not '/app/something'
  if (pathname === '/app') {
    const userAgent = request.headers.get('user-agent') || '';

    if (IOS_REGEX.test(userAgent)) {
      return NextResponse.redirect(APP_STORE_URL, { status: 302 });
    }

    if (ANDROID_REGEX.test(userAgent)) {
      return NextResponse.redirect(PLAY_STORE_URL, { status: 302 });
    }
  }

  // For any other path (including /app/loginClient, etc.), let it pass through
  // This allows deep linking to work - Play Store/App Store will handle the deep link
  return NextResponse.next();
}

export const config = {
  matcher: ['/app/:path*'],
};

