import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { NewProductSizeSchema, productSizes } from '@/drizzle/schema/product/product-sizes';

export async function POST(request: Request) {
    const formData = await request.formData();
    
    try {
        // Parse form data
        const name = formData.get('name') as string;
        const sizeGroupId = formData.get('sizeGroupId') as string;

        // Validate and create size
        const validatedData = NewProductSizeSchema.parse({
            name,
            sizeGroupId,
        });

        const newSize = await db
            .insert(productSizes)
            .values(validatedData)
            .returning();

        return NextResponse.json(newSize[0]);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la création de la taille." },
            { status: 500 }
        );
    }
}