import CreateForm from "@/ui/dashboard/sizes/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

export default function page(){
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Taille',
                        href: '/managingCenter/dashboard/sizes'
                    },
                    {
                        label: 'Créer une taille',
                        href: '/managingCenter/dashboard/sizes/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}