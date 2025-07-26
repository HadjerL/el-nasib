import { pgTable, primaryKey, timestamp, uuid, integer, check, varchar } from "drizzle-orm/pg-core";
import { products } from "../product/products";
import { orders } from "./order";
import { relations, sql } from "drizzle-orm";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import * as zod from "zod"
import { TProductWithAll } from "@/lib/db/products";

export const ordersToProducts = pgTable(
    "orders_to_products",
    {
        orderId: uuid("order_id")
            .references(() => orders.id, { onDelete: "cascade" })
            .notNull(),
        productId: uuid("product_id")
            .references(() => products.id, { onDelete: "cascade" })
            .notNull(),
        quantity: integer("quantity").notNull(),
        size: varchar("size", { length: 255 }).notNull(),
        color: varchar("color", { length: 255 }).notNull(),
        createdAt: timestamp("created_at", {
            mode: "string",
        })
            .notNull()
            .defaultNow(),
        updatedAt: timestamp("updated_at", {
            mode: "string",
        })
            .notNull()
            .defaultNow(),
    },
    (t) => [
        primaryKey({ columns: [t.productId, t.orderId] }), // Composite primary key
        check("quantity_positive_check", sql`quantity > 0`), // Ensure quantity is positive
    ]
);

export const ordersToProductsRelations = relations(ordersToProducts, ({ one }) => ({
    order: one(orders, {
        fields: [ordersToProducts.orderId],
        references: [orders.id],
    }),
    product: one(products, {
        fields: [ordersToProducts.productId],
        references: [products.id],
    }),
}));


export const OrdersToProductSchema = createSelectSchema(ordersToProducts)
export const NewOrdersToProductSchema = createInsertSchema(ordersToProducts)

export type TOrdersToProducts = zod.infer<typeof OrdersToProductSchema> & {
    product : TProductWithAll,
}
export type TNewOrdersToProducts = zod.infer<typeof NewOrdersToProductSchema>