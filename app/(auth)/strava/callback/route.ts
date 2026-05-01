import { NextRequest, NextResponse } from "next/server";

// Strava OAuth callback — implementation coming soon
export async function GET(_req: NextRequest) {
  return NextResponse.json({ message: "Strava callback — not yet implemented" });
}
