import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import * as zod from "zod"

export const sellingPoints = pgTable("selling_points", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 225 }).notNull().unique(),
    location: varchar("location",{ length: 255}).notNull(),
    gmUrl: varchar("google_map_url", { length: 500 }).notNull(),
    phoneNumber: varchar("phone_number", { length: 15 }),
    email: varchar("email", { length: 255 }).unique(),
    createdAt: timestamp("created_at", { mode: "string" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { 
        mode: "string" 
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
})

export const SellingPointsSchema = createSelectSchema(sellingPoints)
export const NewSellingPointsSchema = createInsertSchema(sellingPoints).pick({
    name: true,
    location: true,
    gmUrl: true,
    phoneNumber: true,
    email: true,
})

export type TSellingPoint = zod.infer<typeof SellingPointsSchema>
export type TNewSellingPoint = zod.infer<typeof NewSellingPointsSchema>