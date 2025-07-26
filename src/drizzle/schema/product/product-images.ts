import { boolean, pgTable, uuid, varchar, timestamp, foreignKey } from "drizzle-orm/pg-core";
import { createSelectSchema, createInsertSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import * as zod from "zod";
import { productsToColors } from "./product-to-colors";

export const productImages = pgTable("product_images", {
    id: uuid("id").defaultRandom().primaryKey(),
    productId: uuid("product_id").notNull(), 
    colorId: uuid("color_id").notNull(), 
    url: varchar("url", { length: 500 }).notNull(),
    isMain: boolean("is_main").notNull().default(false),
    createdAt: timestamp("created_at", {
        mode: "string",
    }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", {
        mode: "string",
    }).notNull().defaultNow().$onUpdate(() => new Date().toISOString()),
}, 
(t) => [
    foreignKey({
        columns: [t.productId, t.colorId],
        foreignColumns: [productsToColors.productId, productsToColors.colorId],
    }).onDelete('cascade')
    // t.foreignKe({ columns: [t.productId, t.colorId], references: [productsToColors.productId, productsToColors.colorId], onDelete: "cascade" }),
]);

export const productImageRelations = relations(productImages, ({ one }) => ({
    productToColor: one(productsToColors, {
        fields: [productImages.productId, productImages.colorId],
        references: [productsToColors.productId, productsToColors.colorId],
    }),
}));

export const ProductImageSchema = createSelectSchema(productImages);
export const NewProductImageSchema = createInsertSchema(productImages).pick({
    productId: true,
    colorId: true,
    url: true,
    isMain: true,
});

export type TProductImage = zod.infer<typeof ProductImageSchema>;
export type TNewProductImage = zod.infer<typeof NewProductImageSchema>;
