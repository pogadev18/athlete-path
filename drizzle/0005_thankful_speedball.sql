DO $$ BEGIN
 CREATE TYPE "public"."media_type" AS ENUM('photo', 'video');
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
DO $$ BEGIN
 ALTER TABLE "ap_athlete_media" ADD CONSTRAINT "ap_athlete_media_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "athlete_media_user_id_idx" ON "ap_athlete_media" ("userId");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "athlete_media_order_idx" ON "ap_athlete_media" ("userId","order_index");