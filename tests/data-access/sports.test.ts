import { describe, it, expect, beforeEach, vi } from 'vitest'
import { getAllActiveSports, getSportByName, createSport, ensureSportExists } from '@/data-access/sports'
import { database } from '@/db'

// Mock the database module
vi.mock('@/db', () => ({
  database: {
    select: vi.fn(),
    insert: vi.fn()
  }
}))

describe('Sports Data Access', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('getAllActiveSports', () => {
    it('should return all active sports ordered by name', async () => {
      const mockSports = [
        { id: 1, name: 'Atletism', isActive: true, createdAt: new Date() },
        { id: 2, name: 'Box', isActive: true, createdAt: new Date() }
      ]

      const mockDb = {
        from: vi.fn().mockReturnThis(),
        where: vi.fn().mockReturnThis(),
        orderBy: vi.fn().mockResolvedValue(mockSports)
      }

      vi.mocked(database.select).mockReturnValue(mockDb as any)

      const result = await getAllActiveSports()

      expect(result).toEqual(mockSports)
      expect(mockDb.where).toHaveBeenCalled()
      expect(mockDb.orderBy).toHaveBeenCalled()
    })
  })

  describe('getSportByName', () => {
    it('should return sport by name (case-insensitive)', async () => {
      const mockSport = { id: 1, name: 'Atletism', isActive: true, createdAt: new Date() }

      const mockDb = {
        from: vi.fn().mockReturnThis(),
        where: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue([mockSport])
      }

      vi.mocked(database.select).mockReturnValue(mockDb as any)

      const result = await getSportByName('atletism')

      expect(result).toEqual(mockSport)
      expect(mockDb.where).toHaveBeenCalled()
      expect(mockDb.limit).toHaveBeenCalledWith(1)
    })

    it('should return null when sport not found', async () => {
      const mockDb = {
        from: vi.fn().mockReturnThis(),
        where: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue([])
      }

      vi.mocked(database.select).mockReturnValue(mockDb as any)

      const result = await getSportByName('NonExistentSport')

      expect(result).toBeNull()
    })
  })

  describe('createSport', () => {
    it('should create a new sport', async () => {
      const newSport = { id: 1, name: 'Fotbal', isActive: true, createdAt: new Date() }

      const mockDb = {
        values: vi.fn().mockReturnThis(),
        returning: vi.fn().mockResolvedValue([newSport])
      }

      vi.mocked(database.insert).mockReturnValue(mockDb as any)

      const result = await createSport('Fotbal')

      expect(result).toEqual(newSport)
      expect(mockDb.values).toHaveBeenCalledWith({
        name: 'Fotbal',
        isActive: true
      })
    })

    it('should trim sport name before creating', async () => {
      const newSport = { id: 1, name: 'Fotbal', isActive: true, createdAt: new Date() }

      const mockDb = {
        values: vi.fn().mockReturnThis(),
        returning: vi.fn().mockResolvedValue([newSport])
      }

      vi.mocked(database.insert).mockReturnValue(mockDb as any)

      await createSport('  Fotbal  ')

      expect(mockDb.values).toHaveBeenCalledWith({
        name: 'Fotbal',
        isActive: true
      })
    })
  })

  describe('ensureSportExists', () => {
    it('should return existing sport if found', async () => {
      const existingSport = { id: 1, name: 'Box', isActive: true, createdAt: new Date() }

      // Mock getSportByName to return existing sport
      const mockDb = {
        from: vi.fn().mockReturnThis(),
        where: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue([existingSport])
      }

      vi.mocked(database.select).mockReturnValue(mockDb as any)

      const result = await ensureSportExists('Box')

      expect(result).toEqual(existingSport)
      expect(database.insert).not.toHaveBeenCalled()
    })

    it('should create new sport if not found', async () => {
      const newSport = { id: 1, name: 'Tenis', isActive: true, createdAt: new Date() }

      // Mock getSportByName to return null
      const mockSelectDb = {
        from: vi.fn().mockReturnThis(),
        where: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue([])
      }

      // Mock createSport
      const mockInsertDb = {
        values: vi.fn().mockReturnThis(),
        returning: vi.fn().mockResolvedValue([newSport])
      }

      vi.mocked(database.select).mockReturnValue(mockSelectDb as any)
      vi.mocked(database.insert).mockReturnValue(mockInsertDb as any)

      const result = await ensureSportExists('Tenis')

      expect(result).toEqual(newSport)
      expect(mockInsertDb.values).toHaveBeenCalledWith({
        name: 'Tenis',
        isActive: true
      })
    })
  })
})