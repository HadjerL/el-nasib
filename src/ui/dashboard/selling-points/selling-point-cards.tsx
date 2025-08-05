import { TSellingPoint } from "@/drizzle/schema/store/selling-points"
import SellingPointsCard from "./selling-point-card";

export default function SellingPointCards({
    sellingPoints,
} : {
    sellingPoints : TSellingPoint[];
}) {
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