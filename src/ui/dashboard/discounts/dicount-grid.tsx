import { TProductDiscount } from "@/drizzle/schema/product/product-discounts";
import { db } from "@/drizzle/db"
import DiscountCards from "@/ui/dashboard/discounts/discount-cards";
import { Suspense } from "react";
import DiscountSkeleton from "./discount-skeleton";

export default async function DiscountGrid(props:{
    query: string,
}){
    const { query } = props;
    let discounts: TProductDiscount[] | [] =[];
    if (query){
        discounts = await db.query.productDiscounts.findMany({
            where: (discount, {like})=>(like(discount.discount, `%${query}%`))
        })
    } else {
        discounts = await db.query.productDiscounts.findMany();
    }
    return(
        <div className="flex flex-col items-center gap-4">
            <Suspense fallback={<DiscountSkeleton />}>
                <DiscountCards discounts={discounts}/>
            </Suspense>
        </div>
    )
}