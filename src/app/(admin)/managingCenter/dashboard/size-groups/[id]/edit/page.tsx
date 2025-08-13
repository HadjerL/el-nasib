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
    params: Promise<{ id: string }>
}){
    const params = await props.params;
    const id = params?.id || '';
    const sizeGroup = await db.query.productSizeGroups.findFirst({
        where: (group, {eq}) => eq(group.id, id)
    })
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Taille',
                        href: '/managingCenter/dashboard/sizes'
                    },
                    {
                        label: 'Modifier une taille',
                        href: '/managingCenter/dashboard/sizes/edit',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm sizeGroup={sizeGroup}/>
        </section>
    )
}