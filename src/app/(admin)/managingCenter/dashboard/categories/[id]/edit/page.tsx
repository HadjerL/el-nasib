import { db } from "@/drizzle/db";
import CreateForm from "@/ui/dashboard/categories/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

export default async function page(props: { 
    params: Promise<{ id: string }>
}){
    const params = await props.params;
    const id = params?.id || '';
    const category = await db.query.productCategories.findFirst({
        where: (category, {eq}) => eq(category.id, id)
    })
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Catégories',
                        href: '/managingCenter/dashboard/categories'
                    },
                    {
                        label: 'Modifier une catégories',
                        href: `/managingCenter/dashboard/categories/${id}/edit`,
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm category={category}/>
        </section>
    )
}