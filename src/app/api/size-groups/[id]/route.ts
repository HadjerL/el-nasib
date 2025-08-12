import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { eq } from 'drizzle-orm';
import { NewProductSizeGroupSchema, productSizeGroups } from '@/drizzle/schema/product/product-size-groups';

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
        
        // Validate and update size
        const validatedData = NewProductSizeGroupSchema.parse({
            name,
        });
        
        const updatedSizeGroup = await db
            .update(productSizeGroups)
            .set(validatedData)
            .where(eq(productSizeGroups.id, params.id))
            .returning();
        return NextResponse.json(updatedSizeGroup[0]);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la mise à jour du groupe de tailles." },
            { status: 500 }
        );
    }
}