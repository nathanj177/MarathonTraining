import { NextRequest, NextResponse } from "next/server";

// Manual Strava activity sync — implementation coming soon
export async function POST(_req: NextRequest) {
  return NextResponse.json({ message: "Strava sync — not yet implemented" });
}
