import { NewSellingPointsSchema, sellingPoints } from '@/drizzle/schema/store/selling-points';
import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { eq } from 'drizzle-orm';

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
        const location = formData.get('location') as string;
        const gmUrl = formData.get('gmUrl') as string;
        const phoneNumber = formData.get('phoneNumber') as string;
        const email = formData.get('email') as string;
    
      // Validate and update category
        const validatedData = NewSellingPointsSchema.parse({
            name,
            location,
            gmUrl,
            phoneNumber,
            email,
        });
    
        const [updatedSellingPoint] = await db
            .update(sellingPoints)
            .set(validatedData)
            .where(eq(sellingPoints.id, params.id))
            .returning();
        
        return NextResponse.json(updatedSellingPoint);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la mise à jour de point de vente." },
            { status: 500 }
        );
    }
}