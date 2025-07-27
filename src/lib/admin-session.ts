import 'server-only'
import { cookies } from 'next/headers'
import crypto from 'crypto'

const ADMIN_SESSION_COOKIE = 'admin-session'
const ADMIN_SESSION_DURATION = 30 * 60 * 1000 // 30 minutes
const ENCRYPTION_KEY = crypto.scryptSync(
  process.env.SESSION_SECRET || 'default-secret-key-change-in-production',
  'salt',
  32
)

function encrypt(text: string): string {
  const iv = crypto.randomBytes(16)
  const cipher = crypto.createCipheriv('aes-256-cbc', ENCRYPTION_KEY, iv)
  let encrypted = cipher.update(text, 'utf8', 'hex')
  encrypted += cipher.final('hex')
  return iv.toString('hex') + ':' + encrypted
}

function decrypt(text: string): string {
  const parts = text.split(':')
  const iv = Buffer.from(parts[0], 'hex')
  const encryptedText = parts[1]
  const decipher = crypto.createDecipheriv('aes-256-cbc', ENCRYPTION_KEY, iv)
  let decrypted = decipher.update(encryptedText, 'hex', 'utf8')
  decrypted += decipher.final('utf8')
  return decrypted
}

export interface AdminSession {
  adminId: number
  username: string
  expiresAt: number
}

export async function createAdminSession(adminId: number, username: string) {
  const session: AdminSession = {
    adminId,
    username,
    expiresAt: Date.now() + ADMIN_SESSION_DURATION
  }

  const encryptedSession = await encrypt(JSON.stringify(session))

  cookies().set(ADMIN_SESSION_COOKIE, encryptedSession, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: new Date(session.expiresAt)
  })

  return session
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = cookies()

  const encryptedSession = cookieStore.get(ADMIN_SESSION_COOKIE)

  if (!encryptedSession) {
    return null
  }

  try {
    const decryptedSession = await decrypt(encryptedSession.value)
    const session = JSON.parse(decryptedSession) as AdminSession

    // Check if session is expired
    if (session.expiresAt < Date.now()) {
      // Can't clear cookies here, just return null
      return null
    }

    return session
  } catch (error) {
    console.error('Failed to decrypt admin session:', error)
    // Can't clear cookies here, just return null
    return null
  }
}

export async function clearAdminSession() {
  cookies().delete(ADMIN_SESSION_COOKIE)
}

export async function requireAdminSession() {
  const session = await getAdminSession()

  if (!session) {
    throw new Error('Admin session required')
  }

  return session
}
