import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import * as zod from "zod"

export const users = pgTable("users", {
    id: uuid("id").defaultRandom().primaryKey(),
    firstName: varchar("first_name", { length: 255 }).notNull(),
    lastName: varchar("last_name", { length: 225 }).notNull(),
    password: varchar("password", { length: 225 }).notNull(),
    phoneNumber: varchar("phone_number", { length: 15 }).notNull().unique(),
    role:varchar("role", {enum: ["Admin", "Moderateur"]}).notNull(),
    createdAt: timestamp("created_at", { mode: "string" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { 
        mode: "string" 
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
})


export const UserSchema = createSelectSchema(users)
export const NewUserSchema = createInsertSchema(users).pick({
    firstName: true,
    lastName: true,
    password: true,
    phoneNumber: true,
    role: true
})


export type TUser = zod.infer<typeof UserSchema>
export type TNewUser = zod.infer<typeof NewUserSchema>

