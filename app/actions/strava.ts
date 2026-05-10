"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { createServiceClient } from "@/lib/supabase/service";
import { refreshAccessToken, getActivities } from "@/lib/strava/client";

export async function syncActivities() {
  const cookieStore = await cookies();
  const athleteId = cookieStore.get("athlete_id")?.value;
  if (!athleteId) throw new Error("Not authenticated");

  const supabase = createServiceClient();

  const { data: tokenData } = await supabase
    .from("strava_tokens")
    .select("*")
    .eq("athlete_id", Number(athleteId))
    .single();

  if (!tokenData) throw new Error("No Strava tokens found");

  let accessToken = tokenData.access_token;
  const nowSeconds = Math.floor(Date.now() / 1000);

  // Refresh 5 minutes before expiry
  if (tokenData.expires_at < nowSeconds + 300) {
    const refreshed = await refreshAccessToken(tokenData.refresh_token);
    accessToken = refreshed.access_token;

    await supabase
      .from("strava_tokens")
      .update({
        access_token: refreshed.access_token,
        refresh_token: refreshed.refresh_token,
        expires_at: refreshed.expires_at,
        updated_at: new Date().toISOString(),
      })
      .eq("athlete_id", Number(athleteId));
  }

  const thirtyDaysAgo = Math.floor(Date.now() / 1000) - 30 * 24 * 60 * 60;
  const activities = await getActivities(accessToken, thirtyDaysAgo);

  if (activities.length > 0) {
    await supabase.from("activities").upsert(
      activities.map((a) => ({
        id: a.id,
        athlete_id: Number(athleteId),
        name: a.name,
        type: a.type,
        sport_type: a.sport_type ?? null,
        distance: a.distance ?? null,
        moving_time: a.moving_time ?? null,
        elapsed_time: a.elapsed_time ?? null,
        start_date: a.start_date ?? null,
        start_date_local: a.start_date_local ?? null,
        total_elevation_gain: a.total_elevation_gain ?? null,
        average_speed: a.average_speed ?? null,
        max_speed: a.max_speed ?? null,
        average_heartrate: a.average_heartrate ?? null,
        max_heartrate: a.max_heartrate ?? null,
        raw: a as unknown as Record<string, unknown>,
        updated_at: new Date().toISOString(),
      }))
    );
  }

  revalidatePath("/dashboard");
}
