import { db } from "@/drizzle/db";
import CreateForm from "@/ui/dashboard/colors/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";



export default async function page(props: { 
    params: Promise<{ id: string }> 
}){
    const params = await props.params;
    const id = params?.id || '';
    const color = await db.query.productColors.findFirst({
        where: (color, {eq}) => eq(color.id, id)
    })
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Couleur',
                        href: '/managingCenter/dashboard/colors'
                    },
                    {
                        label: 'Modifier une couleur',
                        href: `/managingCenter/dashboard/colors/${id}/edit`,
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm color={color}/>
        </section>
    )
}