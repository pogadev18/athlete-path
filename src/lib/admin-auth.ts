import 'server-only'
import { database } from '@/db'
import { candyRockets } from '@/db/schema'
import { eq, and } from 'drizzle-orm'
import crypto from 'crypto'
import { rateLimitByKey } from '@/lib/limiter'

const ITERATIONS = 10000

async function hashPassword(plainTextPassword: string, salt: string) {
  return new Promise<string>((resolve, reject) => {
    crypto.pbkdf2(plainTextPassword, salt, ITERATIONS, 64, 'sha512', (err, derivedKey) => {
      if (err) reject(err)
      resolve(derivedKey.toString('hex'))
    })
  })
}

async function hashPin(pin: string, salt: string) {
  return new Promise<string>((resolve, reject) => {
    crypto.pbkdf2(pin, salt, ITERATIONS, 32, 'sha512', (err, derivedKey) => {
      if (err) reject(err)
      resolve(derivedKey.toString('hex'))
    })
  })
}

export async function verifyAdminCredentials(username: string, password: string, pin: string, ipAddress?: string) {
  // Rate limit login attempts by IP
  if (ipAddress) {
    await rateLimitByKey({
      key: `admin-login-${ipAddress}`,
      limit: 5,
      window: 15 * 60 * 1000 // 15 minutes
    })
  }

  // Find admin by username
  const admin = await database.query.candyRockets.findFirst({
    where: and(
      eq(candyRockets.username, username),
      eq(candyRockets.isActive, true)
    )
  })

  if (!admin) {
    return null
  }

  // Verify password
  const passwordHash = await hashPassword(password, admin.salt)
  if (passwordHash !== admin.passwordHash) {
    return null
  }

  // Verify PIN
  const pinHash = await hashPin(pin, admin.pinSalt)
  if (pinHash !== admin.pinHash) {
    return null
  }

  // Update last login
  await database
    .update(candyRockets)
    .set({ lastLogin: new Date() })
    .where(eq(candyRockets.id, admin.id))

  return {
    id: admin.id,
    username: admin.username
  }
}

// Helper function to create admin (for manual SQL generation)
export async function generateAdminHashes(username: string, password: string, pin: string) {
  const passwordSalt = crypto.randomBytes(128).toString('base64')
  const pinSalt = crypto.randomBytes(64).toString('base64')
  
  const passwordHash = await hashPassword(password, passwordSalt)
  const pinHash = await hashPin(pin, pinSalt)
  
  console.log(`
-- SQL to create admin user: ${username}
INSERT INTO ap_candy_rockets (username, password_hash, salt, pin_hash, pin_salt) 
VALUES ('${username}', '${passwordHash}', '${passwordSalt}', '${pinHash}', '${pinSalt}');
  `)
  
  return {
    username,
    passwordHash,
    passwordSalt,
    pinHash,
    pinSalt
  }
}