// app/api/products/[id]/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/drizzle/db';
import { writeFile, unlink, mkdir } from 'fs/promises';
import { join } from 'path';
import { randomUUID } from 'crypto';
import { existsSync } from 'fs';
import { eq, and, inArray } from 'drizzle-orm';
import { 
    products,
    NewProductSchema,
} from '@/drizzle/schema/product/products';
import { 
    productImages, 
    productsToCategories, 
    productsToColors, 
    productsToDiscounts, 
    productsToSizes 
} from '@/drizzle/schema';

export async function PUT(
    request: Request,
    param: { 
        params: Promise<{ id: string }>
    }
) {
    const params = await param.params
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
        const removedImageUrls = formData.getAll('removedAdditionalImageUrls') as string[];
        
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
        
        let validatedProduct;
        if(!!brandId){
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
        
        // Helper function to delete old images
        const deleteOldImages = async (imageUrls: string[]) => {
            for (const url of imageUrls) {
                const filename = url.split('/uploads/products/')[1];
                if (filename) {
                    const filePath = join(process.cwd(), 'public/uploads/products', filename);
                    await unlink(filePath).catch(console.error);
                }
            }
        };
        
        // Use transaction for all database operations
        const result = await db.transaction(async (tx) => {
            // Update product
            const [updatedProduct] = await tx
                .update(products)
                .set(validatedProduct)
                .where(eq(products.id, params.id))
                .returning();

            // Delete all existing relationships (we'll recreate them)
            await tx.delete(productsToCategories)
                .where(eq(productsToCategories.productId, params.id));

            await tx.delete(productsToSizes)
                .where(eq(productsToSizes.productId, params.id));

            await tx.delete(productsToDiscounts)
                .where(eq(productsToDiscounts.productId, params.id));

            // Handle color relationships and images
            const existingColorRelations = await tx.query.productsToColors
                .findMany({
                    where: eq(productsToColors.productId, params.id)
                });
            
            // Get IDs of colors that are being removed
            const existingColorIds = existingColorRelations.map(r => r.colorId);
            const newColorIds = [
                ...(principleColorId ? [principleColorId] : []),
                ...otherColors.map(c => c.colorId)
            ];
            const colorsToRemove = existingColorIds.filter(id => !newColorIds.includes(id));
            
            if (colorsToRemove.length > 0) {
                // Delete images for removed colors
                const imagesToDelete = await tx.query.productImages
                    .findMany({
                        where: inArray(productImages.colorId, colorsToRemove)
                    });
                
                await deleteOldImages(imagesToDelete.map(img => img.url));
                
                // Delete the image records and color relationships
                await tx.delete(productImages)
                    .where(inArray(productImages.colorId, colorsToRemove));
                
                await tx.delete(productsToColors)
                    .where(
                        and(
                            eq(productsToColors.productId, params.id),
                            inArray(productsToColors.colorId, colorsToRemove)
                        )
                    );
            }
            
            // Process principle color images if exists
            if (principleColorId) {
                // Check if this color relationship already exists
                const existingRelation = existingColorRelations.find(r => 
                    r.colorId === principleColorId && r.isMain
                );
                
                if (!existingRelation) {
                    // Create new product to color relationship
                    await tx.insert(productsToColors).values({
                        productId: params.id,
                        colorId: principleColorId,
                        isMain: true
                    });
                }
                
                // Delete existing main image if new one is provided
                if (principleColorImage) {
                    const existingMainImage = await tx.query.productImages
                        .findFirst({
                            where: and(
                                eq(productImages.productId, params.id),
                                eq(productImages.colorId, principleColorId),
                                eq(productImages.isMain, true)
                            )
                        });
                    
                    if (existingMainImage) {
                        await deleteOldImages([existingMainImage.url]);
                        await tx.delete(productImages)
                            .where(eq(productImages.id, existingMainImage.id));
                    }
                    
                    // Upload new main image
                    const imageUrl = await uploadImage(principleColorImage);
                    await tx.insert(productImages).values({
                        productId: params.id,
                        colorId: principleColorId,
                        url: imageUrl,
                        isMain: true
                    });
                }
                console.log('Received additional images:', principleColorAdditionalImages);
                // Handle additional images
                
                if (removedImageUrls.length > 0) {
                    const imagesToDelete = await tx.query.productImages
                    .findMany({
                        where: and(
                        eq(productImages.productId, params.id),
                        eq(productImages.colorId, principleColorId),
                        eq(productImages.isMain, false),
                        inArray(productImages.url, removedImageUrls)
                        )
                    });
                    
                    if (imagesToDelete.length > 0) {
                    await deleteOldImages(imagesToDelete.map(img => img.url));
                    await tx.delete(productImages)
                        .where(inArray(productImages.id, imagesToDelete.map(img => img.id)));
                    }
                }

                if (principleColorAdditionalImages.length > 0) {
                    // Filter out any empty files (just in case)
                    const validFiles = principleColorAdditionalImages.filter(file => file.size > 0);
                    
                    // Only upload new files that don't already exist
                    const existingUrls = await tx.query.productImages.findMany({
                        where: and(
                            eq(productImages.productId, params.id),
                            eq(productImages.colorId, principleColorId),
                            eq(productImages.isMain, false)
                        )
                    }).then(images => images.map(img => img.url));

                    for (const file of validFiles) {
                        // Skip if this file already exists
                        const fileUrl = `/uploads/products/${randomUUID()}-${file.name}`;
                        if (existingUrls.includes(fileUrl)) continue;

                        const imageUrl = await uploadImage(file);
                        await tx.insert(productImages).values({
                            productId: params.id,
                            colorId: principleColorId,
                            url: imageUrl,
                            isMain: false
                        });
                    }
                }
            }
            
            // Process other colors
            for (const color of otherColors) {
                // Check if this color relationship already exists
                const existingRelation = existingColorRelations.find(r => 
                    r.colorId === color.colorId && !r.isMain
                );
                
                if (!existingRelation) {
                    // Create product to color relationship
                    await tx.insert(productsToColors).values({
                        productId: params.id,
                        colorId: color.colorId,
                        isMain: false
                    });
                }
                
                // Handle main image for this color
                if (color.mainImage) {
                    // Delete existing main image if it exists
                    const existingMainImage = await tx.query.productImages
                        .findFirst({
                            where: and(
                                eq(productImages.productId, params.id),
                                eq(productImages.colorId, color.colorId),
                                eq(productImages.isMain, true)
                            )
                        });
                    
                    if (existingMainImage) {
                        await deleteOldImages([existingMainImage.url]);
                        await tx.delete(productImages)
                            .where(eq(productImages.id, existingMainImage.id));
                    }
                    
                    // Upload new main image
                    const imageUrl = await uploadImage(color.mainImage);
                    await tx.insert(productImages).values({
                        productId: params.id,
                        colorId: color.colorId,
                        url: imageUrl,
                        isMain: true
                    });
                }
                
                // Handle additional images for this color
                if (color.additionalImages.length > 0) {
                    // Delete all existing additional images for this color
                    const existingAdditionalImages = await tx.query.productImages
                        .findMany({
                            where: and(
                                eq(productImages.productId, params.id),
                                eq(productImages.colorId, color.colorId),
                                eq(productImages.isMain, false)
                            )
                        });
                    
                    if (existingAdditionalImages.length > 0) {
                        await deleteOldImages(existingAdditionalImages.map(img => img.url));
                        await tx.delete(productImages)
                            .where(inArray(productImages.id, existingAdditionalImages.map(img => img.id)));
                    }
                    
                    // Upload new additional images
                    for (const file of color.additionalImages) {
                        const imageUrl = await uploadImage(file);
                        await tx.insert(productImages).values({
                            productId: params.id,
                            colorId: color.colorId,
                            url: imageUrl,
                            isMain: false
                        });
                    }
                }
            }
            
            // Create category relationships
            for (const categoryId of categoryIds) {
                await tx.insert(productsToCategories).values({
                    productId: params.id,
                    categoryId
                });
            }
            
            // Create size relationships
            for (const sizeId of sizeIds) {
                await tx.insert(productsToSizes).values({
                    productId: params.id,
                    sizeId
                });
            }
            
            // Create discount relationships
            for (const discountId of discountIds) {
                await tx.insert(productsToDiscounts).values({
                    productId: params.id,
                    discountId
                });
            }
            
            return updatedProduct;
        });
        
        return NextResponse.json(result);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Erreur lors de la mise à jour du produit." },
            { status: 500 }
        );
    }
}