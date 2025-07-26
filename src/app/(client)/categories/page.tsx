export const revalidate = 60;

import { db } from "@/drizzle/db"
import CategoriesGrid from "@/ui/categories/categories-grid"

export default async function page(){
    const categories = await db.query.productCategories.findMany()
    return(
        <div className="mt-14 sm:mt-22">
            <h2 className="text-xl sm:text-2xl p-4 sm:p-8">تصفح الفئات المتنوعة</h2>
            <CategoriesGrid  categories={categories}/>
        </div>
    )
}