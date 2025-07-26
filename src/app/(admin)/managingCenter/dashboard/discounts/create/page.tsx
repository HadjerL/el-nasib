import CreateForm from "@/ui/dashboard/discounts/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";

export default function page(){
    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Promotion',
                        href: '/managingCenter/dashboard/discounts'
                    },
                    {
                        label: 'Créer une promotion',
                        href: '/managingCenter/dashboard/discounts/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm/>
        </section>
    )
}