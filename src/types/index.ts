export type Clinic = {
  id: string
  name: string
  email: string
  plan: 'starter' | 'pro' | 'commission'
  api_key?: string | null
  created_at: string
}

export type Appointment = {
  id: string
  clinic_id: string
  time: string
  status: 'booked' | 'canceled' | 'open'
  price: number
  discount?: number | null
  created_at: string
}

export type Customer = {
  id: string
  clinic_id: string
  name: string
  phone: string
  email: string
  location_lat?: number | null
  location_lng?: number | null
  created_at: string
}

export type Rule = {
  id: string
  clinic_id: string
  time_threshold: number
  discount_percent: number
  channels: string[]
  active: boolean
  created_at: string
}

export type Analytics = {
  id: string
  clinic_id: string
  filled_slots: number
  revenue_recovered: number
  conversion_rate: number
  date: string
  created_at: string
}

export type Message = {
  id: string
  appointment_id: string
  customer_id: string
  channel: 'sms' | 'email' | 'push'
  message_text: string
  sent_at: string
}
