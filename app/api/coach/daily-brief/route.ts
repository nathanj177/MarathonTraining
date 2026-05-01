import { NextRequest, NextResponse } from "next/server";

// AI daily brief (train / modify / rest) — implementation coming soon
export async function GET(_req: NextRequest) {
  return NextResponse.json({ message: "Daily brief — not yet implemented" });
}
