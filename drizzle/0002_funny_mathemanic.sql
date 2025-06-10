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
CREATE UNIQUE INDEX IF NOT EXISTS "vts_waiting_list_email_idx" ON "ap_vts_waiting_list" ("email");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "vts_waiting_list_created_at_idx" ON "ap_vts_waiting_list" ("created_at");