import { describe, it, expect } from 'vitest'
import { mockUsers } from './mock-data'

describe('Mock Users Data', () => {
  it('should have a list of mock users with required fields', () => {
    expect(mockUsers).toBeDefined()
    expect(mockUsers.length).toBeGreaterThan(0)
    
    const user = mockUsers[0]
    expect(user).toHaveProperty('id')
    expect(user).toHaveProperty('name')
    expect(user).toHaveProperty('email')
    expect(user).toHaveProperty('role')
    expect(user).toHaveProperty('status')
    expect(user).toHaveProperty('avatar')
  })

  it('should have valid roles', () => {
    const validRoles = ['Administrator', 'Broker', 'Agent', 'Viewer']
    mockUsers.forEach(user => {
      expect(validRoles).toContain(user.role)
    })
  })

  it('should have performance metrics for relevant roles', () => {
    const usersWithMetrics = mockUsers.filter(u => u.role !== 'Viewer')
    usersWithMetrics.forEach(user => {
      expect(user).toHaveProperty('properties')
      if (user.role !== 'Administrator') {
        expect(user).toHaveProperty('salesYTD')
      }
    })
  })
})
