import CreateForm from "@/ui/dashboard/brands/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Créer une marque',
    description: 'Créez une nouvelle marque pour les produits disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Créer une marque | Tableau de bord',
        description: 'Créez une nouvelle marque pour les produits disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/brands/create',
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
                        label: 'Marque',
                        href: '/managingCenter/dashboard/brands'
                    },
                    {
                        label: 'Créer une marque',
                        href: '/managingCenter/dashboard/brands/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}