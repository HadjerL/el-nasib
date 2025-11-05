import { pgTable, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import { cities } from "./city";
import * as zod from "zod"
import { orders } from "./order";
import { wilayaTarif } from "./tarifs";

export const wilayas = pgTable("wilayas", { 
    wilayaCode: varchar("wilaya_code", { length: 2 }).notNull().primaryKey(),
    wilayaNameAscii: varchar("wilaya_name_ascii").notNull(), 
    wilayaName: varchar("wilaya_name").notNull(), 
    createdAt: timestamp("created_at", { 
        mode: "string" 
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { 
        mode: "string" 
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString()),
});

export const wilayaRelations = relations(wilayas, ({many,one}) => ({
    cities: many(cities),
    orders: many(orders),
    wilayaTarifs: one(wilayaTarif),
}))

export const WilayaSchema = createSelectSchema(wilayas)
export const NewWilayaSchema = createInsertSchema(wilayas).pick({
    wilayaCode: true, 
    wilayaName: true, 
    wilayaNameAscii: true,
})

export type TWilaya = zod.infer<typeof WilayaSchema> 
export type TNewWilaya = zod.infer<typeof NewWilayaSchema>

