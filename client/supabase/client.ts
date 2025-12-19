// Client-side supabase env helper (Vite environment access)
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
export const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '';

export const isUsingSupabase = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

export default {
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  isUsingSupabase,
};
