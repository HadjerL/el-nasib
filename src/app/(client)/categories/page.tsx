export const dynamic = 'force-dynamic';

import { db } from "@/drizzle/db"
import { productCategories } from "@/drizzle/schema";
import CategoriesGrid from "@/ui/categories/categories-grid"
import CategoriesSkeleton from "@/ui/categories/categories-skeleton";
import { desc } from "drizzle-orm";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata : Metadata = {
    title: 'فئات النصيب',
    description: 'تصفح الفئات المتنوعة للملابس الإسلامية والمحتشمة المتوفرة في موقع النصيب.',
    openGraph: {
        title: 'فئات النصيب | موقع النصيب',
        description: 'تصفح الفئات المتنوعة للملابس الإسلامية والمحتشمة المتوفرة في موقع النصيب.',
        url: 'https://annassib.com/categories',
        siteName: 'النصيب',
        locale: 'ar_DZ',
    },
}

export default async function page(){
    const categories = await db.query.productCategories.findMany({
        orderBy: desc(productCategories.createdAt)
    })
    return(
        <div className="mt-14 sm:mt-22">
            <h2 className="text-xl sm:text-2xl p-4 sm:p-8">تصفح الفئات المتنوعة</h2>
            <Suspense fallback={<CategoriesSkeleton text=""/>}>
                <CategoriesGrid  categories={categories}/>
            </Suspense>
        </div>
    )
}