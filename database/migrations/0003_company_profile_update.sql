ALTER TABLE "clients" ADD COLUMN "segment" varchar(20) DEFAULT 'private' NOT NULL;--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "advisory_role" varchar(300);--> statement-breakpoint
ALTER TABLE "clients" ADD CONSTRAINT "clients_segment" CHECK ("clients"."segment" IN ('government', 'private'));