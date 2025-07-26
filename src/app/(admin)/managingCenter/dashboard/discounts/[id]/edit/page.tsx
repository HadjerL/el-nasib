import { db } from "@/drizzle/db";
import CreateForm from "@/ui/dashboard/discounts/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

export default async function page(props: { 
    params: Promise<{ id: string }>
}){
    const params = await props.params;
    const id = params?.id || '';
    const discount = await db.query.productDiscounts.findFirst({
        where: (discount, {eq}) => eq(discount.id, id)
    })
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Promotions',
                        href: '/managingCenter/dashboard/discounts'
                    },
                    {
                        label: 'Modifier une promotion',
                        href: '/managingCenter/dashboard/discounts/edit',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm discount={discount}/>
        </section>
    )
}