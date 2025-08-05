import { TSellingPoint } from "@/drizzle/schema/store/selling-points"
import SellingPointsCard from "./selling-point-card";

export default async function SellingPointCards({
    sellingPoints,
} : {
    sellingPoints : TSellingPoint[];
}) {
    await new Promise(resolve => setTimeout(resolve, 6000))
    return (
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 place-items-center gap-4">
            {
                sellingPoints.map(sellingPoint => (
                    <SellingPointsCard key={sellingPoint.id} sellingPoint={sellingPoint}/>
                ))
            }
        </div>
    )
}