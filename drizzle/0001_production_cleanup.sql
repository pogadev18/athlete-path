-- Production cleanup migration - PRESERVES ap_campaign_payments data
-- Drop tables that exist in production but not in current schema

-- Drop dependent tables first (these reference ap_group)
DROP TABLE IF EXISTS "ap_invites" CASCADE;
DROP TABLE IF EXISTS "ap_membership" CASCADE;
DROP TABLE IF EXISTS "ap_posts" CASCADE;
DROP TABLE IF EXISTS "ap_replies" CASCADE;
DROP TABLE IF EXISTS "ap_events" CASCADE;

-- Now safe to drop the main table
DROP TABLE IF EXISTS "ap_group" CASCADE;

-- Drop other unwanted tables
DROP TABLE IF EXISTS "ap_magic_links" CASCADE;

-- Clean up notifications table - remove the groupId column if it exists
ALTER TABLE "ap_notifications" DROP COLUMN IF EXISTS "groupId";

-- ap_campaign_payments is intentionally NOT touched - data preserved!
-- All other existing tables remain intact

-- Create any missing tables that might not exist yet
-- (These use IF NOT EXISTS so they're safe to run)

CREATE TABLE IF NOT EXISTS "ap_vts_waiting_list" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"phone_number" text,
	"agreed_to_terms" boolean DEFAULT false NOT NULL,
	"preferred_contact" text DEFAULT 'email',
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);

-- Create indexes for vts_waiting_list if they don't exist
CREATE UNIQUE INDEX IF NOT EXISTS "vts_waiting_list_email_idx" ON "ap_vts_waiting_list" ("email");
CREATE INDEX IF NOT EXISTS "vts_waiting_list_created_at_idx" ON "ap_vts_waiting_list" ("created_at");