import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { SavedPropertiesGrid } from './SavedPropertiesGrid'
import { Property } from '@/types/property'

describe('SavedPropertiesGrid', () => {
  const mockProperties: Property[] = [
    {
      id: '1',
      title: 'The Glass Pavilion',
      description: 'Test description',
      price: 2450000,
      location: 'Montecito, California',
      bedrooms: 4,
      bathrooms: 3.5,
      area: 3200,
      images: ['https://example.com/image1.jpg'],
      type: 'Villa',
      amenities: ['Pool'],
      isFeatured: true,
      status: 'Sale',
      agent: { name: 'Test Agent', email: 'test@example.com' }
    }
  ]

  it('renders properties correctly', () => {
    render(<SavedPropertiesGrid properties={mockProperties} />)
    expect(screen.getByText('The Glass Pavilion')).toBeDefined()
    expect(screen.getByText('$2,450,000')).toBeDefined()
  })

  it('renders empty state when no properties', () => {
    render(<SavedPropertiesGrid properties={[]} />)
    expect(screen.getByText(/No saved properties/i)).toBeDefined()
  })
})
