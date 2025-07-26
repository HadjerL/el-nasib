import CreateForm from "@/ui/dashboard/brands/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

export default function page(){
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Marque',
                        href: '/managingCenter/dashboard/brands'
                    },
                    {
                        label: 'Créer une marque',
                        href: '/managingCenter/dashboard/brands/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}