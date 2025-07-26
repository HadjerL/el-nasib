import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { TWilaya, wilayas } from "./wilaya";
import { cities, TCity } from "./city";
import { relations } from "drizzle-orm";
import { ordersToProducts, TOrdersToProducts } from "./orders-to-products";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import * as zod from "zod"

export const orderStatuses = [
    'EN_ATTENTE',      // Waiting
    'CONFIRMÉ',        // Confirmed
    'EXPÉDIÉ',         // Shipped
    'RETOURNÉ',        // Returned
    'ARCHIVÉ',         // Archived
    'ANNULÉ',          // Canceled
] as const;

export const orders = pgTable("orders", {
    id: uuid("id").defaultRandom().primaryKey(),
    wilayaCode: varchar("wilaya_code").notNull().references(() => wilayas.wilayaCode),
    cityId: uuid("city_id").notNull().references(() => cities.id),
    firtName: varchar("first_name", { length: 225 }).notNull(),
    lastName: varchar("last_name", { length: 225 }).notNull(),
    phoneNumber: varchar("phone_number", { length: 15 }).notNull(),
    secondaryPhoneNumber: varchar("secondary_phone_number", { length: 15 }),
    address: varchar("address", {length: 500}).notNull(),
    status: varchar("status", {length: 10, enum: orderStatuses})
    .notNull()
    .default('EN_ATTENTE'),
    createdAt: timestamp("created_at", { mode: "string" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { 
        mode: "string" 
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
})



export const orderRelation = relations(orders, ({one, many})=>({
    wilaya: one(wilayas, {
        fields: [orders.wilayaCode],
        references: [wilayas.wilayaCode]
    }),
    city: one(cities,{
        fields: [orders.cityId],
        references: [cities.id]
    }),
    ordersToProducts: many(ordersToProducts)
}))

export const OrderSchema = createSelectSchema(orders);
export const NewOrderSchema = createInsertSchema(orders).pick({
    wilayaCode: true,
    cityId: true,
    firtName: true,
    lastName: true,
    phoneNumber: true,
    secondaryPhoneNumber: true,
    address: true,
    status: true,
})

export type TOrder = zod.infer<typeof OrderSchema>& {
    wilaya: TWilaya,
    city: TCity,
    ordersToProducts: TOrdersToProducts[],
}
export type TNewOrder = zod.infer<typeof NewOrderSchema>