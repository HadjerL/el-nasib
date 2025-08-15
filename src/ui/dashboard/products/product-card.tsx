import { Card, CardContent } from "@/components/ui/card";
import { TProductWithAll } from "@/lib/db/products";
import { DeleteButton, UpdateButton } from "../common/buttons";
import { unlink } from "node:fs/promises";
import Image from "next/image";
import { join } from "node:path";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";
import { productImages, products, productsToCategories, productsToColors, productsToDiscounts, productsToSizes } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { toggleShowOnHome } from "@/lib/actions";

async function deleteUploadedFile(url: string) {
    try {
        const filename = url.split('/uploads/products/')[1];
        if (filename) {
            const filePath = join(process.cwd(), 'public/uploads/products', filename);
            await unlink(filePath);
        }
    } catch (error) {
        console.error("Error deleting file:", error);
    }
}

export async function deleteProductWithId(id: string) {
    'use server';
    
    try {
        // Perform all operations in a single transaction
        await db.transaction(async (tx) => {
            // First get all image URLs associated with this product
            const productImagesData = await tx.query.productImages
                .findMany({
                    where: eq(productImages.productId, id)
                });

            // Delete all product relationships
            await tx.delete(productsToCategories)
                .where(eq(productsToCategories.productId, id));
            
            await tx.delete(productsToSizes)
                .where(eq(productsToSizes.productId, id));
            
            await tx.delete(productsToDiscounts)
                .where(eq(productsToDiscounts.productId, id));
            
            await tx.delete(productsToColors)
                .where(eq(productsToColors.productId, id));
            
            // Delete all product images records
            await tx.delete(productImages)
                .where(eq(productImages.productId, id));
            
            // Delete the product itself
            const [deleted] = await tx.delete(products)
                .where(eq(products.id, id))
                .returning();
            
            console.log("🚀 ~ deleteProductWithId ~ deleted:", deleted);
            
            // Delete all associated image files (outside transaction but after successful commit)
            if (productImagesData.length > 0) {
                // Note: File operations should be after transaction succeeds
                await Promise.all(
                    productImagesData.map(image => deleteUploadedFile(image.url))
                );
            }
        });

        revalidatePath('/managingCenter/dashboard/products');
        return { success: true };
    } catch (error) {
        console.error("Error deleting product:", error);
        return { 
            success: false, 
            error: error instanceof Error ? error.message : 'Unknown error' 
        };
    }
}


export default function ProductCard(props:{
    product: TProductWithAll
}){
    const { product } = props; 
    const imageUrl = product?.productsToColors?.find(colorRelation => (
        colorRelation.isMain
    ))?.images.find(image => (
        image.isMain
    ))?.url ?? ''
    
    return(
        <Card className="p-0 overflow-hidden h-full w-full min-h-[620px]">
            <CardContent className="p-0">
                {
                    imageUrl ? (
                        <Image
                            src={imageUrl}
                            width={853}
                            height={1280}
                            alt={`${product?.name ?? ''} product`}
                            className="aspect-3/4 object-cover"
                        />
                    ) : (
                        <div className="aspect-3/4 text-center text-gray-300 flex justify-center items-center">
                            <p>Aucune image est insérée</p>
                        </div>
                    )
                }
                <div className="flex flex-col gap-2 p-2 items-center">
                    <h3 className="text-center text-lg font-semibold">{product?.name ?? ''}</h3>
                    <p className="text-center text-sm text-gray-700">{product?.brand?.name ?? ''}</p>
                    {
                        (product?.description?.length ?? 0) > 100 ? (
                            <p className="text-center text-sm text-gray-700">
                                {(product?.description ?? "").slice(0, 100)}...{" "}
                                <a 
                                    href={`products/${product?.id}/edit`} 
                                    className="text-[var(--blue)] underline"
                                >
                                    Voir plus
                                </a>
                            </p>
                        ) : (
                            <p className="text-center text-sm text-gray-700">{product?.description}</p>
                        )
                    }
                    <div className="flex justify-around items-center w-full py-3">
                        <div>
                            {product && (
                                <form action={async () => {
                                    'use server'
                                    await toggleShowOnHome(product.id, !product.showOnHome);
                                }}>
                                    <button
                                        type="submit"
                                        className={`rounded-lg px-4 py-1 font-medium transition-colors duration-150 cursor-pointer ${
                                            product.showOnHome
                                                ? "bg-red-100 text-red-700 border border-red-300 hover:bg-red-200"
                                                : "bg-blue-100 text-blue-700 border border-blue-300 hover:bg-blue-200"
                                        } shadow-sm`}
                                    >
                                        <p className="text-xs">{product.showOnHome ? "Retirer de l'accueil" : "Ajouter à l'accueil"}</p>
                                    </button>
                                </form>
                            )}
                        </div>
                        <div className="flex flex-row gap-1 justify-end items-center">
                            <UpdateButton item='products' id={product?.id ?? ''}/>
                            <DeleteButton deleteFunction={deleteProductWithId} id={product?.id ?? ''}/>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}