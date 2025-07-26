import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import { wilayas } from "./wilaya";
import { orders } from "./order";
import * as zod from "zod"

export const cities = pgTable("cities", {
    id: uuid("id").defaultRandom().primaryKey(), // Unique primary key
    wilayaCode: varchar("wilaya_code").notNull().references(() => wilayas.wilayaCode, {onDelete: 'cascade'}),
    communeNameAscii: varchar("commune_name_ascii").notNull(),
    communeName: varchar("commune_name").notNull(),
    dairaNameAscii: varchar("daira_name_ascii").notNull(),
    dairaName: varchar("daira_name").notNull(),
    createdAt: timestamp("created_at", { 
        mode: "string" 
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { 
        mode: "string" 
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
});


export const cityRelations = relations(cities, ({one, many}) => ({
    wilaya: one(wilayas,{
        fields: [cities.wilayaCode],
        references: [wilayas.wilayaCode]
    }),
    orders: many(orders)
    
}))


export const CitySchema = createSelectSchema(cities)
export const NewCitySchema = createInsertSchema(cities).pick({
    wilayaCode: true, 
    communeName: true, 
    communeNameAscii: true,
    dairaName: true, 
    dairaNameAscii: true
})

export type TCity = zod.infer<typeof CitySchema>
export type TNewCity = zod.infer<typeof NewCitySchema>