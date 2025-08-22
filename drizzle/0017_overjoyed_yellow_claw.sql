CREATE TABLE IF NOT EXISTS "ap_sports" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ap_sports_name_unique" UNIQUE("name")
);
--> statement-breakpoint
ALTER TABLE "ap_user" ADD COLUMN "terms_accepted" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "ap_user" ADD COLUMN "terms_accepted_at" timestamp;--> statement-breakpoint
ALTER TABLE "ap_user" ADD COLUMN "terms_version" text;--> statement-breakpoint
ALTER TABLE "ap_user" ADD COLUMN "pending_changes" jsonb;--> statement-breakpoint
ALTER TABLE "ap_user" ADD COLUMN "has_pending_changes" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "ap_user" ADD COLUMN "last_change_date" timestamp;--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "sports_name_idx" ON "ap_sports" ("name");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sports_is_active_idx" ON "ap_sports" ("is_active");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_ap_user_has_pending_changes" ON "ap_user" ("has_pending_changes");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_ap_user_profile_status_pending" ON "ap_user" ("profile_status","has_pending_changes");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_ap_user_terms_accepted" ON "ap_user" ("terms_accepted");