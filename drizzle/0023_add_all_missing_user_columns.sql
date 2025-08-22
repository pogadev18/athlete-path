-- Add all missing columns to ap_user table to match the schema
-- This ensures production database has all required columns

DO $$ BEGIN
    -- Add role column if missing
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ap_user' AND column_name = 'role' AND table_schema = 'public'
    ) THEN
        ALTER TABLE "ap_user" ADD COLUMN "role" "user_role" DEFAULT 'fan';
    END IF;
    
    -- Add date_of_birth column if missing
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ap_user' AND column_name = 'date_of_birth' AND table_schema = 'public'
    ) THEN
        ALTER TABLE "ap_user" ADD COLUMN "date_of_birth" timestamp;
    END IF;
    
    -- Add phone column if missing
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ap_user' AND column_name = 'phone' AND table_schema = 'public'
    ) THEN
        ALTER TABLE "ap_user" ADD COLUMN "phone" text;
    END IF;
    
    -- Add full_name column if missing
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ap_user' AND column_name = 'full_name' AND table_schema = 'public'
    ) THEN
        ALTER TABLE "ap_user" ADD COLUMN "full_name" text;
    END IF;
    
    -- Add sport column if missing
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ap_user' AND column_name = 'sport' AND table_schema = 'public'
    ) THEN
        ALTER TABLE "ap_user" ADD COLUMN "sport" text;
    END IF;
    
    -- Add country column if missing
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ap_user' AND column_name = 'country' AND table_schema = 'public'
    ) THEN
        ALTER TABLE "ap_user" ADD COLUMN "country" text DEFAULT 'Romania';
    END IF;
    
    -- Add city column if missing
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ap_user' AND column_name = 'city' AND table_schema = 'public'
    ) THEN
        ALTER TABLE "ap_user" ADD COLUMN "city" text;
    END IF;
    
    -- Add club_affiliation column if missing
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ap_user' AND column_name = 'club_affiliation' AND table_schema = 'public'
    ) THEN
        ALTER TABLE "ap_user" ADD COLUMN "club_affiliation" text;
    END IF;
    
    -- Add parent_email column if missing
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ap_user' AND column_name = 'parent_email' AND table_schema = 'public'
    ) THEN
        ALTER TABLE "ap_user" ADD COLUMN "parent_email" text;
    END IF;
    
    -- Add parent_phone column if missing
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ap_user' AND column_name = 'parent_phone' AND table_schema = 'public'
    ) THEN
        ALTER TABLE "ap_user" ADD COLUMN "parent_phone" text;
    END IF;
END $$;

-- Create missing indexes
CREATE INDEX IF NOT EXISTS "idx_ap_user_role" ON "ap_user" ("role");
CREATE INDEX IF NOT EXISTS "idx_ap_user_sport" ON "ap_user" ("sport");
CREATE INDEX IF NOT EXISTS "idx_ap_user_country" ON "ap_user" ("country");