import { getStravaAuthUrl } from "@/lib/strava/client";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const cookieStore = await cookies();
  if (cookieStore.get("athlete_id")?.value) redirect("/dashboard");

  const { error } = await searchParams;
  const appUrl =
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const stravaAuthUrl = getStravaAuthUrl(
    `${appUrl}/strava/callback`
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <main className="flex flex-col items-center gap-8 p-8 text-center">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">
          Nathan Coach
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-sm">
          Connect your Strava account to start analysing your training.
        </p>
        {error && (
          <p className="text-red-600 text-sm">
            Strava authorization failed — please try again.
          </p>
        )}
        <a
          href={stravaAuthUrl}
          className="px-6 py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors"
        >
          Connect Strava
        </a>
      </main>
    </div>
  );
}
