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
    params: Promise<{ id: string }>
}){
    const params = await props.params;
    const id = params?.id || '';
    const size = await db.query.productSizes.findFirst({
        where: (size, {eq}) => eq(size.id, id)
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
            <CreateForm size={size}/>
        </section>
    )
}