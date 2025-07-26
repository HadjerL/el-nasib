import { productBrands, TProductBrand } from "@/drizzle/schema/product/product-brand";
import BrandCard from "@/ui/dashboard/brands/brand-card"
import Pagination from "@/ui/search/pagination";
import { count, like } from "drizzle-orm";
import { db } from "@/drizzle/db"
import { Suspense } from "react";

export default async function BrandGrid(props:{
    query: string,
    currentPage: number,
}){
    const { query, currentPage } = props;
    let brands: TProductBrand[] | [] =[];
    let brandsCount: number = 1;
    if (query){
        brands = await db.query.productBrands.findMany({
            where: (brand, {like})=>(like(brand.name, `%${query}%`)),
            limit:10,
            offset: (currentPage - 1) * 10
        })
        brandsCount = (await db.select({ count: count() }).from(productBrands).where(like(productBrands.name, `${query}`)))[0].count
    } else {
        brands = await db.query.productBrands.findMany({
            limit:10,
            offset: (currentPage - 1) * 10
        });
        brandsCount = await db.$count(productBrands)
    }
    const totalPages =  Math.ceil(brandsCount/10);
    return(
        <div className="flex flex-col items-center gap-4">
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4">
                {
                    brands.map(brand => (
                        <BrandCard key={brand.id} brand={brand}/>
                    ))
                }
            </div>
            <Suspense>
                <Pagination totalPages={totalPages} dir="ltr"/>
            </Suspense>
        </div>
    )
}