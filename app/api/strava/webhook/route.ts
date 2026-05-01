import { NextRequest, NextResponse } from "next/server";

// Strava webhook subscription endpoint — implementation coming soon
export async function GET(_req: NextRequest) {
  return NextResponse.json({ message: "Strava webhook — not yet implemented" });
}

export async function POST(_req: NextRequest) {
  return NextResponse.json({ message: "Strava webhook — not yet implemented" });
}
