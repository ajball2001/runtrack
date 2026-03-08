export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          display_name: string | null
          avatar_url: string | null
          unit_preference: 'miles' | 'km'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          display_name?: string | null
          avatar_url?: string | null
          unit_preference?: 'miles' | 'km'
          created_at?: string
          updated_at?: string
        }
        Update: {
          display_name?: string | null
          avatar_url?: string | null
          unit_preference?: 'miles' | 'km'
          updated_at?: string
        }
      }
      runs: {
        Row: {
          id: string
          user_id: string
          type: string
          label: string | null
          date: string
          duration: number
          distance: number | null
          unit: 'miles' | 'km'
          pace: string | null
          route_name: string | null
          notes: string | null
          gps: boolean
          manual_entry: boolean
          deleted: boolean
          deleted_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: string
          label?: string | null
          date: string
          duration: number
          distance?: number | null
          unit?: 'miles' | 'km'
          pace?: string | null
          route_name?: string | null
          notes?: string | null
          gps?: boolean
          manual_entry?: boolean
          deleted?: boolean
          deleted_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          type?: string
          label?: string | null
          date?: string
          duration?: number
          distance?: number | null
          unit?: 'miles' | 'km'
          pace?: string | null
          route_name?: string | null
          notes?: string | null
          gps?: boolean
          manual_entry?: boolean
          deleted?: boolean
          deleted_at?: string | null
          updated_at?: string
        }
      }
      lap_records: {
        Row: {
          id: string
          run_id: string
          user_id: string
          lap_number: number
          lap_time: number
          cumulative_time: number
          created_at: string
        }
        Insert: {
          id?: string
          run_id: string
          user_id: string
          lap_number: number
          lap_time: number
          cumulative_time: number
          created_at?: string
        }
        Update: never
      }
      journal_entries: {
        Row: {
          id: string
          run_id: string
          user_id: string
          feel: number | null
          feel_note: string | null
          effort: number | null
          body_chips: string[] | null
          body_note: string | null
          mood_before: number | null
          mood_after: number | null
          weather_impact: number | null
          weather_note: string | null
          pre_food: string | null
          fluids: boolean | null
          fluid_amount: string | null
          goal_progress: number | null
          goal_note: string | null
          highlight: string | null
          improve_chips: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          run_id: string
          user_id: string
          feel?: number | null
          feel_note?: string | null
          effort?: number | null
          body_chips?: string[] | null
          body_note?: string | null
          mood_before?: number | null
          mood_after?: number | null
          weather_impact?: number | null
          weather_note?: string | null
          pre_food?: string | null
          fluids?: boolean | null
          fluid_amount?: string | null
          goal_progress?: number | null
          goal_note?: string | null
          highlight?: string | null
          improve_chips?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          feel?: number | null
          feel_note?: string | null
          effort?: number | null
          body_chips?: string[] | null
          body_note?: string | null
          mood_before?: number | null
          mood_after?: number | null
          weather_impact?: number | null
          weather_note?: string | null
          pre_food?: string | null
          fluids?: boolean | null
          fluid_amount?: string | null
          goal_progress?: number | null
          goal_note?: string | null
          highlight?: string | null
          improve_chips?: string[] | null
          updated_at?: string
        }
      }
    }
  }
}
