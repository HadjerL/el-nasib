import{ pgTable, uuid, integer, timestamp, varchar } from "drizzle-orm/pg-core";
import { createSelectSchema, createInsertSchema } from "drizzle-zod";
import * as zod from "zod"
import { relations } from "drizzle-orm";
import { wilayas, WilayaSchema } from "./wilaya";

export const wilayaTarif = pgTable("wilaya_tarifs", {
    id: uuid("id").defaultRandom().primaryKey(),
    wilayaCode: varchar("wilaya_code", { length: 2 }).references(()=> wilayas.wilayaCode, {onDelete: "cascade"}).notNull(),
    tarif: integer("tarif").notNull(),
    tarifStopdesk: integer("tarif_stopdesk").notNull(),
    createdAt: timestamp("created_at", {
        mode: "string"
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", {
        mode: "string"
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString())
})

export const wilayaTarifRelations = relations(wilayaTarif, ({one}) => ({
    wilaya: one(wilayas, {
        fields: [wilayaTarif.wilayaCode],
        references: [wilayas.wilayaCode]
    })
}))

export const WilayaTarifSchema = createSelectSchema(wilayaTarif);
export const NewWilayaTarifSchema = createInsertSchema(wilayaTarif).pick({
    // wilayaCode: true,
    tarif: true,
    // tarifStopdesk: true
});

export type TWilayaTarif = zod.infer<typeof WilayaTarifSchema>&{
    wilaya: zod.infer<typeof WilayaSchema>
};
export type TNewWilayaTarif = zod.infer<typeof NewWilayaTarifSchema>;