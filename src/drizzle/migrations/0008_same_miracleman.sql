CREATE TABLE "wilaya_tarifs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"wilaya_code" varchar(2) NOT NULL,
	"tarif" integer NOT NULL,
	"tarif_stopdesk" integer NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "wilaya_tarifs" ADD CONSTRAINT "wilaya_tarifs_wilaya_code_wilayas_wilaya_code_fk" FOREIGN KEY ("wilaya_code") REFERENCES "public"."wilayas"("wilaya_code") ON DELETE cascade ON UPDATE no action;