import { db } from "@/drizzle/db";
import SellingPointCard from "@/ui/sellingPoints/selling-point-card";


export default async function SellingPointsGrid(){
    const sellingPoints = await db.query.sellingPoints.findMany();
    return(
        <div 
            className="
            grid grid-cols-1 sm:grid-cols-2 sm:p-8
            gap-4 p-4
        "
        >
            {
                sellingPoints.map((sellingPoint) =>(
                    <SellingPointCard
                        key={sellingPoint.id}
                        sellingPoint={sellingPoint}
                    />
                ))
            }
        </div>
    )
}