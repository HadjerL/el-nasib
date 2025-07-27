import { db } from "@/drizzle/db";
import { UpdateForm } from "@/ui/dashboard/admins/update-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Modifier un modérateur',
    description: 'Modifiez les informations d\'un modérateur existant pour gérer les activités sur le site En Nasib.',
    openGraph: {
        title: 'Modifier un modérateur | Tableau de bord',
        description: 'Modifiez les informations d\'un modérateur existant pour gérer les activités sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/admins/edit',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
}

export default async function page(props: { 
    params: Promise<{ id: string }>
}){
    const params = await props.params;
    const id = params?.id || '';
    const admin = await db.query.users.findFirst({
        where: (user, {eq}) => eq(user.id, id)
    })
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Moderateur',
                        href: '/managingCenter/dashboard/admins'
                    },
                    {
                        label: 'Modifier un moderateur',
                        href: '/managingCenter/dashboard/admins/edit',
                        active: true,
                    }
                ]}/>
            </div>
            {admin && <UpdateForm user={admin}/>}
        </section>
    )
}