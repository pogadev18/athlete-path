DO $$ BEGIN
 CREATE TYPE "public"."campaign_status" AS ENUM('draft', 'pending_approval', 'approved', 'rejected', 'active', 'completed', 'expired');
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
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
CREATE TABLE IF NOT EXISTS "ap_campaigns" (
	"id" serial PRIMARY KEY NOT NULL,
	"campaign_id" text NOT NULL,
	"user_id" serial NOT NULL,
	"objective" text NOT NULL,
	"target_amount_cents" integer NOT NULL,
	"start_date" timestamp NOT NULL,
	"end_date" timestamp NOT NULL,
	"status" "campaign_status" DEFAULT 'draft',
	"is_running" boolean DEFAULT false,
	"rejection_reason" text,
	"approved_at" timestamp,
	"approved_by" serial NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ap_campaigns_campaign_id_unique" UNIQUE("campaign_id")
);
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
CREATE INDEX IF NOT EXISTS "campaign_needs_campaign_id_idx" ON "ap_campaign_needs" ("campaign_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "campaigns_user_id_idx" ON "ap_campaigns" ("user_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "campaigns_status_idx" ON "ap_campaigns" ("status");--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "campaigns_campaign_id_idx" ON "ap_campaigns" ("campaign_id");