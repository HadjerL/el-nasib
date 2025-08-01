import CreateForm from "@/ui/dashboard/categories/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Créer une catégorie',
    description: 'Créez une nouvelle catégorie pour les produits disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Créer une catégorie | Tableau de bord',
        description: 'Créez une nouvelle catégorie pour les produits disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/categories/create',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
}

export default function page(){
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Catégories',
                        href: '/managingCenter/dashboard/categories'
                    },
                    {
                        label: 'Créer une catégorie',
                        href: '/managingCenter/dashboard/categories/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}