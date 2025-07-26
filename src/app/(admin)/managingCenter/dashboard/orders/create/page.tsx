import CreateForm from "@/ui/dashboard/orders/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { db } from "@/drizzle/db";
import { getProductsWithImages } from "@/lib/db/products";

export default async function page(){
    const wilayas = await db.query.wilayas.findMany()
    const colors = await db.query.productColors.findMany()
    const sizes = await db.query.productSizes.findMany()
    const products = await getProductsWithImages();

    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Commandes',
                        href: '/managingCenter/dashboard/orders'
                    },
                    {
                        label: 'Créer une commande',
                        href: '/managingCenter/dashboard/orders/create',
                        active: true,
                    }
                ]}/>
            </div>
            <div className="flex flex-col gap-6">
                <CreateForm products={products} colors={colors} sizes={sizes} wilayas={wilayas}/>
            </div>
        </section>
    )
}