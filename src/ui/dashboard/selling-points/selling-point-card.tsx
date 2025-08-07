import { DeleteButton, UpdateButton } from "../common/buttons";
import { Card, CardContent } from "@/components/ui/card";
import { revalidatePath } from "next/cache";
import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";
import { sellingPoints, TSellingPoint } from "@/drizzle/schema/store/selling-points";

export async function deleteSellingPointWithId(id: string) {
    'use server';
    try {
        await db.delete(sellingPoints)
            .where(eq(sellingPoints.id, id))
            .returning();
        
        revalidatePath('/managingCenter/dashboard/selling-points');
        return { success: true };
    } catch (error) {
        console.error("Error deleting selling point:", error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

export default function SellingPointsCard(props:{
    sellingPoint: TSellingPoint
}){
    const { sellingPoint } = props; 
    return(
        <Card className="p-0.5 w-full h-full min-h-[340px] overflow-hidden">
            <CardContent className="p-0">
                <iframe
                    src={sellingPoint.gmUrl}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="border-0 aspect-video w-full scale-105"
                />
                <div className="flex flex-col gap-2 p-2 items-center">
                    <h3 className="text-center text-lg font-semibold">{sellingPoint.name}</h3>
                    <p className="text-center text-sm text-gray-700">{sellingPoint.phoneNumber}</p>
                    <p className="text-center text-sm text-gray-700">{sellingPoint.email}</p>
                    <p className="text-center text-sm text-gray-700">{sellingPoint.location}</p>
                    <div className="flex flex-row gap-1 justify-end items-end w-full">
                        <UpdateButton item='selling-points' id={sellingPoint.id}/>
                        <DeleteButton deleteFunction={deleteSellingPointWithId} id={sellingPoint.id}/>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}