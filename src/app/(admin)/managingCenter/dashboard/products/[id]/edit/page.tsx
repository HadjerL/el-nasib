import { db } from "@/drizzle/db";
import { getProductById } from "@/lib/db/products";
import CreateForm from "@/ui/dashboard/products/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Modifier un produit',
    description: 'Modifiez les détails d\'un produit existant pour les vêtements disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Modifier un produit | Tableau de bord',
        description: 'Modifiez les détails d\'un produit existant pour les vêtements disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/products/edit',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
}

export default async function page(props: { 
    params: Promise<{ id: string }>
}){
    const params = await props.params;
    const id = params?.id || '';
    const brands = await db.query.productBrands.findMany({
        orderBy: (brand, { asc }) => asc(brand.name)
    });
    const categories = await db.query.productCategories.findMany({
        orderBy: (category, { asc }) => asc(category.name)
    });
    const sizes = await db.query.productSizes.findMany({
        orderBy: (size, { asc }) => [asc(size.sizeGroupId), asc(size.name)]
    });
    const colors = await db.query.productColors.findMany({
        orderBy: (color, { asc }) => asc(color.name)
    });
    const discounts = await db.query.productDiscounts.findMany({
        where: (discount, {eq}) => eq(discount.isActivated, true)
    });
    const sizeGroups = await db.query.productSizeGroups.findMany({
        orderBy: (sizeGroup, { asc }) => asc(sizeGroup.name)
    });
    const product = await getProductById(id);

    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Produits',
                        href: '/managingCenter/dashboard/products'
                    },
                    {
                        label: 'Modifier un produit',
                        href: `/managingCenter/dashboard/products/${id}/edit`,
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm 
                product={product} 
                brands={brands}
                categories={categories}
                colors={colors}
                sizes={sizes}
                discounts={discounts}
                sizeGroups={sizeGroups}
            />
        </section>
    )
}