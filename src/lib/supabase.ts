/**
 * Supabase connection settings for the mobile app.
 *
 * Milestone 2 adds the client itself (see https://docs.expo.dev/guides/using-supabase/).
 * Values come from EXPO_PUBLIC_* env vars in `.env.local` (gitignored); see `.env.example`.
 * Only the anon key belongs here. Never put the service_role key in the app.
 *
 * Expo inlines EXPO_PUBLIC_* values when it bundles, so read them with a literal
 * `process.env.EXPO_PUBLIC_...` and pass them in, which also keeps this testable.
 */
export type SupabaseConfig = {
  url: string;
  anonKey: string;
  isConfigured: boolean;
};

export function toSupabaseConfig(url?: string, anonKey?: string): SupabaseConfig {
  const cleanUrl = (url ?? '').trim();
  const cleanKey = (anonKey ?? '').trim();
  return { url: cleanUrl, anonKey: cleanKey, isConfigured: cleanUrl !== '' && cleanKey !== '' };
}

export function getSupabaseConfig(): SupabaseConfig {
  return toSupabaseConfig(
    process.env.EXPO_PUBLIC_SUPABASE_URL,
    process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  );
}
