import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { writeFile, unlink, mkdir } from 'fs/promises';
import { join } from 'path';
import { randomUUID } from 'crypto';
import { existsSync } from 'fs';
import { eq } from 'drizzle-orm';
import { productBrands } from '@/drizzle/schema';
import { NewProductBrandSchema } from '@/drizzle/schema/product/product-brand';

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
        const description = formData.get('description') as string;
        const imageFile = formData.get('image') as File | null;
        const existingImageUrl = formData.get('existingImageUrl') as string | null;
        console.log("🚀 ~ existingImageUrl:", existingImageUrl)
        
        let imageUrl = existingImageUrl || null;
        
        // Handle new image upload if provided
        if (imageFile && imageFile.size > 0) {
            // Generate unique filename
            const uniqueName = `${randomUUID()}-${imageFile.name}`;
            const bytes = await imageFile.arrayBuffer();
            const buffer = Buffer.from(bytes);

            // Define paths
            const uploadDir = join(process.cwd(), 'public/uploads');
            const publicUrl = `/uploads/${uniqueName}`;
            const filePath = join(uploadDir, uniqueName);

            // Ensure upload directory exists
            if (!existsSync(uploadDir)) {
                await mkdir(uploadDir, { recursive: true });
            }
            
            // Write new file to filesystem
            await writeFile(filePath, buffer);
            
            // Delete old image if it exists
            if (existingImageUrl) {
                const oldFilename = existingImageUrl.split('/uploads/')[1];
                if (oldFilename) {
                    const oldFilePath = join(process.cwd(), 'public/uploads', oldFilename);
                    await unlink(oldFilePath).catch(console.error);
                }
            }
            
            imageUrl = publicUrl;
        }
        
        // Validate and update brand
        const validatedData = NewProductBrandSchema.parse({
            name,
            description,
            imageUrl: imageUrl || '', // Fallback to empty string if no image
        });
        
        const updatedBrand = await db
            .update(productBrands)
            .set(validatedData)
            .where(eq(productBrands.id, params.id))
            .returning();
        
        return NextResponse.json(updatedBrand[0]);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la mise à jour de la marque." },
            { status: 500 }
        );
    }
}