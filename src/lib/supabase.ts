import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('CRITICAL: Supabase environment variables are missing! Check your .env file.');
}

export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null as any; // Cast to any to avoid complex null checks everywhere for now, but logged error will be visible

/**
 * Logically rigorous error handling helper for Supabase queries
 */
export async function handleSupabaseError<T>(promise: any): Promise<T> {
  const { data, error } = await promise;
  if (error) {
    console.error('Supabase Error:', error);
    throw new Error(error.message || 'An unknown error occurred with Supabase');
  }
  return data as T;
}
