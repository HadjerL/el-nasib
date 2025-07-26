import { timestamp, pgTable, uuid, primaryKey } from "drizzle-orm/pg-core";
import { productDiscounts, ProductDiscountSchema } from "@/drizzle/schema/product/product-discounts";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import { products } from "./products";
import * as zod from "zod";

export const productsToDiscounts = pgTable("products_to_discounts", {
    productId: uuid("product_id").references(()=> products.id, {onDelete: "cascade"}).notNull(),
    discountId: uuid("discount_id").references(()=> productDiscounts.id, {onDelete: "cascade"}).notNull(),
    createdAt: timestamp("created_at", { 
        mode: "string" 
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { 
        mode: "string" 
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString()),
},
    (t) => [
    primaryKey({ columns: [t.productId, t.discountId] })
    ]
)

export const productsToDiscountsRelations = relations(productsToDiscounts, ({one}) => ({
    product: one(products, {
        fields: [productsToDiscounts.productId],
        references: [products.id]
    }),
    discount: one(productDiscounts, {
        fields: [productsToDiscounts.discountId],
        references: [productDiscounts.id]
    })
}))

export const ProductsToDiscountSchema = createSelectSchema(productsToDiscounts)
export const NewProductsToDiscountSchema = createInsertSchema(productsToDiscounts).pick({
    productId: true,
    discountId: true,
})


export type TProductsToDiscount = zod.infer<typeof ProductsToDiscountSchema>&{
    discount: zod.infer<typeof ProductDiscountSchema>
}
export type TNewProductsToDiscountSchema = zod.infer<typeof NewProductsToDiscountSchema>
