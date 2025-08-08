export const dynamic = 'force-dynamic';

import CreateForm from "@/ui/dashboard/admins/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Créer un modérateur',
    description: 'Créez un nouveau modérateur pour gérer les activités sur le site En Nasib.',
    openGraph: {
        title: 'Créer un modérateur | Tableau de bord',
        description: 'Créez un nouveau modérateur pour gérer les activités sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/admins/create',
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
                        label: 'Moderateur',
                        href: '/managingCenter/dashboard/admins'
                    },
                    {
                        label: 'Créer un moderateur',
                        href: '/managingCenter/dashboard/admins/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}