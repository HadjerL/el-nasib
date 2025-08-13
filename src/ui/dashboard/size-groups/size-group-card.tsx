import { DeleteButton, UpdateButton } from "../common/buttons";
import { Card, CardContent } from "@/components/ui/card";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";
import { productSizeGroups, TProductSizeGroup } from "@/drizzle/schema/product/product-size-groups";

export async function deleteColorWithId(id: string) {
    'use server';
    try {
        await db.delete(productSizeGroups)
            .where(eq(productSizeGroups.id, id))
            .returning();

        revalidatePath('/managingCenter/dashboard/size-groups');
        return { success: true };
    } catch (error) {
        console.error("Error deleting size group:", error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

export default function SizeGroupCard(props:{
    sizeGroup: TProductSizeGroup
}){
    const { sizeGroup } = props; 
    return(
        <Card className="p-2 w-full h-full min-h-[100px]">
            <CardContent className="p-0">
                
                <div className="flex flex-col gap-4 p-2 items-center">
                    <h3 className="text-center text-lg font-semibold">{sizeGroup.name}</h3>
                    <div className="flex flex-row gap-1 justify-end items-end w-full">
                        <UpdateButton item='size-groups' id={sizeGroup.id}/>
                        <DeleteButton deleteFunction={deleteColorWithId} id={sizeGroup.id}/>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}