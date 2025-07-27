import { db } from "@/drizzle/db";
import CreateForm from "@/ui/dashboard/discounts/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Modifier une promotion',
    description: 'Modifiez les détails d\'une promotion existante pour les produits disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Modifier une promotion | Tableau de bord',
        description: 'Modifiez les détails d\'une promotion existante pour les produits disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/discounts/edit',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
}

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