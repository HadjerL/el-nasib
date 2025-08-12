import { TProductSizeGroup } from "@/drizzle/schema/product/product-size-groups";
import SizeCard from "@/ui/dashboard/sizes/size-card";
import SizeGroupCard from "./size-group-card";

export default function SizeGroupCards({
    sizeGroups,
} : {
    sizeGroups: TProductSizeGroup[];
}) {
    return (
        <div className="grid w-full grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4">
            {
                sizeGroups.map(sizeGroup => (
                    <SizeGroupCard key={sizeGroup.id} sizeGroup={sizeGroup}/>
                ))
            }
        </div>
    )
}