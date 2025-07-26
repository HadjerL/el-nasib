import { TProductDiscount } from "@/drizzle/schema/product/product-discounts";
import DiscountCard from "./discount-card";
import { db } from "@/drizzle/db"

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
            <div className="grid w-full grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4">
                {
                    discounts.map(discount => (
                        <DiscountCard key={discount.id} discount={discount}/>
                    ))
                }
            </div>
        </div>
    )
}