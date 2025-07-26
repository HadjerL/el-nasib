import { productsToCategories } from "@/drizzle/schema/product/product-to-categories";
import { timestamp, pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import * as zod from "zod"

export const productCategories = pgTable("product_categories",{
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 255 }).notNull().unique(),
    description: varchar("description", { length: 500 }),
    imageUrl: varchar("image_url", { length: 500 }).notNull(),
    createdAt: timestamp("created_at", { 
        mode: "string" 
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { 
        mode: "string" 
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
})

export const productCategoryRelations = relations(productCategories, ({many}) => ({
    products: many(productsToCategories)
}));

export const ProductCategorySchema = createSelectSchema(productCategories);
export const NewProductCategorySchema = createInsertSchema(productCategories).pick({
    name: true,
    description: true,
    imageUrl: true,
});

export type TProductCategory = zod.infer<typeof ProductCategorySchema>;
export type TNewProductCategory = zod.infer<typeof NewProductCategorySchema>;