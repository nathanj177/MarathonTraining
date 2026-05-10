// Hand-written until `supabase gen types` is wired into CI.
// Requires `Relationships` on each table — that's what @supabase/postgrest-js GenericTable expects.
export type Database = {
  public: {
    Tables: {
      athletes: {
        Row: {
          id: number
          username: string | null
          firstname: string | null
          lastname: string | null
          profile: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: number
          username?: string | null
          firstname?: string | null
          lastname?: string | null
          profile?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          username?: string | null
          firstname?: string | null
          lastname?: string | null
          profile?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      strava_tokens: {
        Row: {
          id: string
          athlete_id: number
          access_token: string
          refresh_token: string
          expires_at: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          athlete_id: number
          access_token: string
          refresh_token: string
          expires_at: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          access_token?: string
          refresh_token?: string
          expires_at?: number
          updated_at?: string
        }
        Relationships: []
      }
      activities: {
        Row: {
          id: number
          athlete_id: number
          name: string
          type: string
          sport_type: string | null
          distance: number | null
          moving_time: number | null
          elapsed_time: number | null
          start_date: string | null
          start_date_local: string | null
          total_elevation_gain: number | null
          average_speed: number | null
          max_speed: number | null
          average_heartrate: number | null
          max_heartrate: number | null
          raw: Record<string, unknown> | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: number
          athlete_id: number
          name: string
          type: string
          sport_type?: string | null
          distance?: number | null
          moving_time?: number | null
          elapsed_time?: number | null
          start_date?: string | null
          start_date_local?: string | null
          total_elevation_gain?: number | null
          average_speed?: number | null
          max_speed?: number | null
          average_heartrate?: number | null
          max_heartrate?: number | null
          raw?: Record<string, unknown> | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          type?: string
          sport_type?: string | null
          distance?: number | null
          moving_time?: number | null
          elapsed_time?: number | null
          start_date?: string | null
          start_date_local?: string | null
          total_elevation_gain?: number | null
          average_speed?: number | null
          max_speed?: number | null
          average_heartrate?: number | null
          max_heartrate?: number | null
          raw?: Record<string, unknown> | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}
