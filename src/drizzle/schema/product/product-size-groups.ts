import { productsToSizes } from "@/drizzle/schema/product/product-to-sizes";
import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import * as zod from "zod";
import { productSizes } from "./product-sizes";

export const productSizeGroups = pgTable("product_size_groups", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 255 }).notNull().unique(),
    createdAt: timestamp("created_at", {
        mode: "string"
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", {
        mode: "string"
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
});


export const productSizeGroupRelations = relations(productSizeGroups, ({ many }) => ({
    productSizes: many(productSizes),
}));


export const ProductSizeGroupSchema = createSelectSchema(productSizeGroups);
export const NewProductSizeGroupSchema = createInsertSchema(productSizeGroups).pick({
    name: true,
});

export type TProductSizeGroup = zod.infer<typeof ProductSizeGroupSchema>;
export type TNewProductSizeGroup = zod.infer<typeof NewProductSizeGroupSchema>;