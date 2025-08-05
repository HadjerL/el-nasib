import { productCategories, TProductCategory } from "@/drizzle/schema/product/product-categories";
import { DeleteButton, deleteUploadedFile, UpdateButton } from "../common/buttons";
import { Card, CardContent } from "@/components/ui/card";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";
import Image from "next/image";

export async function deleteCategoryWithId(id: string) {
    'use server';
    try {
        const [deleted] = await db.delete(productCategories)
            .where(eq(productCategories.id, id))
            .returning();
        
        if (deleted?.imageUrl) {
            await deleteUploadedFile(deleted.imageUrl);
        }
        
        revalidatePath('/managingCenter/dashboard/categories');
        return { success: true };
    } catch (error) {
        console.error("Error deleting category:", error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

export default function CategoryCard(props:{
    category: TProductCategory
}){
    const { category } = props; 
    return(
        <Card className="p-0.5 overflow-hidden h-full w-full min-h-[330px]">
            <CardContent className="p-0">
                {
                    category.imageUrl? (
                        <Image
                            src={category.imageUrl}
                            width={1280}
                            height={853}
                            alt={`${category.name} category`}
                            className="aspect-4/3 object-cover w-full scale-105"
                        />
                    ): (
                        <div className="aspect-4/3 bg-gray-200 flex items-center justify-center">
                            <span className="text-gray-500 text-center">Aucune image disponible</span>
                        </div>
                    )
                }
                <div className="flex flex-col gap-2 p-2 items-center">
                    <h3 className="text-center text-lg font-semibold">{category.name}</h3>
                    {
                        (category.description?.length ?? 0) > 100 ? (
                            <p className="text-center text-sm text-gray-700">
                                {(category.description ?? "").slice(0, 100)}...{" "}
                                <a 
                                    href={`categories/${category.id}/edit`} 
                                    className="text-[var(--blue)] underline"
                                >
                                    Voir plus
                                </a>
                            </p>
                        ) : (
                            <p className="text-center text-sm text-gray-700">{category.description}</p>
                        )
                    }
                    <div className="flex flex-row gap-1 justify-end items-end w-full">
                        <UpdateButton item='categories' id={category.id}/>
                        <DeleteButton deleteFunction={deleteCategoryWithId} id={category.id}/>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}