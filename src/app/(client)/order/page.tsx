export const dynamic = 'force-dynamic';

import OrderBillDetail from "@/ui/order/order-bill-detail";
import OrderForm from "@/ui/order/order-form";
import { Metadata } from "next";

export const metadata : Metadata = {
    title: 'تفاصيل الطلب',
    description: 'تصفح تفاصيل الطلب المتاحة في موقع النصيب.',
    openGraph: {
        title: 'تفاصيل الطلب | موقع النصيب',
        description: 'تصفح تفاصيل الطلب المتاحة في موقع النصيب.',
        url: 'https://annassib.com/order',
        siteName: 'النصيب',
        locale: 'ar_DZ',
    },
}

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