import { TProductDiscount } from "@/drizzle/schema/product/product-discounts"
import DiscountCard from "@/ui/dashboard/discounts/discount-card";

export default function DiscountCards({
    discounts,
} : {
    discounts: TProductDiscount[];
}) {
    return (
        <div className="grid w-full grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4">
            {
                discounts.map(discount => (
                    <DiscountCard key={discount.id} discount={discount}/>
                ))
            }
        </div>
    )
}