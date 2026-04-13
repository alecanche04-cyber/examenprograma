import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createBrowserClient } from '@supabase/ssr'

// We need to mock createBrowserClient because it uses browser globals
vi.mock('@supabase/ssr', () => ({
  createBrowserClient: vi.fn(() => ({})),
}))

describe('Supabase Client', () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co'
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY = 'test-key'
    vi.clearAllMocks()
    vi.resetModules()
  })

  it('should create a browser client with correct environment variables', async () => {
    // Import the client (which should trigger createBrowserClient)
    const { supabase } = await import('./client')

    expect(createBrowserClient).toHaveBeenCalledWith(
      'https://example.supabase.co',
      'test-key'
    )
    expect(supabase).toBeDefined()
  })
})
