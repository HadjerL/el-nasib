import { db } from "@/drizzle/db";
import CreateForm from "@/ui/dashboard/brands/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Modifier une marque',
    description: 'Modifiez une marque existante pour les produits disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Modifier une marque | Tableau de bord',
        description: 'Modifiez une marque existante pour les produits disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/brands/edit',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
}

export default async function page(props: { 
    params: Promise<{ id: string }>
}){
    const params = await props.params;
    const id = params?.id || '';
    const brand = await db.query.productBrands.findFirst({
        where: (category, {eq}) => eq(category.id, id)
    })
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Marque',
                        href: '/managingCenter/dashboard/brands'
                    },
                    {
                        label: 'Modifier une marque',
                        href: '/managingCenter/dashboard/brands/edit',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm brand={brand}/>
        </section>
    )
}