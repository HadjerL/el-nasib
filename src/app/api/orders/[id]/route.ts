// app/api/orders/[id]/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { eq } from 'drizzle-orm';
import { orders, ordersToProducts } from '@/drizzle/schema';
import { z } from 'zod';

const algerianPhoneNumberRegex = /^(?:\+213|0)(5|6|7)\d{8}$/;

const orderSchema = z.object({
    firstName: z.string().min(1, "الاسم مطلوب").max(225, "الاسم طويل جدًا"),
    lastName: z.string().min(1, "اللقب مطلوب").max(225, "اللقب طويل جدًا"),
    phoneNumber: z.string().regex(algerianPhoneNumberRegex, "رقم الهاتف غير صالح."),
    secondaryPhoneNumber: z
        .string()
        .optional()
        .refine(
            (value) => !value || algerianPhoneNumberRegex.test(value),
            "رقم الهاتف الثانوي غير صالح."
        ),
    wilaya: z.string().min(1, "الرجاء اختيار الولاية"),
    city: z.string().min(1, "الرجاء اختيار البلدية"),
    address: z.string().min(1, "العنوان مطلوب").max(500, "العنوان طويل جدًا"),

    cart: z.array(
        z.object({
            id: z.string(),
            quantity: z.number().min(1, "الكمية يجب أن تكون 1 أو أكثر"),
            size: z.string().min(1, "الحجم مطلوب").max(255, "الحجم طويل جدًا"),
            color: z.string().min(1, "اللون مطلوب").max(255, "اللون طويل جدًا"),
        })
    ),
});

export async function PUT(
    request: Request,
    param: { 
        params: Promise<{ id: string }> 
    }
) {
    try {
        const body = await request.json();
        const params = await param.params
        const orderId = params.id;
        
        // Validate the incoming data
        const validatedData = orderSchema.parse(body);
        
        const updatedOrder = await db.transaction(async (tx) => {
            // Update the order
            const [order] = await tx.update(orders)
                .set({
                    firtName: validatedData.firstName,
                    lastName: validatedData.lastName,
                    phoneNumber: validatedData.phoneNumber,
                    secondaryPhoneNumber: validatedData.secondaryPhoneNumber || null,
                    wilayaCode: validatedData.wilaya,
                    cityId: validatedData.city,
                    address: validatedData.address,
                })
                .where(eq(orders.id, orderId))
                .returning();
            
            // Delete existing order products
            await tx.delete(ordersToProducts)
                .where(eq(ordersToProducts.orderId, orderId));
            
            // Insert updated order products
            if (validatedData.cart?.length > 0) {
                await tx.insert(ordersToProducts).values(
                    validatedData.cart.map(item => ({
                        orderId: order.id,
                        productId: item.id,
                        quantity: item.quantity,
                        size: item.size,
                        color: item.color,
                    }))
                );
            }
            
            return order;
        });
        
        return NextResponse.json({
            success: true,
            data: updatedOrder,
            message: "Order updated successfully",
        });
    } catch (error) {
        console.error(error);
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { 
                    success: false,
                    errors: error.errors,
                    message: "Validation error" 
                },
                { status: 400 }
            );
        }
        return NextResponse.json(
            { 
                success: false,
                message: "Internal server error" 
            },
            { status: 500 }
        );
    }
}