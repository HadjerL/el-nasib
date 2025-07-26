import OrderGrid from "@/ui/dashboard/orders/order-grid";

export default async function page({
    params
}: {
    params: Promise<{ id: string }>,
}){
    const { id } = await params;
    return(
        <div>
            <OrderGrid id={id}/>
        </div>
    )
}