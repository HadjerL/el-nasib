import { UpdateButton } from "../common/buttons";
import { TOrder } from "@/drizzle/schema/order/order";
import { Card, CardContent } from "@/components/ui/card";
import OrderStatus from "./status";
import OrderProducts from "./order-products";
import { Suspense } from "react";
import OrderProductsSkeleton from "./order-products-skelton";
import { db } from "@/drizzle/db";
import { wilayaTarif } from "@/drizzle/schema";

export default async function OrderCard(props:{
    order: TOrder
}){
    const { order } = props;
    const dateObj = new Date(order.createdAt);
    const formattedDate = dateObj.toLocaleDateString("en-US"); // Adjust locale if needed
    const formattedTime = dateObj.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false, // Set to true for AM/PM format
    }); 
    const initialSelectedProduct= order?.ordersToProducts.map(orderRelation => {
        const discounts = (orderRelation.product?.productsToDiscounts ?? [])
            .map((discount) => discount.discount)
            .filter((dis) => dis.isActivated);
    
        const totalDiscount = Math.max(...(discounts.map((d) => d.discount) || [0]), 0);
        const thumbnail = orderRelation.product?.productsToColors.find(colorRelation => (
            colorRelation.isMain
        ))?.images.find(image => image.isMain)?.url
        return {
            id: orderRelation.productId,
            name: orderRelation.product?.name || "Unknown Product",
            price: orderRelation.product?.price || 0,
            discountPercentage: totalDiscount,
            brand: orderRelation.product?.brand?.name || "Unknown Brand",
            quantity: orderRelation.quantity,
            size: orderRelation.size,
            color: orderRelation.color,
            thumbnail: thumbnail || "",
        }
    })
    const deliveryFee = await db.query.wilayaTarif.findFirst({
        where: (wilayaTarif, { eq }) => eq(wilayaTarif.wilayaCode, order.wilaya.wilayaCode)
    })

    const tarif = deliveryFee ? deliveryFee.tarif : 0;  

    const totalPrice = initialSelectedProduct.reduce((acc, product) => {
        const discount = product.discountPercentage || 0;
        const discountedPrice = product.price - (product.price * discount) / 100;
        return acc + discountedPrice * product.quantity;
    }, 0) + tarif;


    return(
        <Card className="p-0 overflow-hidden h-full w-full">
            <CardContent className="p-0">
                <div className="flex flex-col gap-4 p-10 items-center">
                    <div className="flex flex-row gap-1 justify-between items-center w-full px-">
                        <p>{formattedDate} - {formattedTime}</p>
                        <OrderStatus status={order.status}/>
                    </div>
                    <div className="w-full">
                        <h3 className="text-lg"><span className="font-semibold">Nom:</span> {order.lastName} {order.firtName}</h3>
                        <div>
                            <p><span className="font-semibold">Numéro de téléphone:</span> {order.phoneNumber}</p>
                            <p><span className="font-semibold">Numéro de téléphone secondaire:</span> {order.secondaryPhoneNumber}</p>
                            <p><span className="font-semibold">Adresse:</span> {order.address} - {order.wilaya.wilayaNameAscii} - {order.city.communeNameAscii}</p>
                        </div>
                    </div>
                    <div className="w-full">
                        <h3 className="mb-6 font-semibold">Produits:</h3>
                        <Suspense fallback={<OrderProductsSkeleton/>}>
                            <OrderProducts cart={initialSelectedProduct} tarif={tarif}/>
                        </Suspense>
                    </div>
                    {
                        order.status === 'EN_ATTENTE' && (
                            <div className="flex flex-row gap-1 justify-end items-end w-full">
                                <UpdateButton item='orders' id={order.id}/>
                            </div>
                        )
                    }
                    <div className="w-full">
                        <p className="text-right">Prix total: <span className="font-semibold text-lg text-[var(--dark-red)]">{totalPrice}DZD</span></p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}