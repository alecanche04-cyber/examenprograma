import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createServerClient } from '@supabase/ssr'

vi.mock('@supabase/ssr', () => ({
  createServerClient: vi.fn(() => ({})),
}))

vi.mock('next/headers', () => ({
  cookies: vi.fn(async () => ({
    getAll: vi.fn(() => []),
    set: vi.fn(),
    delete: vi.fn(),
  })),
}))

describe('Supabase Server Client', () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co'
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY = 'test-key'
    vi.clearAllMocks()
    vi.resetModules()
  })

  it('should create a server client with correct configuration', async () => {
    const { createClient } = await import('./server')
    const client = await createClient()

    expect(createServerClient).toHaveBeenCalled()
    expect(client).toBeDefined()
  })
})
