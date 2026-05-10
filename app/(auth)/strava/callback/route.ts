import { NextRequest, NextResponse } from "next/server";
import { exchangeCodeForTokens } from "@/lib/strava/client";
import { createServiceClient } from "@/lib/supabase/service";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const error = searchParams.get("error");

  if (error || !code) {
    return NextResponse.redirect(
      new URL("/?error=strava_auth_failed", origin)
    );
  }

  try {
    const redirectUri = `${origin}/strava/callback`;
    const tokens = await exchangeCodeForTokens(code, redirectUri);
    const { athlete } = tokens;

    const supabase = createServiceClient();

    const { error: athleteError } = await supabase.from("athletes").upsert({
      id: athlete.id,
      username: athlete.username,
      firstname: athlete.firstname,
      lastname: athlete.lastname,
      profile: athlete.profile,
      updated_at: new Date().toISOString(),
    });

    if (athleteError) throw athleteError;

    const { error: tokenError } = await supabase
      .from("strava_tokens")
      .upsert(
        {
          athlete_id: athlete.id,
          access_token: tokens.access_token,
          refresh_token: tokens.refresh_token,
          expires_at: tokens.expires_at,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "athlete_id" }
      );

    if (tokenError) throw tokenError;

    const response = NextResponse.redirect(new URL("/dashboard", origin));
    response.cookies.set("athlete_id", athlete.id.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
    });
    return response;
  } catch (err) {
    console.error("Strava OAuth error:", err);
    return NextResponse.redirect(
      new URL("/?error=strava_auth_failed", origin)
    );
  }
}
