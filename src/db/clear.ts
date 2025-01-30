import 'dotenv/config'
import { database, pg } from './index'
import { sql } from 'drizzle-orm'

async function main() {
  try {
    console.log('⏳ Starting database cleanup...')

    // First terminate all connections except our own
    await database.execute(sql`
      SELECT pg_terminate_backend(pid)
      FROM pg_stat_activity
      WHERE pid <> pg_backend_pid()
        AND datname = current_database();
    `)

    // Drop all foreign key constraints first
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

    console.log('✅ Dropped all foreign key constraints')

    // Drop drizzle schema if exists
    await database.execute(sql.raw(`DROP SCHEMA IF EXISTS "drizzle" CASCADE;`))
    console.log('✅ Dropped drizzle schema')

    // Drop and recreate public schema
    await database.execute(sql.raw(`DROP SCHEMA IF EXISTS public CASCADE;`))
    await database.execute(sql.raw(`CREATE SCHEMA public;`))
    await database.execute(
      sql.raw(`
      GRANT ALL ON SCHEMA public TO postgres;
      GRANT ALL ON SCHEMA public TO public;
      COMMENT ON SCHEMA public IS 'standard public schema';
    `)
    )
    console.log('✅ Recreated public schema with proper permissions')

    // Reset all sequences
    await database.execute(sql`
      DO $$ 
      DECLARE 
        r RECORD;
      BEGIN
        FOR r IN (
          SELECT 'ALTER SEQUENCE ' || quote_ident(n.nspname) || '.' || 
                 quote_ident(c.relname) || ' RESTART WITH 1;' AS sql
          FROM pg_class c
          JOIN pg_namespace n ON n.oid = c.relnamespace
          WHERE c.relkind = 'S'
            AND n.nspname NOT LIKE 'pg_%'
        ) 
        LOOP
          EXECUTE r.sql;
        END LOOP;
      END $$;
    `)
    console.log('✅ Reset all sequences')

    console.log('✅ Database cleanup completed successfully')
  } catch (error) {
    console.error('❌ Database cleanup failed:', error)
    process.exit(1)
  } finally {
    await pg.end()
  }
}

// Handle unhandled rejections
process.on('unhandledRejection', (error) => {
  console.error('❌ Unhandled rejection:', error)
  process.exit(1)
})

main()
