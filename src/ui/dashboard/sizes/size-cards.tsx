import { TProductSize } from "@/drizzle/schema/product/product-sizes"
import SizeCard from "@/ui/dashboard/sizes/size-card";

export default function SizeCards({
    sizes,
} : {
    sizes: TProductSize[];
}) {
    return (
        <div className="grid w-full grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4">
            {
                sizes.map(size => (
                    <SizeCard key={size.id} size={size}/>
                ))
            }
        </div>
    )
}