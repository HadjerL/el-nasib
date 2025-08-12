import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { NewProductSizeGroupSchema, productSizeGroups } from '@/drizzle/schema/product/product-size-groups';

export async function POST(request: Request) {
    const formData = await request.formData();
    
    try {
        // Parse form data
        const name = formData.get('name') as string;

        // Validate and create size
        const validatedData = NewProductSizeGroupSchema.parse({
            name,
        });

        const newSizeGroup = await db
            .insert(productSizeGroups)
            .values(validatedData)
            .returning();

        return NextResponse.json(newSizeGroup[0]);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la création du groupe de tailles." },
            { status: 500 }
        );
    }
}