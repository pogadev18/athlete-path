ALTER TABLE "ap_campaigns" ALTER COLUMN "approved_by" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "ap_campaigns" ALTER COLUMN "approved_by" DROP NOT NULL;