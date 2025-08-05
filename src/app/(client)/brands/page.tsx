export const dynamic = 'force-dynamic';

import { db } from "@/drizzle/db";
import { productBrands } from "@/drizzle/schema";
import BrandGrid from "@/ui/brands/brand-grid";
import BrandSkeleton from "@/ui/brands/brand-skeleton";
import { desc } from "drizzle-orm";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata : Metadata = {
    title: 'العلامات التجارية للنصيب',
    description: 'تصفح العلامات التجارية المتنوعة للملابس الإسلامية والمحتشمة المتوفرة في موقع النصيب.',
    openGraph: {
        title: 'العلامات التجارية للنصيب | موقع النصيب',
        description: 'تصفح العلامات التجارية المتنوعة للملابس الإسلامية والمحتشمة المتوفرة في موقع النصيب.',
        url: 'https://annassib.com/brands',
        siteName: 'النصيب',
        locale: 'ar_DZ',
    },
}

export default async function page(){
    const brands = await db.query.productBrands.findMany({
        orderBy: desc(productBrands.createdAt)
    })
    return(
        <div className="mt-14 sm:mt-22 pb-8">
            <h2 className="text-xl sm:text-2xl p-4 sm:pb-16 sm:pt-8 sm:px-8">تصفح العلامات التجارية المتنوعة</h2>
            <Suspense fallback={<BrandSkeleton text=""/>}>
                <BrandGrid brands={brands}/>
            </Suspense>
        </div>
    )
}