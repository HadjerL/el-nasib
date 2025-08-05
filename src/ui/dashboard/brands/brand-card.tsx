import { productBrands, TProductBrand } from "@/drizzle/schema/product/product-brand";
import { DeleteButton, deleteUploadedFile, UpdateButton } from "../common/buttons";
import { Card, CardContent } from "@/components/ui/card";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import Image from "next/image";
import { eq } from "drizzle-orm";


export async function deleteBrandWithId(id: string) {
    'use server';
    try {
        const [deleted] = await db.delete(productBrands)
            .where(eq(productBrands.id, id))
            .returning();
        
        if (deleted?.imageUrl) {
            await deleteUploadedFile(deleted.imageUrl);
        }
        
        revalidatePath('/managingCenter/dashboard/brands');
        return { success: true };
    } catch (error) {
        console.error("Error deleting brand:", error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

export default function BrandCard(props:{
    brand: TProductBrand
}){
    const { brand } = props; 
    return(
        <Card className="p-0.5 overflow-hidden h-full w-full min-h-[380px]">
            <CardContent className="p-0">
                {
                    brand.imageUrl ? (
                        <Image
                            src={brand.imageUrl}
                            width={262}
                            height={262}
                            alt={`${brand.name} brand`}
                            className="aspect-square object-cover w-full scale-105"
                        />
                    ):(
                        <div className="aspect-square bg-gray-200 flex items-center justify-center">
                            <span className="text-gray-500 text-center">Aucune image disponible</span>
                        </div>
                    )
                }
                <div className="flex flex-col gap-2 p-2 items-center">
                    <h3 className="text-center text-lg font-semibold">{brand.name}</h3>
                    {
                        (brand.description?.length ?? 0) > 100 ? (
                            <p className="text-center text-sm text-gray-700">
                                {(brand.description ?? "").slice(0, 100)}...{" "}
                                <a 
                                    href={`brands/${brand.id}/edit`} 
                                    className="text-[var(--blue)] underline"
                                >
                                    Voir plus
                                </a>
                            </p>
                        ) : (
                            <p className="text-center text-sm text-gray-700">
                                {brand.description}
                            </p>
                        )
                    }
                    <div className="flex flex-row gap-1 justify-end items-end w-full">
                        <UpdateButton item='brands' id={brand.id}/>
                        <DeleteButton deleteFunction={deleteBrandWithId} id={brand.id}/>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}