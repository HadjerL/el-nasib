import CreateForm from "@/ui/dashboard/sizes/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";
import { db } from "@/drizzle/db";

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

export default async function page(props: {
    params: Promise<{ group: string }>,
}){
    const { group } = await props.params;
    const sizeGroup = await db.query.productSizeGroups.findFirst({
        where: (sizeGroups, {eq}) => eq(sizeGroups.id, group),
    })
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Groupe de tailles',
                        href: '/managingCenter/dashboard/size-groups'
                    },
                    {
                        label: `Tailles ${sizeGroup?.name ? sizeGroup.name.trim().charAt(0).toUpperCase() + sizeGroup.name.slice(1) : ''}`,
                        href: `/managingCenter/dashboard/size-groups/${group}/sizes`
                    },
                    {
                        label: 'Créer une taille',
                        href: `/managingCenter/dashboard/size-groups/${group}/sizes/create`,
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm group={group} />
        </section>
    )
}