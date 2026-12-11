import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Server-only Supabase client using the secret key.
// Only import this from server actions / server components.
// Created lazily so a missing env var fails the request, not the build.
let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (client) return client;

  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secretKey) {
    throw new Error('Missing SUPABASE_URL or SUPABASE_SECRET_KEY');
  }

  client = createClient(url, secretKey, { auth: { persistSession: false } });
  return client;
}
