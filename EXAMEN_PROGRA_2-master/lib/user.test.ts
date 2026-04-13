import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getUserProfile, getUserFavorites, getUserStats } from './user';
import { supabase } from './supabase/client';

// Mock Supabase client
vi.mock('./supabase/client', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: vi.fn(),
        })),
      })),
    })),
  },
}));

describe('User Data Fetching', () => {
  const userId = 'test-user-id';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('getUserProfile should call supabase with correct params', async () => {
    const mockSelect = vi.fn().mockReturnThis();
    const mockEq = vi.fn().mockReturnThis();
    const mockSingle = vi.fn().mockResolvedValue({ data: { id: userId, full_name: 'Test User' }, error: null });

    (supabase.from as any).mockReturnValue({
      select: mockSelect,
      eq: mockEq,
      single: mockSingle,
    });

    const profile = await getUserProfile(userId);

    expect(supabase.from).toHaveBeenCalledWith('profiles');
    expect(mockSelect).toHaveBeenCalledWith('*');
    expect(mockEq).toHaveBeenCalledWith('id', userId);
    expect(profile?.full_name).toBe('Test User');
  });

  it('getUserFavorites should return mapped properties', async () => {
    const mockSelect = vi.fn().mockReturnThis();
    const mockEq = vi.fn().mockResolvedValue({ 
      data: [
        { properties: { id: '1', title: 'Prop 1' } },
        { properties: { id: '2', title: 'Prop 2' } }
      ], 
      error: null 
    });

    (supabase.from as any).mockReturnValue({
      select: mockSelect,
      eq: mockEq,
    });

    const favorites = await getUserFavorites(userId);

    expect(supabase.from).toHaveBeenCalledWith('favorites');
    expect(favorites.length).toBe(2);
    expect(favorites[0].title).toBe('Prop 1');
  });
});
