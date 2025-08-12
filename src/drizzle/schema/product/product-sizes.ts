import { productsToSizes } from "@/drizzle/schema/product/product-to-sizes";
import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import * as zod from "zod";
import { productSizeGroups } from "./product-size-groups";

export const productSizes = pgTable("product_sizes", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 255 }).notNull().unique(),
    sizeGroupId: uuid("size_group_id").references(() => productSizeGroups.id, { onDelete: "cascade" }).notNull(),
    createdAt: timestamp("created_at", {
        mode: "string"
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", {
        mode: "string"
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
});

export const productSizesRelations = relations(productSizes, ({many, one}) => ({
    productsToSizes: many(productsToSizes),
    sizeGroup: one(productSizeGroups, {
        fields: [productSizes.sizeGroupId],
        references: [productSizeGroups.id]
    }),
}))


export const ProductSizeSchema = createSelectSchema(productSizes);
export const NewProductSizeSchema = createInsertSchema(productSizes).pick({
    name: true,
    sizeGroupId: true,
});

export type TProductSize = zod.infer<typeof ProductSizeSchema>;
export type TNewProductSize = zod.infer<typeof NewProductSizeSchema>;