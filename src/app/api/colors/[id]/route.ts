import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { eq } from 'drizzle-orm';
import { NewProductColorSchema, productColors } from '@/drizzle/schema/product/product-colors';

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
        
        // Validate and update color
        const validatedData = NewProductColorSchema.parse({
            name,
        });
        
        const updatedCcolor = await db
            .update(productColors)
            .set(validatedData)
            .where(eq(productColors.id, params.id))
            .returning();
        return NextResponse.json(updatedCcolor[0]);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la mise à jour de la coleur." },
            { status: 500 }
        );
    }
}