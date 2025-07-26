import { productsToDiscounts } from "@/drizzle/schema/product/product-to-discounts";
import { integer, pgTable, timestamp, uuid, boolean } from "drizzle-orm/pg-core";
import { createSelectSchema, createInsertSchema } from "drizzle-zod";
import { products } from "@/drizzle/schema/product/products";
import { relations } from "drizzle-orm";
import * as zod from "zod";

export const productDiscounts = pgTable("product_discounts", {
    id: uuid("id").defaultRandom().primaryKey(),
    discount: integer("discount").notNull(),
    isActivated: boolean("is_activated").notNull().default(false),
    createdAt: timestamp("created_at", {
        mode: "string"
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", {
        mode: "string"
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
});

export const productDiscountRelations = relations(productDiscounts, ({many}) => ({
    products: many(products),
    productsToDiscounts: many(productsToDiscounts)
}))

export const ProductDiscountSchema = createSelectSchema(productDiscounts);
export const NewProductDiscountSchema = createInsertSchema(productDiscounts).pick({
    discount: true,
    isActivated: true
});


export type TProductDiscount = zod.infer<typeof ProductDiscountSchema>;
export type TNewProductDiscount = zod.infer<typeof NewProductDiscountSchema>;

