import CreateForm from "@/ui/dashboard/colors/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

export default function page(){
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Coleur',
                        href: '/managingCenter/dashboard/colors'
                    },
                    {
                        label: 'Créer une couleur',
                        href: '/managingCenter/dashboard/colors/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}