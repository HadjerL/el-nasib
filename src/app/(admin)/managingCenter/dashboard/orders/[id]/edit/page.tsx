import { db } from "@/drizzle/db";
import { getProductsWithImages } from "@/lib/db/products";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import CreateForm from "@/ui/dashboard/orders/create-form";

export default async function page(props: { 
    params: Promise<{ id: string }>
}){
    const params = await props.params;
    const id = params?.id || '';
    const order = await db.query.orders.findFirst({
        where: (order, {eq}) => eq(order.id, id),
        with :{
            wilaya: true,
            city: true,
            ordersToProducts: { 
                with : { 
                    product: {
                        with: {
                            productsToCategories: { with: { category: true }},
                            productsToDiscounts: { with: {discount: true }},
                            productsToSizes: { with: { size: true }},
                            productsToColors: {
                                with: {
                                    images: true,
                                    color: true
                                }
                            },
                            brand: true,
                        }
                    }
                } 
            }
        }
    })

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
                        label: 'Modifier un commande',
                        href: '/managingCenter/dashboard/orders/edit',
                        active: true,
                    }
                ]}/>
            </div>
            {order && <CreateForm products={products} colors={colors} sizes={sizes} wilayas={wilayas} order={order}/>}
        </section>
    )
}