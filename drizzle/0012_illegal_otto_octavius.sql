ALTER TABLE "ap_campaign_payments" ADD COLUMN "donor_display_name" text;--> statement-breakpoint
ALTER TABLE "ap_campaign_payments" ADD COLUMN "is_anonymous" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "ap_campaign_payments" ADD COLUMN "support_message" text;--> statement-breakpoint
ALTER TABLE "ap_campaign_payments" ADD COLUMN "message_approved" boolean DEFAULT true;