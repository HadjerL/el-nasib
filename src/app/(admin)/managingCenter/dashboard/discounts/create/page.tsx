import CreateForm from "@/ui/dashboard/discounts/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Créer une promotion',
    description: 'Créez une nouvelle promotion pour les produits disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Créer une promotion | Tableau de bord',
        description: 'Créez une nouvelle promotion pour les produits disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/discounts/create',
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
                        label: 'Promotion',
                        href: '/managingCenter/dashboard/discounts'
                    },
                    {
                        label: 'Créer une promotion',
                        href: '/managingCenter/dashboard/discounts/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}