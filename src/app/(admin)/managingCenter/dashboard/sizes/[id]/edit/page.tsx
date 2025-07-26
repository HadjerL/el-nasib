import { db } from "@/drizzle/db";
import CreateForm from "@/ui/dashboard/sizes/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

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