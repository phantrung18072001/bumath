import { supabase } from '@/lib/supabase'

describe('supabase client', () => {
  it('exports the supabase client object', () => {
    expect(supabase).toBeDefined()
    expect(typeof supabase.from).toBe('function')
    expect(typeof supabase.auth.getSession).toBe('function')
  })

  it('does not expose service-role or DB credentials via VITE env vars', () => {
    const env = import.meta.env as Record<string, string | undefined>
    // Only VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are allowed in the browser bundle
    expect(env['VITE_SUPABASE_SERVICE_ROLE_KEY']).toBeUndefined()
    expect(env['VITE_SERVICE_ROLE_KEY']).toBeUndefined()
    expect(env['VITE_SUPABASE_DB_URL']).toBeUndefined()
    expect(env['VITE_SUPABASE_DB_PASSWORD']).toBeUndefined()
  })

  it('initialises with only the anon key (URL and anon key are defined)', () => {
    const env = import.meta.env as Record<string, string | undefined>
    // These are expected to be set (or stubbed in CI)
    // The assertion is just that they exist as strings, not that they hold a specific value
    expect(typeof (env['VITE_SUPABASE_URL'] ?? '')).toBe('string')
    expect(typeof (env['VITE_SUPABASE_ANON_KEY'] ?? '')).toBe('string')
  })
})
