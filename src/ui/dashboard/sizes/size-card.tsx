import { productSizes, TProductSize } from "@/drizzle/schema/product/product-sizes";
import { DeleteButton, UpdateButton } from "../common/buttons";
import { Card, CardContent } from "@/components/ui/card";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { FaPencil } from "react-icons/fa6";

export async function deleteColorWithId(id: string) {
    'use server';
    try {
        await db.delete(productSizes)
            .where(eq(productSizes.id, id))
            .returning();
        
        revalidatePath('/managingCenter/dashboard/sizes');
        return { success: true };
    } catch (error) {
        console.error("Error deleting size:", error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

export default function SizeCard(props:{
    size: TProductSize,
}){
    const { size } = props; 
    return(
        <Card className="p-2 w-full h-full min-h-[100px]">
            <CardContent className="p-0">
                <div className="flex flex-col gap-4 p-2 items-center">
                    <h3 className="text-center text-lg font-semibold">{size.name}</h3>
                    <div className="flex flex-row gap-1 justify-end items-end w-full">
                        <Link
                            href={`/managingCenter/dashboard/size-groups/${size.sizeGroupId}/sizes/${size.id}/edit`}
                            className="rounded-md p-1"
                        >
                            <FaPencil className="w-5" />
                        </Link>
                        <DeleteButton deleteFunction={deleteColorWithId} id={size.id}/>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}