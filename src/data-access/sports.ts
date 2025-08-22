import { database } from '@/db'
import { sports, Sport, NewSport } from '@/db/schema'
import { eq, desc, and, sql } from 'drizzle-orm'

/**
 * Get all active sports ordered by name
 */
export async function getAllActiveSports() {
  const activeSports = await database
    .select()
    .from(sports)
    .where(eq(sports.isActive, true))
    .orderBy(sports.name)

  return activeSports
}

/**
 * Get sport by name (case-insensitive)
 */
export async function getSportByName(name: string) {
  const sport = await database
    .select()
    .from(sports)
    .where(sql`LOWER(${sports.name}) = LOWER(${name})`)
    .limit(1)

  return sport[0] || null
}

/**
 * Create a new sport if it doesn't exist
 */
export async function createSport(name: string): Promise<Sport> {
  try {
    const [sport] = await database
      .insert(sports)
      .values({
        name: name.trim(),
        isActive: true
      })
      .returning()

    return sport
  } catch (error: any) {
    // Handle unique constraint violation (sport already exists)
    if (error.code === '23505') {
      // Return existing sport
      const existingSport = await getSportByName(name)
      if (existingSport) {
        return existingSport
      }
    }
    throw error
  }
}

/**
 * Helper function to ensure a sport exists in the database
 * If the sport doesn't exist, it will be created
 * If it exists but is inactive, it remains inactive
 */
export async function ensureSportExists(name: string): Promise<Sport> {
  const trimmedName = name.trim()
  
  // Check if sport already exists
  const existingSport = await getSportByName(trimmedName)
  
  if (existingSport) {
    return existingSport
  }

  // Create new sport if it doesn't exist
  return await createSport(trimmedName)
}