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
DO $$ BEGIN
 ALTER TABLE "ap_athlete_story_answers" ADD CONSTRAINT "ap_athlete_story_answers_userId_ap_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."ap_user"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "story_answers_user_id_idx" ON "ap_athlete_story_answers" ("userId");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "story_answers_category_idx" ON "ap_athlete_story_answers" ("userId","category_id");--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "story_answers_user_question_idx" ON "ap_athlete_story_answers" ("userId","question_id");