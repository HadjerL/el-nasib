import { productsToColors } from "@/drizzle/schema/product/product-to-colors";
import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";
import { createSelectSchema, createInsertSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import * as zod from "zod";

export const productColors = pgTable("product_colors", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 255 }).notNull().unique(),
    createdAt: timestamp("created_at", { 
        mode: "string" 
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { 
        mode: "string" 
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
});

export const productColorsRelations = relations(productColors, ({many}) => ({
    productsToColors: many(productsToColors),
}))

export const productColorSchema = createSelectSchema(productColors);
export const NewProductColorSchema = createInsertSchema(productColors).pick({
    name: true,
});

export type TProductColor = zod.infer<typeof productColorSchema>
export type TNewProductColor = zod.infer<typeof NewProductColorSchema>;