export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://xvqhoucznxvubrnjfges.supabase.co';

export const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_YeC7RGDU8tFAQ0wQbbAbZA_e4vmCgZE';

export function getSupabaseHeaders(extra: Record<string, string> = {}): Record<string, string> {
  return {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
    Accept: 'application/json',
    ...extra,
  };
}
