CREATE TABLE IF NOT EXISTS "ap_profile_review_actions" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"action" text NOT NULL,
	"reason" text,
	"reviewed_by" serial NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_profile_review_actions" ADD CONSTRAINT "ap_profile_review_actions_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_profile_review_actions" ADD CONSTRAINT "ap_profile_review_actions_reviewed_by_ap_user_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."ap_user"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "profile_review_actions_user_id_idx" ON "ap_profile_review_actions" ("userId");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "profile_review_actions_reviewed_by_idx" ON "ap_profile_review_actions" ("reviewed_by");