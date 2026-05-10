import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createServiceClient } from "@/lib/supabase/service";
import { syncActivities } from "@/app/actions/strava";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const athleteId = cookieStore.get("athlete_id")?.value;

  if (!athleteId) redirect("/");

  const supabase = createServiceClient();

  const [{ data: athlete }, { data: activities }] = await Promise.all([
    supabase
      .from("athletes")
      .select("firstname, lastname, profile")
      .eq("id", Number(athleteId))
      .single(),
    supabase
      .from("activities")
      .select(
        "id, name, type, sport_type, distance, moving_time, start_date_local"
      )
      .eq("athlete_id", Number(athleteId))
      .order("start_date_local", { ascending: false })
      .limit(30),
  ]);

  if (!athlete) redirect("/");

  return (
    <main className="max-w-3xl mx-auto p-8">
      <div className="flex items-center gap-4 mb-8">
        {athlete.profile && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={athlete.profile}
            alt="Profile"
            className="w-12 h-12 rounded-full"
          />
        )}
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          {athlete.firstname} {athlete.lastname}
        </h1>
      </div>

      <form action={syncActivities} className="mb-8">
        <button
          type="submit"
          className="px-4 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors"
        >
          Refresh activities
        </button>
      </form>

      {!activities || activities.length === 0 ? (
        <p className="text-zinc-500">
          No activities yet — click Refresh to sync the last 30 days.
        </p>
      ) : (
        <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {activities.map((a) => (
            <li key={a.id} className="py-4">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <p className="font-medium text-zinc-900 dark:text-zinc-50">
                    {a.name}
                  </p>
                  <p className="text-sm text-zinc-500">
                    {a.sport_type ?? a.type}
                  </p>
                </div>
                <div className="text-right text-sm text-zinc-600 dark:text-zinc-400 shrink-0">
                  {a.start_date_local && (
                    <p>
                      {new Date(a.start_date_local).toLocaleDateString(
                        undefined,
                        { month: "short", day: "numeric" }
                      )}
                    </p>
                  )}
                  {a.distance != null && (
                    <p>{(a.distance / 1000).toFixed(1)} km</p>
                  )}
                  {a.moving_time != null && (
                    <p>{formatDuration(a.moving_time)}</p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m ${String(s).padStart(2, "0")}s`;
}
