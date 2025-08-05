import { productBrands, TProductBrand } from "@/drizzle/schema/product/product-brand";
import Pagination from "@/ui/search/pagination";
import { count, desc, like, or } from "drizzle-orm";
import { db } from "@/drizzle/db"
import { Suspense } from "react";
import BrandCards from "@/ui/dashboard/brands/brand-cards";
import BrandSkeleton from "@/ui/dashboard/brands/brand-skeleton";

export default async function BrandGrid(props:{
    query: string,
    currentPage: number,
}){
    const { query, currentPage } = props;
    let brands: TProductBrand[] | [] =[];
    let brandsCount: number = 1;
    if (query){
        brands = await db.query.productBrands.findMany({
            where: (brand, {like})=>(
                or(
                    like(brand.name, `%${query}%`),
                    like(brand.description, `%${query}%`)
                )
            ),
            limit:10,
            offset: (currentPage - 1) * 10,
            orderBy: desc(productBrands.createdAt),
        })
        brandsCount = (await db.select({ count: count() }).from(productBrands).where(like(productBrands.name, `${query}`)))[0].count
    } else {
        brands = await db.query.productBrands.findMany({
            limit:10,
            offset: (currentPage - 1) * 10,
            orderBy: desc(productBrands.createdAt),
        });
        brandsCount = await db.$count(productBrands)
    }
    const totalPages =  Math.ceil(brandsCount/10);
    return(
        <div className="flex flex-col items-center gap-4">
            <Suspense fallback={<BrandSkeleton />}>
                <BrandCards  brands={brands}/>
            </Suspense>
            <Suspense>
                <Pagination totalPages={totalPages} dir="ltr"/>
            </Suspense>
        </div>
    )
}