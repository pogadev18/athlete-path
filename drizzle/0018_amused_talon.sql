ALTER TABLE "ap_profile_review_actions" DROP CONSTRAINT "ap_profile_review_actions_reviewed_by_ap_user_id_fk";
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_profile_review_actions" ADD CONSTRAINT "ap_profile_review_actions_reviewed_by_ap_candy_rockets_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."ap_candy_rockets"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
