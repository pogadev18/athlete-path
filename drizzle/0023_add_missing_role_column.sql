-- Add missing role column to ap_user table
-- This fixes production databases that were created before this column was added

DO $$ BEGIN
    -- Check if the role column already exists
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ap_user' 
        AND column_name = 'role'
        AND table_schema = 'public'
    ) THEN
        -- Add the role column with proper type and default
        ALTER TABLE "ap_user" ADD COLUMN "role" "user_role" DEFAULT 'fan';
    END IF;
END $$;