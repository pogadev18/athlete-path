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
CREATE INDEX IF NOT EXISTS "candy_rockets_username_idx" ON "ap_candy_rockets" ("username");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "candy_rockets_is_active_idx" ON "ap_candy_rockets" ("is_active");