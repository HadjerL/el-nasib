import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { randomUUID } from 'crypto';
import { existsSync } from 'fs';
import { NewProductCategorySchema, productCategories } from '@/drizzle/schema/product/product-categories';

export async function POST(request: Request) {
    const formData = await request.formData();
    
    try {
        // Parse form data
        const name = formData.get('name') as string;
        const description = formData.get('description') as string;
        const imageFile = formData.get('image') as File;

        // Validate file
        if (!imageFile || imageFile.size === 0) {
            return NextResponse.json(
                { error: "L'image est requise." },
                { status: 400 }
            );
        }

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

        // Write file to filesystem
        await writeFile(filePath, buffer);

        // Validate and create category
        const validatedData = NewProductCategorySchema.parse({
            name,
            description,
            imageUrl: publicUrl,
        });

        const newCategory = await db
            .insert(productCategories)
            .values(validatedData)
            .returning();

        return NextResponse.json(newCategory[0]);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la création de la catégorie." },
            { status: 500 }
        );
    }
}