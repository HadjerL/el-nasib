import OrderCard from "./order-card";
import { db } from "@/drizzle/db"

export default async function OrderGrid(props:{
    id: string,
}){
    const { id } = props;
    const order = await db.query.orders.findFirst({
        where: (orders, { eq }) => eq(orders.id, id),
        with: {
            wilaya: true,
            city: true,
            ordersToProducts: {
                with: { product: {
                    with: {
                        productsToDiscounts: { with: { discount: true } },
                        brand: true,
                        productsToCategories: { with: { category: true } },
                        productsToColors: { with: { images: true, color: true } },
                        productsToSizes: { with: { size: true } },
                    }
                }},
            },
        },
    });
    return(
        <div className="flex flex-col items-center gap-4">
            <div className="grid w-full grid-cols-1  place-items-center gap-4">
                {
                    order ? (
                        <OrderCard key={order.id} order={order}/>
                    ) : null
                }
            </div>
        </div>
    )
}