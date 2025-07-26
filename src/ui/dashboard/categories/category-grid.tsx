import { db } from "@/drizzle/db"
import { productCategories } from "@/drizzle/schema"
import { TProductCategory } from "@/drizzle/schema/product/product-categories";
import CategoryCard from "@/ui/dashboard/categories/category-card"
import Pagination from "@/ui/search/pagination";
import { count, like } from "drizzle-orm";
import { Suspense } from "react";

export default async function CategoryGrid(props:{
    query: string,
    currentPage: number,
}){
    const { query, currentPage } = props;
    let categories: TProductCategory[] | [] =[];
    let categoriesCount: number = 1;
    if (query){
        categories = await db.query.productCategories.findMany({
            where: (category, {like})=>(like(category.name, `%${query}%`)),
            limit:10,
            offset: (currentPage - 1) * 10
        })
        categoriesCount = (await db.select({ count: count() }).from(productCategories).where(like(productCategories.name, `${query}`)))[0].count
    } else {
        categories = await db.query.productCategories.findMany({
            limit:10,
            offset: (currentPage - 1) * 10
        });
        categoriesCount = await db.$count(productCategories)
    }
    const totalPages =  Math.ceil(categoriesCount/10);
    return(
        <div className="flex flex-col items-center gap-4">
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4">
                {
                    categories.map(category => (
                        <CategoryCard key={category.id} category={category}/>
                    ))
                }
            </div>
            <Suspense>
                <Pagination totalPages={totalPages} dir="ltr"/>
            </Suspense>
        </div>
    )
}