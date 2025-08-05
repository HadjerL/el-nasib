import { DeleteButton, UpdateButton } from "../common/buttons";
import { Card, CardContent } from "@/components/ui/card";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";
import { productDiscounts, TProductDiscount } from "@/drizzle/schema/product/product-discounts";

export async function deleteDiscountWithId(id: string) {
    'use server';
    try {
        await db.delete(productDiscounts)
            .where(eq(productDiscounts.id, id))
            .returning();
        
        revalidatePath('/managingCenter/dashboard/discounts');
        return { success: true };
    } catch (error) {
        console.error("Error deleting discount:", error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

export default function DiscountCard(props:{
    discount: TProductDiscount
}){
    const { discount } = props; 
    return(
        <Card className="p-2 w-full h-full min-h-[150px]">
            <CardContent className="p-0">
                <div className="flex flex-col gap-4 p-2 items-center">
                    <h3 className="text-center text-lg font-semibold">{discount.discount}</h3>
                    <p>{discount.isActivated ? (<span className="text-green-700">Active</span>) : <span className="text-red-700">Non-Active</span>}</p>
                    <div className="flex flex-row gap-1 justify-end items-end w-full">
                        <UpdateButton item='discounts' id={discount.id}/>
                        <DeleteButton deleteFunction={deleteDiscountWithId} id={discount.id}/>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}