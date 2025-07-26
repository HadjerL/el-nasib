import { DeleteButton, UpdateButton } from "../common/buttons";
import { Card, CardContent } from "@/components/ui/card";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";
import { productColors, TProductColor } from "@/drizzle/schema/product/product-colors";

export async function deleteColorWithId(id: string) {
    'use server';
    try {
        await db.delete(productColors)
            .where(eq(productColors.id, id))
            .returning();
        
        revalidatePath('/managingCenter/dashboard/colors');
        return { success: true };
    } catch (error) {
        console.error("Error deleting color:", error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

export default function ColorCard(props:{
    color: TProductColor
}){
    const { color } = props; 
    return(
        <Card className="p-2 w-full min-h-[100px]">
            <CardContent className="p-0">
                <div className="flex flex-col gap-4 p-2 items-center">
                    <h3 className="text-center text-lg font-semibold">{color.name}</h3>
                    <div className="flex flex-row gap-1 justify-end items-end w-full">
                        <UpdateButton item='colors' id={color.id}/>
                        <DeleteButton deleteFunction={deleteColorWithId} id={color.id}/>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}