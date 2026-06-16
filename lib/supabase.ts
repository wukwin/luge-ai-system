import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

function createSupabaseClient() {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing Supabase environment variables: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set'
    )
  }
  return createClient(supabaseUrl, supabaseAnonKey)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let client: any = null

export function getSupabase() {
  if (!client) {
    client = createSupabaseClient()
  }
  return client as ReturnType<typeof createClient>
}
