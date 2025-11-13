import CreateForm from "@/ui/dashboard/tarifs/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Créer une tarif',
    description: 'Créez une nouvelle couleur pour les produits disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Créer une couleur | Tableau de bord',
        description: 'Créez une nouvelle couleur pour les produits disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/colors/create',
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
                        label: 'Tarifs de livraison',
                        href: '/managingCenter/dashboard/tarifs'
                    },
                    {
                        label: 'Créer un tarif',
                        href: '/managingCenter/dashboard/tarifs/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}