import { timestamp, boolean, pgTable, uuid, primaryKey } from "drizzle-orm/pg-core";
import { productColors } from "@/drizzle/schema/product/product-colors";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { products } from "@/drizzle/schema/product/products";
import { relations } from "drizzle-orm";
import * as zod from "zod";
import { productImages } from "./product-images";

export const productsToColors = pgTable("products_to_colors", {
    productId: uuid("product_id").references(()=> products.id, {onDelete: "cascade"}).notNull(),
    colorId: uuid("color_id").references(()=> productColors.id, {onDelete: "cascade"}).notNull(),
    isMain: boolean("is_main").notNull().default(false),
    createdAt: timestamp("created_at", { 
        mode: "string" 
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { 
        mode: "string" 
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString()),
},
    (t) => [
        primaryKey({ columns: [t.productId, t.colorId] })
    ]
)


export const productsToColorsRelations = relations(productsToColors, ({one, many}) => ({
    product: one(products, {
        fields: [productsToColors.productId],
        references: [products.id]
    }),
    color: one(productColors, {
        fields: [productsToColors.colorId],
        references: [productColors.id]
    }),
    images: many(productImages)
}))

export const ProductsToColorSchema = createSelectSchema(productsToColors)
export const NewProductsToColorSchema = createInsertSchema(productsToColors).pick({
    productId: true,
    colorId: true,
    isMain: true,
})

export type TProductsToColor = zod.infer<typeof ProductsToColorSchema>
export type TNewProductsToColor = zod.infer<typeof NewProductsToColorSchema>