import { db } from "@/drizzle/db";
import CreateForm from "@/ui/dashboard/tarifs/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";



export default async function page(props: { 
    params: Promise<{ id: string }> 
}){
    const params = await props.params;
    const id = params?.id || '';
    const tarif = await db.query.wilayaTarif.findFirst({
        where: (tarif, {eq}) => eq(tarif.id, id),
        with: {wilaya: true}
    })
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Tarifs de livraison',
                        href: '/managingCenter/dashboard/tarifs'
                    },
                    {
                        label: 'Modifier un tarif',
                        href: `/managingCenter/dashboard/tarifs/${id}/edit`,
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm tarif={tarif}/>
        </section>
    )
}