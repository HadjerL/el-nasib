import { db } from "@/drizzle/db";
import CreateForm from "@/ui/dashboard/selling-points/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Modifier un point de vente',
    description: 'Modifiez les détails d\'un point de vente existant pour les produits disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Modifier un point de vente | Tableau de bord',
        description: 'Modifiez les détails d\'un point de vente existant pour les produits disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/selling-points/edit',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
}


export default async function page(props: { 
    params: Promise<{ id: string }>
}){
    const params = await props.params;
    const id = params?.id || '';
    const sellingPoint = await db.query.sellingPoints.findFirst({
        where: (sellingPoint, {eq}) => eq(sellingPoint.id, id)
    })
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Point de vente',
                        href: '/managingCenter/dashboard/selling-points'
                    },
                    {
                        label: 'Modifier un point de vente',
                        href: '/managingCenter/dashboard/selling-points/edit',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm sellingPoint={sellingPoint}/>
        </section>
    )
}