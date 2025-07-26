import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { NewProductColorSchema, productColors } from '@/drizzle/schema/product/product-colors';

export async function POST(request: Request) {
    const formData = await request.formData();
    
    try {
        // Parse form data
        const name = formData.get('name') as string;

        // Validate and create color
        const validatedData = NewProductColorSchema.parse({
            name,
        });

        const newColor = await db
            .insert(productColors)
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