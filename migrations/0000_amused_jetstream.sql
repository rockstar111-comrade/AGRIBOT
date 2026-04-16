CREATE TABLE "chat_history" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer,
	"message" text NOT NULL,
	"response" text NOT NULL,
	"language" text DEFAULT 'en',
	"timestamp" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "disease_detections" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer,
	"image_url" text NOT NULL,
	"disease_name" text NOT NULL,
	"confidence" integer,
	"treatment" text NOT NULL,
	"timestamp" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" text NOT NULL,
	"password" text NOT NULL,
	CONSTRAINT "users_username_unique" UNIQUE("username")
);
--> statement-breakpoint
ALTER TABLE "chat_history" ADD CONSTRAINT "chat_history_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "disease_detections" ADD CONSTRAINT "disease_detections_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;