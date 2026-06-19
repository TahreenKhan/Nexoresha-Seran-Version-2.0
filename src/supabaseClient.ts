import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Verify that keys are properly set and are not placeholder values
export const isSupabaseConfigured = (): boolean => {
  return (
    !!supabaseUrl &&
    !!supabaseAnonKey &&
    supabaseUrl !== 'https://your-project-id.supabase.co' &&
    supabaseAnonKey !== 'your-anon-key-here'
  );
};

if (!isSupabaseConfigured()) {
  console.warn(
    '⚠️ Supabase configuration is missing or using placeholder values in your .env file.\n' +
    'Nexoresha Seran is running in OFFLINE fallback mode using localStorage. All CRUD operations will be local.\n' +
    'To connect your database, please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.'
  );
}

// Create the Supabase client instance
// If not configured, we pass empty strings to prevent the library from crashing on initialization
export const supabase = createClient(
  isSupabaseConfigured() ? supabaseUrl : 'https://placeholder.supabase.co',
  isSupabaseConfigured() ? supabaseAnonKey : 'placeholder'
);
