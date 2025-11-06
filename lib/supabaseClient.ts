import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Contact = {
  id: string
  platform: 'whatsapp' | 'facebook' | 'instagram'
  profile_name: string | null
  profile_url: string | null
  phone: string | null
  business_name: string | null
  contact_person: string
  response: 'no_response' | 'interested' | 'not_interested' | 'follow_up'
  notes: string | null
  contacted_at: string
  created_at: string
  updated_at: string
}

