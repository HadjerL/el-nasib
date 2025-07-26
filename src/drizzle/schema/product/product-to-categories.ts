import { pgTable, primaryKey, timestamp, uuid } from "drizzle-orm/pg-core";
import { products } from "@/drizzle/schema/product/products";
import { productCategories, ProductCategorySchema } from "@/drizzle/schema/product/product-categories";
import { relations } from "drizzle-orm";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import * as zod from "zod";

export const productsToCategories = pgTable("products-to-categories", {
    productId: uuid("product_id").references(()=> products.id, {onDelete: "cascade"}).notNull(),
    categoryId: uuid("category_id").references(()=>productCategories.id, {onDelete: "cascade"}).notNull(),
    createdAt: timestamp("created_at", {
        mode: "string"
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", {
        mode: "string"
    }).notNull().defaultNow(),
},
    (t) => [
        primaryKey({ columns: [t.productId, t.categoryId] })
    ]
)

export const productsToCategoriesRelations = relations(productsToCategories, ({one}) => ({
    product: one(products, {
        fields: [productsToCategories.productId],
        references: [products.id]
    }),
    category: one(productCategories, {
        fields: [productsToCategories.categoryId],
        references: [productCategories.id]
    })
}))

export const ProductsToCategoriesSchema = createSelectSchema(productsToCategories)
export const NewProductsToCategoriesSchema = createInsertSchema(productsToCategories).pick({
    productId: true, 
    categoryId: true,
})

export type TProductsToCategories = zod.infer<typeof ProductsToCategoriesSchema>&{
    category: zod.infer<typeof ProductCategorySchema>
}
export type TNewProductsToCategories = zod.infer<typeof NewProductsToCategoriesSchema>
