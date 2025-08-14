import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { eq } from 'drizzle-orm';
import { NewProductSizeSchema, productSizes } from '@/drizzle/schema/product/product-sizes';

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
        const name = formData.get('name') as string;
        const sizeGroupId = formData.get('sizeGroupId') as string;
        
        // Validate and update size
        const validatedData = NewProductSizeSchema.parse({
            name,
            sizeGroupId,
        });
        
        const updatedSize = await db
            .update(productSizes)
            .set(validatedData)
            .where(eq(productSizes.id, params.id))
            .returning();
        return NextResponse.json(updatedSize[0]);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la mise à jour de la taille." },
            { status: 500 }
        );
    }
}