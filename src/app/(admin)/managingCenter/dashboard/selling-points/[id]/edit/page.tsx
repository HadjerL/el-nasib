import { db } from "@/drizzle/db";
import CreateForm from "@/ui/dashboard/selling-points/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

export default async function page(props: { 
    params: Promise<{ id: string }>
}){
    const params = await props.params;
    const id = params?.id || '';
    const sellingPoint = await db.query.sellingPoints.findFirst({
        where: (sellingPoint, {eq}) => eq(sellingPoint.id, id)
    })
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Point de vente',
                        href: '/managingCenter/dashboard/selling-points'
                    },
                    {
                        label: 'Modifier un point de vente',
                        href: '/managingCenter/dashboard/selling-points/edit',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm sellingPoint={sellingPoint}/>
        </section>
    )
}