import { toSupabaseConfig } from '@/lib/supabase';

describe('toSupabaseConfig', () => {
  it('is not configured when values are missing', () => {
    expect(toSupabaseConfig(undefined, undefined).isConfigured).toBe(false);
    expect(toSupabaseConfig('https://example.supabase.co', '').isConfigured).toBe(false);
  });

  it('is configured when both values are set, and trims them', () => {
    expect(toSupabaseConfig(' https://example.supabase.co ', ' test-anon-key ')).toEqual({
      url: 'https://example.supabase.co',
      anonKey: 'test-anon-key',
      isConfigured: true,
    });
  });
});
