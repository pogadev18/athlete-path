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
	"paid_at" timestamp DEFAULT now() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ap_campaign_payments_payment_intent_id_unique" UNIQUE("payment_intent_id")
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "campaign_idx" ON "ap_campaign_payments" ("campaign_id","payment_intent_id");