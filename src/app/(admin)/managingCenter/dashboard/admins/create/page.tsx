import CreateForm from "@/ui/dashboard/admins/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

export default function page(){
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Moderateur',
                        href: '/managingCenter/dashboard/admins'
                    },
                    {
                        label: 'Créer un moderateur',
                        href: '/managingCenter/dashboard/admins/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}