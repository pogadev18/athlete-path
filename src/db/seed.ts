import 'dotenv/config'

import { database, pg } from './index'
import { accounts, profiles, users } from '@/db/schema'
import { eq } from 'drizzle-orm'

async function main() {
  let [user] = await database
    .insert(users)
    .values({
      email: 'testing@example.com',
      emailVerified: undefined
    })
    .onConflictDoNothing()
    .returning()

  // If user already exists, fetch it
  if (!user) {
    [user] = await database
      .select()
      .from(users)
      .where(eq(users.email, 'testing@example.com'))
      .limit(1)
  }

  const [account] = await database
    .insert(accounts)
    .values({
      accountType: 'email',
      googleId: undefined,
      password:
        'test123456**',
      salt: 'bAxwTKjE6LjYiH/tyYPin7bTGd+Gp2AlaWSJ10W6VDnDXuBeQLQYMHkxRPzuYQ7zfN9EjRE0aFxe5ECoI0TpWAeRWeoxaa/MDfc73dQ+dJA3o5t7lkzpoa8QVdT9DGkY95a24k4z1rGsROywa0VY1splQzPDPa1I7Lo7Sc6P6MU=',
      userId: user.id
    })
    .onConflictDoNothing()
    .returning()

  const [profile] = await database
    .insert(profiles)
    .values({
      userId: user.id,
      displayName: 'Test User'
    })
    .onConflictDoNothing()
    .returning()

  await pg.end()
}

main()
