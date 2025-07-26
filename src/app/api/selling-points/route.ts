import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { NewSellingPointsSchema, sellingPoints } from '@/drizzle/schema/store/selling-points';
import { extractDbError } from '@/lib/utils';

export async function POST(request: Request) {
    const formData = await request.formData();
    
    try {
        // Parse form data
        const name = formData.get('name') as string;
        const location = formData.get('location') as string;
        const gmUrl = formData.get('gmUrl') as string;
        const phoneNumber = formData.get('phoneNumber') as string;
        const email = formData.get('email') as string;
        // Validate and create selling point
        const validatedData = NewSellingPointsSchema.parse({
            name,
            location,
            gmUrl,
            phoneNumber,
            email,
        });

        const newSellingPoint = await db
            .insert(sellingPoints)
            .values(validatedData)
            .returning();

        return NextResponse.json(newSellingPoint[0]);
    } catch (error) {
        console.error('Database error:', error);
        const errorMessage = extractDbError(error);
        return NextResponse.json(
            { error: errorMessage },
            { status: 400 }
        );
    }
}