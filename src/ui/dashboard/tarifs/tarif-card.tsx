import { 
    TWilayaTarif, 
    // wilayaTarif 
} from "@/drizzle/schema/order/tarifs";
import { 
    // DeleteButton, 
    UpdateButton 
} from "../common/buttons";
import { Card, CardContent } from "@/components/ui/card";
// import { revalidatePath } from "next/cache";
// import { db } from "@/drizzle/db";
// import { eq } from "drizzle-orm";

// export async function deleteTarifWithId(id: string) {
//     'use server';
//     try {
//         await db.delete(wilayaTarif)
//             .where(eq(wilayaTarif.id, id))
//             .returning();
        
//         revalidatePath('/managingCenter/dashboard/tarifs');
//         return { success: true };
//     } catch (error) {
//         console.error("Error deleting tarifs:", error);
//         return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
//     }
// }

export default function TarifCard(props:{
    tarif: TWilayaTarif
}){
    const { tarif } = props; 
    return(
        <Card className="p-2 w-full min-h-[160px]">
            <CardContent className="p-0">
                <div className="flex flex-col gap-4 p-2 items-center">
                    <h3 className="text-center text-lg font-semibold">{tarif.tarif}</h3>
                    <p className="text-center text-sm">{tarif.wilaya.wilayaCode}: {tarif.wilaya.wilayaNameAscii}/{tarif.wilaya.wilayaName}</p>
                    <div className="flex flex-row gap-1 justify-end items-end w-full">
                        <UpdateButton item='tarifs' id={tarif.id}/>
                        {/* <DeleteButton deleteFunction={deleteTarifWithId} id={tarif.id}/> */}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}