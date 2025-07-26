export const dynamic = 'force-dynamic';

import OrderBillDetail from "@/ui/order/order-bill-detail";
import OrderForm from "@/ui/order/order-form";

export default function page(){
    return(
        <div className="mt-14 sm:mt-22">
            <section id="check ">
                <OrderBillDetail/>
            </section>
            <section id="form">
                <OrderForm/>
            </section>
        </div>
    )
}