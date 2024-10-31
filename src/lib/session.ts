import 'server-only'
import { AuthenticationError } from '@/app/util'
import { createSession, generateSessionToken, validateRequest } from '@/auth'
import { cache } from 'react'
import { cookies } from 'next/headers'
import { UserId } from '@/use-cases/types'

const SESSION_COOKIE_NAME = 'session'

export function setSessionTokenCookie(token: string, expiresAt: Date): void {
  cookies().set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    expires: expiresAt,
    path: '/'
  })
}

export function deleteSessionTokenCookie(): void {
  cookies().set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 0,
    path: '/'
  })
}

export function getSessionToken(): string | undefined {
  return cookies().get(SESSION_COOKIE_NAME)?.value
}

// this is cahced per request
// so if you use this method in 10 different server components,
// the db query will only be executed once
export const getCurrentUser = cache(async () => {
  const { user } = await validateRequest()
  return user ?? undefined
})

export const assertAuthenticated = async () => {
  const user = await getCurrentUser()
  if (!user) {
    throw new AuthenticationError()
  }
  return user
}

export async function setSession(userId: UserId) {
  const token = generateSessionToken()
  const session = await createSession(token, userId)
  setSessionTokenCookie(token, session.expiresAt)
}
