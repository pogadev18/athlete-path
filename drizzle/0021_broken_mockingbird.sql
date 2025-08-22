ALTER TABLE "ap_user" ADD COLUMN "community_accepted" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "ap_user" ADD COLUMN "community_accepted_at" timestamp;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_ap_user_community_accepted" ON "ap_user" ("community_accepted");