import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Canonical callback is at /strava/callback (app/(auth)/strava/callback/route.ts).
// This route forwards any requests that land here with the query string preserved.
export function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const forwarded = new URL("/strava/callback", origin);
  forwarded.search = searchParams.toString();
  return NextResponse.redirect(forwarded);
}
