import { createClient } from '@supabase/supabase-js';

// Server-only Supabase client using the secret key
// This should only be used in server components and server actions
const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY!;

if (!supabaseUrl || !supabaseSecretKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseSecretKey);
