import CreateForm from "@/ui/dashboard/selling-points/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Créer un point de vente',
    description: 'Créez un nouveau point de vente pour les produits disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Créer un point de vente | Tableau de bord',
        description: 'Créez un nouveau point de vente pour les produits disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/selling-points/create',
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
                        label: 'Points de vente',
                        href: '/managingCenter/dashboard/selling-points'
                    },
                    {
                        label: 'Créer un point de vente',
                        href: '/managingCenter/dashboard/selling-points/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}