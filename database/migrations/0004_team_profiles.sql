ALTER TABLE "team_members" ADD COLUMN "experience" varchar(60);--> statement-breakpoint
ALTER TABLE "team_members" ADD COLUMN "qualifications" text[] DEFAULT '{}'::text[] NOT NULL;--> statement-breakpoint
ALTER TABLE "team_members" ADD COLUMN "introduction" text[] DEFAULT '{}'::text[] NOT NULL;--> statement-breakpoint
ALTER TABLE "team_members" ADD COLUMN "linkedin_url" varchar(300);