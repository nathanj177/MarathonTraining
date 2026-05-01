export type { Database } from "./supabase";
export type { StravaActivity, StravaAthlete, StravaToken } from "./strava";

export interface CheckIn {
  id: string;
  user_id: string;
  date: string;
  sleep_score: number;        // 1–10
  body_battery: number;       // 1–100 (Garmin-style)
  soreness: number;           // 1–10
  mood: number;               // 1–10
  notes?: string;
  created_at: string;
}

export interface TrainingPlan {
  id: string;
  user_id: string;
  goal_date: string;          // 2026-08-16
  goal_time_minutes: number;  // 240 = sub-4hr
  weeks: TrainingWeek[];
  created_at: string;
}

export interface TrainingWeek {
  week_number: number;
  start_date: string;
  end_date: string;
  target_mileage_km: number;
  sessions: TrainingSession[];
}

export interface TrainingSession {
  day: string;
  type: "easy" | "tempo" | "intervals" | "long" | "rest" | "cross";
  description: string;
  target_distance_km?: number;
  target_duration_minutes?: number;
}

export interface DailyBrief {
  date: string;
  recommendation: "train" | "modify" | "rest";
  summary: string;
  reasoning: string;
  modified_session?: Partial<TrainingSession>;
}

export interface WeeklyReview {
  week_number: number;
  goal_viability_score: number; // 0–100
  summary: string;
  key_observations: string[];
  next_week_guidance: string;
}
