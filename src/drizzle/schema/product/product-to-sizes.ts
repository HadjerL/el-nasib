
import { timestamp, pgTable, uuid, primaryKey } from "drizzle-orm/pg-core";
import { productSizes, ProductSizeSchema } from "@/drizzle/schema/product/product-sizes"
import { createInsertSchema, createSelectSchema } from "drizzle-zod"
import { products } from "@/drizzle/schema/product/products"
import { relations } from "drizzle-orm";
import * as zod from "zod";

export const productsToSizes = pgTable("products_to_sizes", {
    productId: uuid("product_id").references(()=> products.id, {onDelete: "cascade"}
    ).notNull(),
    sizeId: uuid("size_id").references(()=> productSizes.id, {onDelete: "cascade"}).notNull(),
    createdAt: timestamp("created_at", {
        mode: "string"
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", {
        mode: "string"
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
},
    (t) => [
        primaryKey({ columns: [t.productId, t.sizeId] })
    ]
)


export const productsToSizesRelations = relations(productsToSizes, ({one}) => ({
    product: one(products, {
        fields: [productsToSizes.productId],
        references: [products.id]
    }),
    size: one(productSizes, {
        fields: [productsToSizes.sizeId],
        references: [productSizes.id]
    })
}))

export const ProductsToSizeSchema = createSelectSchema(productsToSizes)
export const NewProductsToSizeSchema = createInsertSchema(productsToSizes).pick({
    productId: true,
    sizeId: true,
})

export type TProductsTotSizes = zod.infer<typeof ProductsToSizeSchema>&{
    size: zod.infer<typeof ProductSizeSchema>
}
export type TNewProductsToSizes = zod.infer<typeof NewProductsToSizeSchema>

