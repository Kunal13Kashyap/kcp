import { createClient, SupabaseClient } from '@supabase/supabase-js';

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      'The enquiry service is not connected yet. Please contact us directly by phone or email.'
    );
  }

  if (!client) {
    client = createClient(url, anonKey);
  }
  return client;
}
