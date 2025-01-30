import { env } from '@/env'
import * as schema from './schema'
import { PostgresJsDatabase, drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'

let database: PostgresJsDatabase<typeof schema>
let pg: ReturnType<typeof postgres>

try {
  if (env.NODE_ENV === 'production') {
    pg = postgres(env.DATABASE_URL, {
      max: 10, // connection pool size
      idle_timeout: 20, // max idle time for connections
      connect_timeout: 10 // connection timeout in seconds
    })
    database = drizzle(pg, { schema })
  } else {
    if (!(global as any).database) {
      pg = postgres(env.DATABASE_URL, {
        max: 1, // smaller pool for development
        idle_timeout: 20,
        connect_timeout: 10
      })
      ;(global as any).database = drizzle(pg, { schema })
    }
    database = (global as any).database
  }
} catch (error) {
  console.error('❌ Database connection failed:', error)
  throw error
}

export { database, pg }
