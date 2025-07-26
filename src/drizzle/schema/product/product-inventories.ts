import{ pgTable, uuid, integer, timestamp } from "drizzle-orm/pg-core";
import { createSelectSchema, createInsertSchema } from "drizzle-zod";
import { products } from "@/drizzle/schema/product/products";
import * as zod from "zod"
import { relations } from "drizzle-orm";

export const productInventories = pgTable("product_inventories", {
    id: uuid("id").defaultRandom().primaryKey(),
    productId: uuid("product_id").references(()=> products.id, {onDelete: "cascade"}).notNull(),
    quantity: integer("quantity").default(0).notNull(),
    createdAt: timestamp("created_at", {
        mode: "string"
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", {
        mode: "string"
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
})

export const productInventoryRelations = relations(productInventories, ({one}) => ({
    product: one(products, {
        fields: [productInventories.productId],
        references: [products.id]
    })
}))

export const ProductInventorySchema = createSelectSchema(productInventories);
export const NewProductInventorySchema = createInsertSchema(productInventories).pick({
    productId: true,
    quantity: true
});

export type TProductInventory = zod.infer<typeof ProductInventorySchema>;
export type TNewProductInventory = zod.infer<typeof NewProductInventorySchema>;