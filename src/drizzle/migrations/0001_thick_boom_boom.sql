CREATE TABLE "product_size_groups" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "product_size_groups_name_unique" UNIQUE("name")
);
--> statement-breakpoint
ALTER TABLE "product_sizes" ADD COLUMN "size_group_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "product_sizes" ADD CONSTRAINT "product_sizes_size_group_id_product_size_groups_id_fk" FOREIGN KEY ("size_group_id") REFERENCES "public"."product_size_groups"("id") ON DELETE cascade ON UPDATE no action;