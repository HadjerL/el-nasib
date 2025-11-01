// src/app/api/orders/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/drizzle/db";
import { orders, ordersToProducts } from "@/drizzle/schema"; // adjust paths as needed
import { z } from "zod";

// Define regex for Algerian phone numbers
const algerianPhoneNumberRegex = /^(?:\+213|0)(5|6|7)\d{8}$/;

// Update the order schema to include the cart
const orderSchema = z.object({
    // firstName: z.string().min(1, "الاسم مطلوب").max(225, "الاسم طويل جدًا"),
    // lastName: z.string().min(1, "اللقب مطلوب").max(225, "اللقب طويل جدًا"),
    fullName: z.string().min(1, "الاسم الكامل مطلوب").max(255, "الاسم الكامل طويل جدًا"),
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


export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        console.log("🚀 ~ POST ~ body:", body)
        const validatedData = orderSchema.parse(body);
        const firstName = validatedData.fullName.split(' ')[0];
        const lastName = validatedData.fullName.split(' ').slice(1).join(' ');
        const newOrder = await db.transaction(async (tx) => {
            // Insert into `orders` table
            const insertedOrders = await tx.insert(orders).values({
                firtName: firstName,
                lastName,
                phoneNumber: validatedData.phoneNumber,
                secondaryPhoneNumber: validatedData.secondaryPhoneNumber || null,
                wilayaCode: validatedData.wilaya,
                cityId: validatedData.city,
                address: validatedData.address,
            }).returning();

            const orderRecord = insertedOrders[0];

            // Insert into `ordersToProducts` table
            if (validatedData.cart.length > 0) {
                await tx.insert(ordersToProducts).values(
                    validatedData.cart.map((item) => ({
                        orderId: orderRecord.id,
                        productId: item.id,
                        quantity: item.quantity,
                        size: item.size,
                        color: item.color,
                    }))
                );
            }

            return orderRecord;
        });

        return NextResponse.json({
            success: true,
            data: newOrder,
            message: "تم إنشاء الطلب بنجاح",
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                {
                    success: false,
                    errors: error.errors.map((err) => err.message),
                    message: "هناك خطأ في البيانات المدخلة",
                },
                { status: 400 }
            );
        } else {
            console.error(error);
            return NextResponse.json(
                {
                    success: false,
                    message: "حدث خطأ أثناء معالجة الطلب",
                },
                { status: 500 }
            );
        }
    }
}
