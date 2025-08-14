import { db } from "@/drizzle/db";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import CreateForm from "@/ui/dashboard/size-groups/create-form";

export const metadata = {
    title: 'Modifier un groupe de taille',
    description: 'Modifiez les détails d\'un groupe de taille existant pour les vêtements disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Modifier un groupe de taille | Tableau de bord',
        description: 'Modifiez les détails d\'un groupe de taille existant pour les vêtements disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/size-groups/[id]/edit',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
}

export default async function page(props: { 
    params: Promise<{ group: string }>
}){
    const params = await props.params;
    const group = params?.group || '';
    const sizeGroup = await db.query.productSizeGroups.findFirst({
        where: (sizeGroups, {eq}) => eq(sizeGroups.id, group)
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
                        label: 'Modifier un groupe de tailles',
                        href: `/managingCenter/dashboard/size-groups/${group}/edit`,
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm sizeGroup={sizeGroup}/>
        </section>
    )
}