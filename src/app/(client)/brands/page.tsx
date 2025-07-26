export const revalidate = 60;

import { db } from "@/drizzle/db";
import BrandGrid from "@/ui/brands/brand-grid";

export default async function page(){
    const brands = await db.query.productBrands.findMany()
    return(
        <div className="mt-14 sm:mt-22 pb-8">
            <h2 className="text-xl sm:text-2xl p-4 sm:pb-16 sm:pt-8 sm:px-8">تصفح العلامات التجارية المتنوعة</h2>
            <BrandGrid brands={brands}/>
        </div>
    )
}