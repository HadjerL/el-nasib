import CreateForm from "@/ui/dashboard/selling-points/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

export default function page(){
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Points de vente',
                        href: '/managingCenter/dashboard/selling-points'
                    },
                    {
                        label: 'Créer un point de vente',
                        href: '/managingCenter/dashboard/selling-points/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}