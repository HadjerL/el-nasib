import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { eq } from 'drizzle-orm';
import { NewWilayaTarifSchema, wilayaTarif } from '@/drizzle/schema/order/tarifs';
import { productColors } from '@/drizzle/schema/product/product-colors';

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
        const tarifEntry = formData.get('tarif');
        let tarif: number;
        if (typeof tarifEntry === 'string') {
            tarif = Number(tarifEntry);
            if (Number.isNaN(tarif)) {
                throw new Error('Invalid tarif value');
            }
        } else {
            // tarif is either null or a File (invalid)
            throw new Error('Missing or invalid tarif');
        }
        
        // Validate and update color
        const validatedData = NewWilayaTarifSchema.parse({
            tarif,
        });
        
        const upadtedTarif = await db
            .update(wilayaTarif)
            .set(validatedData)
            .where(eq(wilayaTarif.id, params.id))
            .returning();
        return NextResponse.json(upadtedTarif[0]);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la mise à jour de le tarif." },
            { status: 500 }
        );
    }
}