export const dynamic = 'force-dynamic';

import React from "react";
import CreateForm from "@/ui/dashboard/products/create-form";
import Breadcrumb from "@/ui/dashboard/common/bread-curmbs";
import { db } from "@/drizzle/db";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Créer un produit',
    description: 'Créez un nouveau produit pour les vêtements disponibles sur le site En Nasib.',
    openGraph: {
        title: 'Créer un produit | Tableau de bord',
        description: 'Créez un nouveau produit pour les vêtements disponibles sur le site En Nasib.',
        url: 'https://annassib.com/managingCenter/dashboard/products/create',
        siteName: 'النصيب',
        locale: 'fr_FR',
    },
};

export default async function page(){
    const brands = await db.query.productBrands.findMany();
    const categories = await db.query.productCategories.findMany();
    const sizes = await db.query.productSizes.findMany();
    const colors = await db.query.productColors.findMany();
    const discounts = await db.query.productDiscounts.findMany({
        where: (discount, {eq}) => eq(discount.isActivated, true)
    })

    return(
        <section>
            <div>
                <Breadcrumb breadcrumbs={[
                    {
                        label: 'Produits',
                        href: '/managingCenter/dashboard/products'
                    },
                    {
                        label: 'Créer un produit',
                        href: '/managingCenter/dashboard/products/create',
                        active: true,
                    }
                ]}/>
            </div>
            <CreateForm 
                brands={brands} 
                categories={categories} 
                colors={colors} 
                sizes={sizes}
                discounts={discounts}
            />
        </section>
    )
}