import 'dotenv/config'

import { migrate } from 'drizzle-orm/postgres-js/migrator'
import { sql } from 'drizzle-orm'
import { database, pg } from './index'

async function main() {
  try {
    console.log('⏳ Starting migration...')

    // First, drop all foreign key constraints
    await database.execute(sql`
      DO $$ 
      DECLARE 
        r RECORD;
      BEGIN
        FOR r IN (
          SELECT 
            tc.constraint_name, 
            tc.table_name 
          FROM 
            information_schema.table_constraints tc
          WHERE 
            tc.constraint_type = 'FOREIGN KEY'
        ) 
        LOOP
          EXECUTE 'ALTER TABLE ' || quote_ident(r.table_name) || 
                  ' DROP CONSTRAINT ' || quote_ident(r.constraint_name);
        END LOOP;
      END $$;
    `)

    // Run the migration
    await migrate(database, { migrationsFolder: 'drizzle' })

    console.log('✅ Migration completed successfully')
  } catch (error) {
    console.error('❌ Migration failed:', error)
    process.exit(1)
  } finally {
    await pg.end()
  }
}

// Add error handling for unhandled rejections
process.on('unhandledRejection', (error) => {
  console.error('❌ Unhandled rejection:', error)
  process.exit(1)
})

main()
