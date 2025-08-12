import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import CreateForm from "@/ui/dashboard/size-groups/create-form";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Créer un groupe de taille',
    description: 'Créez un nouveau groupe de taille pour les vêtements disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Créer un groupe de taille | Tableau de bord',
        description: 'Créez un nouveau groupe de taille pour les vêtements disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/size-groups/create',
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
                        label: 'Groupe de Taille',
                        href: '/managingCenter/dashboard/size-groups'
                    },
                    {
                        label: 'Créer un groupe de taille',
                        href: '/managingCenter/dashboard/size-groups/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}