import { timestamp, pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { products } from "@/drizzle/schema/product/products";
import { relations } from "drizzle-orm";
import * as zod from "zod"

export const productBrands = pgTable("product_brands",{
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 255 }).notNull().unique(),
    description: varchar("description", { length: 500 }),
    imageUrl: varchar("image_url", { length: 500 }).notNull(),
    createdAt: timestamp("created_at", { mode: "string" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { 
        mode: "string" 
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
})

export const productBrandRelations = relations(productBrands, ({many}) => ({
    products: many(products)
}));

export const ProductBrandSchema = createSelectSchema(productBrands);
export const NewProductBrandSchema = createInsertSchema(productBrands).pick({
    name: true,
    description: true,
    imageUrl:true,
});

export type TProductBrand = zod.infer<typeof ProductBrandSchema>;
export type TNewProductBrand = zod.infer<typeof NewProductBrandSchema>;