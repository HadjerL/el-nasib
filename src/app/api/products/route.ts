// app/api/products/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { randomUUID } from 'crypto';
import { existsSync } from 'fs';
import { 
    products,
    NewProductSchema,
} from '@/drizzle/schema/product/products';
import { productImages, productsToCategories, productsToColors, productsToDiscounts, productsToSizes } from '@/drizzle/schema';

export async function POST(request: Request) {
    const formData = await request.formData();
    
    try {
        // Basic product info
        const name = formData.get('name') as string;
        const description = formData.get('description') as string;
        const price = parseFloat(formData.get('price') as string);
        const brandId = formData.get('brandId') as string;

        // Arrays of IDs
        const categoryIds = JSON.parse(formData.get('categoryIds') as string) as string[];
        const sizeIds = JSON.parse(formData.get('sizeIds') as string) as string[];
        const discountIds = JSON.parse(formData.get('discountIds') as string) as string[];

        // Principle color data
        const principleColorId = formData.get('principleColorId') as string | null;
        const principleColorImage = formData.get('principleColorImage') as File | null;
        const principleColorAdditionalImages = formData.getAll('principleColorAdditionalImages') as File[];

        // Other colors data
        const otherColors: Array<{
            colorId: string;
            mainImage?: File;
            additionalImages: File[];
        }> = [];

        let index = 0;
        while (formData.get(`otherColors[${index}][colorId]`)) {
            const colorId = formData.get(`otherColors[${index}][colorId]`) as string;
            const mainImage = formData.get(`otherColors[${index}][mainImage]`) as File | null;

            // Get ALL additional images for this color
            const additionalImages = formData.getAll(
                `otherColors[${index}][additionalImages]`
            ) as File[];
        
            otherColors.push({
                colorId,
                mainImage: mainImage || undefined,
                additionalImages
            });
        
            index++;
        }
        console.log("🚀 ~ POST ~ otherColors:", otherColors)
        let validatedProduct;
        if(!!brandId){
            // Validate product data
            validatedProduct = NewProductSchema.parse({
                name,
                description,
                price,
                brandId
            });
        } else {
            validatedProduct = NewProductSchema.omit({ brandId: true }).parse({
                name,
                description,
                price,
            });
        }

        // Helper function to upload images
        const uploadImage = async (file: File) => {
            const uniqueName = `${randomUUID()}-${file.name}`;
            const bytes = await file.arrayBuffer();
            const buffer = Buffer.from(bytes);

            const uploadDir = join(process.cwd(), 'public/uploads/products');
            const publicUrl = `/uploads/products/${uniqueName}`;
            const filePath = join(uploadDir, uniqueName);

            if (!existsSync(uploadDir)) {
                await mkdir(uploadDir, { recursive: true });
            }

            await writeFile(filePath, buffer);
            return publicUrl;
        };

        // Use transaction for all database operations
        const result = await db.transaction(async (tx) => {
          // Create product
            const [newProduct] = await tx
                .insert(products)
                .values(validatedProduct)
                .returning();

            // Process principle color images if exists
            if (principleColorId) {
              // Create product to color relationship
                await tx.insert(productsToColors).values({
                    productId: newProduct.id,
                    colorId: principleColorId,
                    isMain: true
            });

              // Upload main image
                if (principleColorImage) {
                    const imageUrl = await uploadImage(principleColorImage);
                    await tx.insert(productImages).values({
                        productId: newProduct.id,
                        colorId: principleColorId,
                        url: imageUrl,
                        isMain: true
                    });
                }

                // Upload additional images
                for (const file of principleColorAdditionalImages) {
                    const imageUrl = await uploadImage(file);
                    await tx.insert(productImages).values({
                        productId: newProduct.id,
                        colorId: principleColorId,
                        url: imageUrl,
                        isMain: false
                    });
                }
            }   

            // Process other colors
            for (const color of otherColors) {
                // Create product to color relationship
                await tx.insert(productsToColors).values({
                    productId: newProduct.id,
                    colorId: color.colorId,
                    isMain: false
                });

                // Upload main image if exists
                if (color.mainImage) {
                    const imageUrl = await uploadImage(color.mainImage);
                    await tx.insert(productImages).values({
                        productId: newProduct.id,
                        colorId: color.colorId,
                        url: imageUrl,
                        isMain: true
                    });
                }

                // Upload additional images
                for (const file of color.additionalImages) {
                    const imageUrl = await uploadImage(file);
                    await tx.insert(productImages).values({
                        productId: newProduct.id,
                        colorId: color.colorId,
                        url: imageUrl,
                        isMain: false
                    });
                }
            }

            // Create category relationships
            for (const categoryId of categoryIds) {
                await tx.insert(productsToCategories).values({
                    productId: newProduct.id,
                    categoryId
                });
            }

            // Create size relationships
            for (const sizeId of sizeIds) {
                await tx.insert(productsToSizes).values({
                    productId: newProduct.id,
                    sizeId
                });
            }

            // Create discount relationships
            for (const discountId of discountIds) {
                await tx.insert(productsToDiscounts).values({
                    productId: newProduct.id,
                    discountId
                });
            }

            return newProduct;
        });

        return NextResponse.json(result);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la création du produit." + error },
            { status: 500 }
        );
    }
}