import { db } from "@/drizzle/db"
import { productCategories } from "@/drizzle/schema"
import { TProductCategory } from "@/drizzle/schema/product/product-categories";
import Pagination from "@/ui/search/pagination";
import PaginationSkeleton from "@/ui/search/pagination-skeleton";
import { count, desc, like, or } from "drizzle-orm";
import { Suspense } from "react";
import CategoryCards from "./category-cards";
import CategorySkeleton from "./category-skeleton";

export default async function CategoryGrid(props:{
    query: string,
    currentPage: number,
}){
    const { query, currentPage } = props;
    let categories: TProductCategory[] | [] =[];
    let categoriesCount: number = 1;
    if (query){
        categories = await db.query.productCategories.findMany({
            where: (category, {like})=>(
                or(
                    like(category.name, `%${query}%`),
                    like(category.description, `%${query}%`),
                )
            ),
            limit:10,
            offset: (currentPage - 1) * 10,
            orderBy: desc(productCategories.createdAt),
        })
        categoriesCount = (await db.select({ count: count() }).from(productCategories).where(like(productCategories.name, `${query}`)))[0].count
    } else {
        categories = await db.query.productCategories.findMany({
            limit:10,
            offset: (currentPage - 1) * 10,
            orderBy: desc(productCategories.createdAt),
        });
        categoriesCount = await db.$count(productCategories)
    }
    const totalPages =  Math.ceil(categoriesCount/10);
    return(
        <div className="flex flex-col items-center gap-4">
            <Suspense fallback={<CategorySkeleton/>}>
                <CategoryCards categories={categories}/>
            </Suspense>
            <Suspense fallback={<PaginationSkeleton/>}>
                <Pagination totalPages={totalPages} dir="ltr"/>
            </Suspense>
        </div>
    )
}