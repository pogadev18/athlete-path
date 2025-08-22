CREATE TABLE IF NOT EXISTS "ap_sports" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ap_sports_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sports_name_idx" ON "ap_sports" ("name");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sports_is_active_idx" ON "ap_sports" ("is_active");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sports_created_at_idx" ON "ap_sports" ("created_at");