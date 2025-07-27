import CreateForm from "@/ui/dashboard/sizes/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Créer une taille',
    description: 'Créez une nouvelle taille pour les vêtements disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Créer une taille | Tableau de bord',
        description: 'Créez une nouvelle taille pour les vêtements disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/sizes/create',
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
                        label: 'Taille',
                        href: '/managingCenter/dashboard/sizes'
                    },
                    {
                        label: 'Créer une taille',
                        href: '/managingCenter/dashboard/sizes/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}