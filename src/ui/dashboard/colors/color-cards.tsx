import { TProductColor } from "@/drizzle/schema/product/product-colors";
import ColorCard from "@/ui/dashboard/colors/color-card";

export default function ColorCards({
    colors,
} : {
    colors: TProductColor[];
}) {
    return (
        <div className="grid w-full grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4">
            {
                colors.map(color => (
                    <ColorCard key={color.id} color={color}/>
                ))
            }
        </div>
    )
}