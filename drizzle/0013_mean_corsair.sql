DO $$ BEGIN
    -- Check if the enum value already exists
    IF NOT EXISTS (
        SELECT 1 FROM pg_enum 
        WHERE enumlabel = 'email_unverified' 
        AND enumtypid = (SELECT oid FROM pg_type WHERE typname = 'profile_status')
    ) THEN
        ALTER TYPE "profile_status" ADD VALUE 'email_unverified';
    END IF;
END $$;