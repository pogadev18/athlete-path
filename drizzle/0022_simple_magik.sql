ALTER TABLE "ap_user" ADD COLUMN "parent_first_name" text;--> statement-breakpoint
ALTER TABLE "ap_user" ADD COLUMN "parent_last_name" text;--> statement-breakpoint
ALTER TABLE "ap_user" ADD COLUMN "consent_accepted" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "ap_user" ADD COLUMN "consent_accepted_at" timestamp;--> statement-breakpoint
ALTER TABLE "ap_user" ADD COLUMN "consent_signed_by" text;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_ap_user_consent_accepted" ON "ap_user" ("consent_accepted");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_ap_user_consent_accepted_at" ON "ap_user" ("consent_accepted_at");