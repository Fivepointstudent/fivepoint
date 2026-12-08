/**
 * Public (browser-safe) environment values.
 * Only NEXT_PUBLIC_* values may appear here. Secrets belong in server-only modules.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

/** False until Supabase keys are added — lets the UI run locally before Stage 2. */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);
