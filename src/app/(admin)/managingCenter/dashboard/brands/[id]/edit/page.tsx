import { db } from "@/drizzle/db";
import CreateForm from "@/ui/dashboard/brands/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

export default async function page(props: { 
    params: Promise<{ id: string }>
}){
    const params = await props.params;
    const id = params?.id || '';
    const brand = await db.query.productBrands.findFirst({
        where: (category, {eq}) => eq(category.id, id)
    })
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Marque',
                        href: '/managingCenter/dashboard/brands'
                    },
                    {
                        label: 'Modifier une marque',
                        href: '/managingCenter/dashboard/brands/edit',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm brand={brand}/>
        </section>
    )
}