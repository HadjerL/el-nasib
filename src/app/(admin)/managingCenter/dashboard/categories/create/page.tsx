import CreateForm from "@/ui/dashboard/categories/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

export default function page(){
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Catégories',
                        href: '/managingCenter/dashboard/categories'
                    },
                    {
                        label: 'Créer une catégorie',
                        href: '/managingCenter/dashboard/categories/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}