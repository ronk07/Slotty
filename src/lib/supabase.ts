import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export type Database = {
  public: {
    Tables: {
      clinics: {
        Row: {
          id: string
          name: string
          email: string
          plan: 'starter' | 'pro' | 'commission'
          api_key: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          plan?: 'starter' | 'pro' | 'commission'
          api_key?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          plan?: 'starter' | 'pro' | 'commission'
          api_key?: string | null
          created_at?: string
        }
      }
      appointments: {
        Row: {
          id: string
          clinic_id: string
          time: string
          status: 'booked' | 'canceled' | 'open'
          price: number
          discount: number | null
          created_at: string
        }
        Insert: {
          id?: string
          clinic_id: string
          time: string
          status?: 'booked' | 'canceled' | 'open'
          price: number
          discount?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          clinic_id?: string
          time?: string
          status?: 'booked' | 'canceled' | 'open'
          price?: number
          discount?: number | null
          created_at?: string
        }
      }
      customers: {
        Row: {
          id: string
          clinic_id: string
          name: string
          phone: string
          email: string
          location_lat: number | null
          location_lng: number | null
          created_at: string
        }
        Insert: {
          id?: string
          clinic_id: string
          name: string
          phone: string
          email: string
          location_lat?: number | null
          location_lng?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          clinic_id?: string
          name?: string
          phone?: string
          email?: string
          location_lat?: number | null
          location_lng?: number | null
          created_at?: string
        }
      }
      rules: {
        Row: {
          id: string
          clinic_id: string
          time_threshold: number
          discount_percent: number
          channels: string[]
          active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          clinic_id: string
          time_threshold: number
          discount_percent: number
          channels: string[]
          active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          clinic_id?: string
          time_threshold?: number
          discount_percent?: number
          channels?: string[]
          active?: boolean
          created_at?: string
        }
      }
      analytics: {
        Row: {
          id: string
          clinic_id: string
          filled_slots: number
          revenue_recovered: number
          conversion_rate: number
          date: string
          created_at: string
        }
        Insert: {
          id?: string
          clinic_id: string
          filled_slots: number
          revenue_recovered: number
          conversion_rate: number
          date: string
          created_at?: string
        }
        Update: {
          id?: string
          clinic_id?: string
          filled_slots?: number
          revenue_recovered?: number
          conversion_rate?: number
          date?: string
          created_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          appointment_id: string
          customer_id: string
          channel: 'sms' | 'email' | 'push'
          message_text: string
          sent_at: string
        }
        Insert: {
          id?: string
          appointment_id: string
          customer_id: string
          channel: 'sms' | 'email' | 'push'
          message_text: string
          sent_at?: string
        }
        Update: {
          id?: string
          appointment_id?: string
          customer_id?: string
          channel?: 'sms' | 'email' | 'push'
          message_text?: string
          sent_at?: string
        }
      }
    }
  }
}
