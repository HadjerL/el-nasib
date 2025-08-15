import { productsToDiscounts } from "@/drizzle/schema/product/product-to-discounts";
import { productsToCategories } from "@/drizzle/schema/product/product-to-categories";
import { timestamp, pgTable, uuid, varchar, integer, boolean } from "drizzle-orm/pg-core";
import { productsToColors } from "@/drizzle/schema/product/product-to-colors";
import { productsToSizes } from "@/drizzle/schema/product/product-to-sizes";
import { productBrands } from "@/drizzle/schema/product/product-brand";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import * as zod from "zod";
import { ordersToProducts } from "../order/orders-to-products";

export const products = pgTable("products", {
    id: uuid("id").defaultRandom().primaryKey(),
    brandId: uuid("brand_id").references(()=> productBrands.id, {onDelete: "cascade"}),
    name: varchar("name", { length: 255 }).notNull().unique(),
    description: varchar("description", { length: 500 }),
    price: integer("price").notNull(),
    showOnHome: boolean("show_on_home").notNull().default(false),
    createdAt: timestamp("created_at", { 
      mode: "string" 
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { 
      mode: "string" 
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
});


export const productRelations = relations(products, ({many, one}) => ({
  brand: one(productBrands, {
    fields: [products.brandId],
    references: [productBrands.id]
  }),
  productsToDiscounts: many(productsToDiscounts),
  productsToColors: many(productsToColors),
  productsToSizes: many(productsToSizes),
  productsToCategories: many(productsToCategories),
  ordersToProducts: many(ordersToProducts)
}))




export const ProductSchema = createSelectSchema(products);
export const NewProductSchema = createInsertSchema(products).pick({
  brandId: true,
  name: true,
  description: true,
  price: true
});


export type TProduct = zod.infer<typeof ProductSchema>
export type TNewProduct = zod.infer<typeof NewProductSchema>;