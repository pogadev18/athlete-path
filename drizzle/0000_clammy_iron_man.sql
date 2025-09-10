DO $$ BEGIN
 CREATE TYPE "public"."type" AS ENUM('email', 'google', 'github');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 CREATE TYPE "public"."campaign_status" AS ENUM('draft', 'pending_approval', 'approved', 'rejected', 'active', 'completed', 'expired');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 CREATE TYPE "public"."media_type" AS ENUM('photo', 'video');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 CREATE TYPE "public"."profile_status" AS ENUM('email_unverified', 'incomplete', 'pending_approval', 'approved', 'rejected');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 CREATE TYPE "public"."role" AS ENUM('member', 'admin');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 CREATE TYPE "public"."upload_status" AS ENUM('uploading', 'processing', 'completed', 'failed');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 CREATE TYPE "public"."user_role" AS ENUM('athlete', 'fan');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_accounts" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"accountType" "type" NOT NULL,
	"googleId" text,
	"password" text,
	"salt" text,
	CONSTRAINT "ap_accounts_googleId_unique" UNIQUE("googleId")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_athlete_achievements" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"competition_name" text NOT NULL,
	"year" integer NOT NULL,
	"category" text,
	"place" integer,
	"additional_info" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_athlete_media" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"type" "media_type" NOT NULL,
	"media_id" text NOT NULL,
	"original_filename" text,
	"file_size_bytes" integer,
	"width" integer,
	"height" integer,
	"duration_seconds" integer,
	"thumbnail_id" text,
	"order_index" integer DEFAULT 0,
	"upload_status" "upload_status" DEFAULT 'uploading',
	"error_message" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ap_athlete_media_media_id_unique" UNIQUE("media_id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_athlete_story_answers" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"question_id" text NOT NULL,
	"category_id" text NOT NULL,
	"answer" text,
	"char_count" integer DEFAULT 0,
	"last_updated" timestamp DEFAULT now() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_campaign_needs" (
	"id" serial PRIMARY KEY NOT NULL,
	"campaign_id" serial NOT NULL,
	"title" text NOT NULL,
	"amount_cents" integer NOT NULL,
	"order_index" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_campaign_payments" (
	"id" serial PRIMARY KEY NOT NULL,
	"campaign_id" text NOT NULL,
	"payment_intent_id" text NOT NULL,
	"amount_cents" integer NOT NULL,
	"custom_amount" boolean DEFAULT false,
	"currency" text DEFAULT 'eur' NOT NULL,
	"athlete_name" text NOT NULL,
	"customer_email" text,
	"subscribed_to_newsletter" boolean DEFAULT false,
	"donor_display_name" text,
	"is_anonymous" boolean DEFAULT false,
	"support_message" text,
	"message_approved" boolean DEFAULT true,
	"paid_at" timestamp DEFAULT now() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ap_campaign_payments_payment_intent_id_unique" UNIQUE("payment_intent_id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_campaigns" (
	"id" serial PRIMARY KEY NOT NULL,
	"campaign_id" text NOT NULL,
	"user_id" serial NOT NULL,
	"title" text NOT NULL,
	"objective" text NOT NULL,
	"target_amount_cents" integer NOT NULL,
	"start_date" timestamp NOT NULL,
	"end_date" timestamp NOT NULL,
	"status" "campaign_status" DEFAULT 'draft',
	"is_running" boolean DEFAULT false,
	"rejection_reason" text,
	"approved_at" timestamp,
	"approved_by" integer,
	"completed_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ap_campaigns_campaign_id_unique" UNIQUE("campaign_id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_candy_rockets" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" text NOT NULL,
	"password_hash" text NOT NULL,
	"salt" text NOT NULL,
	"pin_hash" text NOT NULL,
	"pin_salt" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"last_login" timestamp,
	"is_active" boolean DEFAULT true NOT NULL,
	CONSTRAINT "ap_candy_rockets_username_unique" UNIQUE("username")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_following" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"foreignUserId" serial NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_newsletter" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	CONSTRAINT "ap_newsletter_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_notifications" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"postId" integer,
	"isRead" boolean DEFAULT false NOT NULL,
	"type" text NOT NULL,
	"message" text NOT NULL,
	"createdOn" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_profile_review_actions" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"action" text NOT NULL,
	"reason" text,
	"reviewed_by" serial NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_profile" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"displayName" text,
	"imageId" text,
	"image" text,
	"bio" text DEFAULT '' NOT NULL,
	CONSTRAINT "ap_profile_userId_unique" UNIQUE("userId")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_reset_tokens" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"token" text,
	"tokenExpiresAt" timestamp,
	CONSTRAINT "ap_reset_tokens_userId_unique" UNIQUE("userId")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_session" (
	"id" text PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"expires_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_sports" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ap_sports_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_subscriptions" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"stripeSubscriptionId" text NOT NULL,
	"stripeCustomerId" text NOT NULL,
	"stripePriceId" text NOT NULL,
	"expires" timestamp NOT NULL,
	CONSTRAINT "ap_subscriptions_userId_unique" UNIQUE("userId")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_user" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" text,
	"emailVerified" timestamp,
	"role" "user_role" DEFAULT 'fan',
	"date_of_birth" timestamp,
	"phone" text,
	"full_name" text,
	"first_name" text,
	"last_name" text,
	"sport" text,
	"country" text DEFAULT 'Romania',
	"city" text,
	"club_affiliation" text,
	"parent_email" text,
	"parent_phone" text,
	"profile_status" "profile_status" DEFAULT 'incomplete',
	"instagram_handle" text,
	"terms_accepted" boolean DEFAULT false,
	"terms_accepted_at" timestamp,
	"terms_version" text,
	"community_accepted" boolean DEFAULT false,
	"community_accepted_at" timestamp,
	"parent_first_name" text,
	"parent_last_name" text,
	"consent_accepted" boolean DEFAULT false,
	"consent_accepted_at" timestamp,
	"consent_signed_by" text,
	"pending_changes" jsonb,
	"has_pending_changes" boolean DEFAULT false,
	"last_change_date" timestamp,
	CONSTRAINT "ap_user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_verify_email_tokens" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" serial NOT NULL,
	"token" text,
	"tokenExpiresAt" timestamp,
	CONSTRAINT "ap_verify_email_tokens_userId_unique" UNIQUE("userId")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ap_vts_waiting_list" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"phone_number" text,
	"agreed_to_terms" boolean DEFAULT false NOT NULL,
	"preferred_contact" text DEFAULT 'email',
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_accounts" ADD CONSTRAINT "ap_accounts_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_athlete_achievements" ADD CONSTRAINT "ap_athlete_achievements_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_athlete_media" ADD CONSTRAINT "ap_athlete_media_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_athlete_story_answers" ADD CONSTRAINT "ap_athlete_story_answers_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_campaign_needs" ADD CONSTRAINT "ap_campaign_needs_campaign_id_ap_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."ap_campaigns"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_campaigns" ADD CONSTRAINT "ap_campaigns_user_id_ap_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_campaigns" ADD CONSTRAINT "ap_campaigns_approved_by_ap_user_id_fk" FOREIGN KEY ("approved_by") REFERENCES "public"."ap_user"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_following" ADD CONSTRAINT "ap_following_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_following" ADD CONSTRAINT "ap_following_foreignUserId_ap_user_id_fk" FOREIGN KEY ("foreignUserId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_notifications" ADD CONSTRAINT "ap_notifications_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_profile_review_actions" ADD CONSTRAINT "ap_profile_review_actions_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_profile_review_actions" ADD CONSTRAINT "ap_profile_review_actions_reviewed_by_ap_candy_rockets_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."ap_candy_rockets"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_profile" ADD CONSTRAINT "ap_profile_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_reset_tokens" ADD CONSTRAINT "ap_reset_tokens_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_session" ADD CONSTRAINT "ap_session_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_subscriptions" ADD CONSTRAINT "ap_subscriptions_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ap_verify_email_tokens" ADD CONSTRAINT "ap_verify_email_tokens_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "user_id_account_type_idx" ON "ap_accounts" ("userId","accountType");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "athlete_achievements_user_id_idx" ON "ap_athlete_achievements" ("userId");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "athlete_media_user_id_idx" ON "ap_athlete_media" ("userId");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "athlete_media_order_idx" ON "ap_athlete_media" ("userId","order_index");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "story_answers_user_id_idx" ON "ap_athlete_story_answers" ("userId");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "story_answers_category_idx" ON "ap_athlete_story_answers" ("userId","category_id");--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "story_answers_user_question_idx" ON "ap_athlete_story_answers" ("userId","question_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "campaign_needs_campaign_id_idx" ON "ap_campaign_needs" ("campaign_id");--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "campaign_idx" ON "ap_campaign_payments" ("campaign_id","payment_intent_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "campaigns_user_id_idx" ON "ap_campaigns" ("user_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "campaigns_status_idx" ON "ap_campaigns" ("status");--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "campaigns_campaign_id_idx" ON "ap_campaigns" ("campaign_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "candy_rockets_username_idx" ON "ap_candy_rockets" ("username");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "candy_rockets_is_active_idx" ON "ap_candy_rockets" ("is_active");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "following_user_id_foreign_user_id_idx" ON "ap_following" ("userId","foreignUserId");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "profile_review_actions_user_id_idx" ON "ap_profile_review_actions" ("userId");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "profile_review_actions_reviewed_by_idx" ON "ap_profile_review_actions" ("reviewed_by");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "reset_tokens_token_idx" ON "ap_reset_tokens" ("token");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sessions_user_id_idx" ON "ap_session" ("userId");--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "sports_name_idx" ON "ap_sports" ("name");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sports_is_active_idx" ON "ap_sports" ("is_active");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "subscriptions_stripe_subscription_id_idx" ON "ap_subscriptions" ("stripeSubscriptionId");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_ap_user_has_pending_changes" ON "ap_user" ("has_pending_changes");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_ap_user_profile_status_pending" ON "ap_user" ("profile_status","has_pending_changes");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_ap_user_terms_accepted" ON "ap_user" ("terms_accepted");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_ap_user_community_accepted" ON "ap_user" ("community_accepted");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_ap_user_consent_accepted" ON "ap_user" ("consent_accepted");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_ap_user_consent_accepted_at" ON "ap_user" ("consent_accepted_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "verify_email_tokens_token_idx" ON "ap_verify_email_tokens" ("token");--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "vts_waiting_list_email_idx" ON "ap_vts_waiting_list" ("email");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "vts_waiting_list_created_at_idx" ON "ap_vts_waiting_list" ("created_at");