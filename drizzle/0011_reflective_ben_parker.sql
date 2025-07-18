ALTER TABLE "ap_campaigns" ADD COLUMN "title" text DEFAULT '';
UPDATE "ap_campaigns" SET "title" = SUBSTRING("objective", 1, 50) WHERE "title" = '';
ALTER TABLE "ap_campaigns" ALTER COLUMN "title" SET NOT NULL;