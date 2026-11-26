import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Old address of the weekly image. It used to be served with a one-year cache, so the picture now lives at /weekly.png.
export function GET(request) {
  const res = NextResponse.redirect(new URL('/weekly.png', request.url), 307);
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
