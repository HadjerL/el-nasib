'use server'

import { statusSchema } from "@/ui/dashboard/orders/status-popup";
import { orders, ordersToProducts, products } from "@/drizzle/schema";
import { users } from "@/drizzle/schema/users/users";
import { revalidatePath } from "next/cache";
import { and, eq, sql } from "drizzle-orm";
import { AuthError } from 'next-auth';
import { db } from "@/drizzle/db";
import { signIn } from '@/auth';
import bcrypt from 'bcryptjs';
import { z } from "zod";
import { redirect } from "next/navigation";
import { createSession, decrypt, deleteSession } from "./session";
import { cookies } from "next/headers";
import { TProduct } from "@/drizzle/schema/product/products";

export const deleteAdminWithId = async (id: string) => {
    try {
        await db.delete(users)
            .where(eq(users.id, id));
        
        revalidatePath('/managingCenter/dashboard/admins');
        return { success: true };
    } catch (error) {
        console.error(error);
        return { 
            success: false, 
            error: error instanceof Error ? error.message : "Erreur inconnue"
        };
    }
};

export async function deleteOrderWithId(id: string) {
    try {
        await db.delete(orders)
            .where(eq(orders.id, id))
            .returning();
        
        revalidatePath('/managingCenter/dashboard/orders');
        return { success: true };
    } catch (error) {
        console.error("Error deleting order:", error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

export type TOrderProducts = Awaited<
    ReturnType<typeof getOrderProducts>
>;
export async function getOrderProducts(id: string){
    try{
        const products = await db.query.orders.findFirst({
            where: (orders, { eq }) => eq(orders.id, id),
            with: {
                ordersToProducts: { with: { product: true }},
            },
        })
        return products;
    } catch (error) {
        console.error("Error getting order products:", error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

export async function updateOrderStatus(id: string, status: z.infer<typeof statusSchema>["status"]) {
    try {
        await db.update(orders)
            .set({ status: status as "EN_ATTENTE" | "CONFIRMÉ" | "EXPÉDIÉ" | "RETOURNÉ" | "ARCHIVÉ" | "ANNULÉ" })
            .where(eq(orders.id, id))
            .returning();
        revalidatePath('/managingCenter/dashboard/orders');
        return { success: true };
    } catch (error) {
        console.error("Error updating order status:", error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

export async function returnPartial(
    orderId: string, 
    status: string,
    returnedItems: Array<{ id: string, returnedQuantity: number, quantity: number }>
) {
    console.log(orderId, status, returnedItems);
    try {
        await db.transaction(async (tx) => {
            // Retrieve the original order with its order items.
            const orderRecord = await tx.query.orders.findFirst({
                where: (order, { eq }) => eq(order.id, orderId),
                with: { ordersToProducts: true },
            });
            if (!orderRecord) throw new Error("Order not found");

            // Prepare arrays for tracking updates and for the returned items (to be added to a new order).
            const returnedForNewOrder: Array<{
                productId: string;
                quantity: number;
                size: string;
                color: string;
            }> = [];

            // Process each returned item.
            for (const ret of returnedItems) {
                // Find the original order item in this order
                const originalItem = orderRecord.ordersToProducts.find(
                    item => item.productId === ret.id
                );
                if (!originalItem) continue; // Skip if not found

                // When the returned quantity is less than the original:
                if (ret.returnedQuantity < ret.quantity) {
                    const newQuantity = originalItem.quantity - ret.returnedQuantity;
                    // Update the original order item with the remaining quantity.
                    await tx.update(ordersToProducts)
                        .set({ quantity: newQuantity })
                        .where(
                            and(
                                eq(ordersToProducts.orderId, orderId),
                                eq(ordersToProducts.productId, ret.id)
                            )
                        );
                    // Store returned part for new order creation.
                    returnedForNewOrder.push({
                        productId: ret.id,
                        quantity: ret.returnedQuantity,
                        size: originalItem.size,
                        color: originalItem.color,
                    });
                } else if (ret.returnedQuantity === ret.quantity) {
                    // Full return for this product:
                    // Remove the order item.
                    await tx.delete(ordersToProducts)
                        .where(
                            and(
                                eq(ordersToProducts.orderId, orderId),
                                eq(ordersToProducts.productId, ret.id)
                            )
                        );
                    // Add it to the new order records.
                    returnedForNewOrder.push({
                        productId: ret.id,
                        quantity: ret.returnedQuantity,
                        size: originalItem.size,
                        color: originalItem.color,
                    });
                } else {
                    throw new Error("La quantité retournée ne peut pas dépasser la quantité originale.");
                }
            }

            // Determine if the entire order has been returned.
            const allItemsReturned = orderRecord.ordersToProducts.every((item) => {
                const ret = returnedItems.find(r => r.id === item.productId);
                return ret && ret.returnedQuantity === item.quantity;
            });

            if (allItemsReturned) {
                // Update original order status to RETOURNÉ if all items are fully returned.
                await tx.update(orders)
                    .set({ status: "RETOURNÉ" })
                    .where(eq(orders.id, orderId));
                // No need to create a new order.
            } else if (returnedForNewOrder.length > 0) {
                // Create new order for the returned items with status RETOURNÉ.
                const newOrderInsert = await tx.insert(orders)
                    .values({
                        wilayaCode: orderRecord.wilayaCode,
                        cityId: orderRecord.cityId,
                        firtName: orderRecord.firtName,
                        lastName: orderRecord.lastName,
                        phoneNumber: orderRecord.phoneNumber,
                        secondaryPhoneNumber: orderRecord.secondaryPhoneNumber,
                        address: orderRecord.address,
                        status: "RETOURNÉ",
                    })
                    .returning();
                const newOrderRecord = newOrderInsert[0];

                // Insert new order items for the returned items.
                for (const item of returnedForNewOrder) {
                    await tx.insert(ordersToProducts).values({
                        orderId: newOrderRecord.id,
                        productId: item.productId,
                        quantity: item.quantity,
                        size: item.size,
                        color: item.color,
                    });
                }
            }
            return orderRecord;
        });
        
        revalidatePath('/managingCenter/dashboard/orders');
        return { success: true };
    } catch (error) {
        console.error("Error processing return:", error);
        return { 
            success: false, 
            error: error instanceof Error ? error.message : 'Unknown error' 
        };
    }
}


export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    for (const [key, value] of formData.entries()) {
        console.log(key, value);
    }
    try {
        
        await signIn('credentials', formData);
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return 'Invalid credentials.';
                default:
                    return 'Something went wrong.';
            }
        }
        throw error;
    }
}

const algerianPhoneNumberRegex = /^(?:\+213|0)(5|6|7)\d{8}$/;

const authSchema = z.object({
    phoneNumber: z.string().regex(algerianPhoneNumberRegex, "Numéro de téléphone non valide."),
    password: z
        .string()
        .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
        .regex(/[a-zA-Z]/, "Le mot de passe doit contenir au moins une lettre.")
        .regex(/\d/, "Le mot de passe doit contenir au moins un chiffre.")
        .regex(/[@$!%*?&]/, "Le mot de passe doit contenir au moins un caractère spécial."),
});

export async function logIn(
    prevState: {
        errors: {
            phoneNumber?: string[] | undefined;
            password?: string[] | undefined;
        };
    } | undefined,
    formData: FormData
){
    const result = authSchema.safeParse(Object.fromEntries(formData));    
    if(!result.success){
        return{
            errors: result.error.flatten().fieldErrors
        }
    }
    const { phoneNumber, password } = result.data
    const user = await db.query.users.findFirst({
        where: ((users, {eq}) => eq(users.phoneNumber, phoneNumber))
    })
    if(!user) return { 
        errors: { 
            phoneNumber: ["Numéro de téléphone ou mot de passe invalide"] 
        } 
    }
    const passwordMatch = await bcrypt.compare(password, user.password)
    if(!passwordMatch) return { 
        errors: { 
            password: ["Numéro de téléphone ou mot de passe invalide"] 
        } 
    }
    await createSession(user.id, user.role, user.firstName, user.lastName);
    redirect("/managingCenter/dashboard/orders");
}


export async function getCookie(){
    const cookie = (await cookies()).get("session")?.value
    const session = await decrypt(cookie)
    return session
}

export async function logout() {
    await deleteSession();
    redirect("/managingCenter");
}


export async function getOrderCountByStatus(){
    try{
        const orderByStatus = await db
        .select({
            statut: orders.status,
            nombre: sql<number>`count(*)`,
        })
        .from(orders)
        .groupBy(orders.status)
        .execute()
        console.log("🚀 ~ RadarChartStatutCommandes ~ orderByStatus:", orderByStatus)
        return orderByStatus;
    } catch (error) {
        return { error: error instanceof Error ? error.message : 'Unknown error' };
    }
}


export async function toggleShowOnHome(id: string, value: boolean) : Promise<TProduct | { error: string }> {
    try{
        const updatedProduct = await db
            .update(products)
            .set({ showOnHome: value })
            .where(eq(products.id, id))
            .returning();
        revalidatePath('/managingCenter/dashboard/products');
        return updatedProduct[0];
    } catch (error) {
        console.error("Error toggling showOnHome:", error);
        return { error: error instanceof Error ? error.message : 'Unknown error' };
    }
}