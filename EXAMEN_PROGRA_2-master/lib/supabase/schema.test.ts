import { expect, test, describe } from 'vitest'
import { supabase } from './client'

const skipIntegrationTests = 
  !process.env.NEXT_PUBLIC_SUPABASE_URL || 
  process.env.NEXT_PUBLIC_SUPABASE_URL === 'https://example.supabase.co' ||
  !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY === 'test-key'

describe.runIf(!skipIntegrationTests)('Supabase Schema', () => {
  test('categories table should exist and have the correct structure', async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .limit(1)

    // If the table does not exist, it should return an error
    expect(error).toBeNull()
  })

  test('properties table should exist and have the correct structure', async () => {
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .limit(1)

    // If the table does not exist, it should return an error
    expect(error).toBeNull()
  })

  test('database should be seeded with categories and properties', async () => {
    const { count: categoryCount, error: catError } = await supabase
      .from('categories')
      .select('*', { count: 'exact', head: true })

    const { count: propertyCount, error: propError } = await supabase
      .from('properties')
      .select('*', { count: 'exact', head: true })

    expect(catError).toBeNull()
    expect(propError).toBeNull()
    expect(categoryCount).toBe(4)
    expect(propertyCount).toBe(30)
  })

  test('properties should have at least 5 images, geolocation, and amenities', async () => {
    const { data: properties, error } = await supabase
      .from('properties')
      .select('images, latitude, longitude, amenities')

    expect(error).toBeNull()
    expect(properties).not.toBeNull()

    properties?.forEach((prop) => {
      expect(prop.images).toBeInstanceOf(Array)
      expect((prop.images as any[]).length).toBeGreaterThanOrEqual(5)
      expect(prop.latitude).not.toBeNull()
      expect(prop.longitude).not.toBeNull()
      expect(prop.amenities).toBeInstanceOf(Array)
      expect((prop.amenities as any[]).length).toBeGreaterThan(0)
    })
  })

  test('property slugs should be unique and URL-friendly', async () => {
    const { data: slugs, error } = await supabase
      .from('properties')
      .select('slug')

    expect(error).toBeNull()
    expect(slugs).not.toBeNull()

    const slugSet = new Set()
    slugs?.forEach((s) => {
      expect(s.slug).toMatch(/^[a-z0-9-]+$/)
      expect(slugSet.has(s.slug)).toBe(false)
      slugSet.add(s.slug)
    })
  })
})
