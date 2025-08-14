import { db } from "@/drizzle/db";
import CreateForm from "@/ui/dashboard/sizes/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

export const metadata = {
    title: 'Modifier une taille',
    description: 'Modifiez les détails d\'une taille existante pour les vêtements disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Modifier une taille | Tableau de bord',
        description: 'Modifiez les détails d\'une taille existante pour les vêtements disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/sizes/[id]/edit',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
}

export default async function page(props: { 
    params: Promise<{ id: string, group: string }>
}){
    const params = await props.params;
    const id = params?.id || '';
    const group = params?.group || '';
    const size = await db.query.productSizes.findFirst({
        where: (size, {eq}) => eq(size.id, id)
    })
    const sizeGroup = await db.query.productSizeGroups.findFirst({
        where: (sizeGroups, {eq}) => eq(sizeGroups.id, group),  
    })

    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Groupe de tailles',
                        href: `/managingCenter/dashboard/size-groups`
                    },
                    {
                        label: `Tailles ${sizeGroup?.name ? sizeGroup.name.trim().charAt(0).toUpperCase() + sizeGroup.name.slice(1) : ''}`,
                        href: `/managingCenter/dashboard/size-groups/${group}/sizes`
                    },
                    {
                        label: 'Modifier une taille',
                        href: `/managingCenter/dashboard/size-groups/${group}/sizes/${id}/edit`,
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm size={size} group={group}/>
        </section>
    )
}