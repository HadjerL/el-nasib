import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { eq } from 'drizzle-orm';
import { NewProductDiscountSchema, productDiscounts } from '@/drizzle/schema/product/product-discounts';

export async function PUT(
    request: Request,
    param: { 
        params: Promise<{ id: string }>
    }
) {
    const formData = await request.formData();

    const params = await param.params
    
    try {
        // Parse form data
        const nameValue = formData.get('name');
        const isActivated = formData.get('isActivated') === 'true' ? true : false;
        
        const name = nameValue && typeof nameValue === 'string' ? parseFloat(nameValue) : null;

        if (name === null || isNaN(name)) {
            throw new Error("Invalid 'name' value provided in form data.");
        }

        // Validate and update discount
        const validatedData = NewProductDiscountSchema.parse({
            discount: name,
            isActivated,
        });
        
        const updatedDiscount = await db
            .update(productDiscounts)
            .set(validatedData)
            .where(eq(productDiscounts.id, params.id))
            .returning();
        
        return NextResponse.json(updatedDiscount[0]);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la mise à jour de la promotion." },
            { status: 500 }
        );
    }
}