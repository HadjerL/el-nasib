import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { NewProductDiscountSchema, productDiscounts } from '@/drizzle/schema/product/product-discounts';

export async function POST(request: Request) {
    const formData = await request.formData();
    
    try {
        // Parse form data
        const nameValue = formData.get('name');
        const isActivated = formData.get('isActivated') === 'true' ? true : false;
        const name = nameValue && typeof nameValue === 'string' ? parseFloat(nameValue) : null;

        if (name === null || isNaN(name)) {
            throw new Error("Invalid 'name' value provided in form data.");
        }

        // Validate and create color
        const validatedData = NewProductDiscountSchema.parse({
                discount: name,
                isActivated,
        });

        const newColor = await db
            .insert(productDiscounts)
            .values(validatedData)
            .returning();

        return NextResponse.json(newColor[0]);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la création de la couleur." },
            { status: 500 }
        );
    }
}