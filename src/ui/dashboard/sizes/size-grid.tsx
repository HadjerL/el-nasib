import { TProductSize } from "@/drizzle/schema/product/product-sizes";
import { db } from "@/drizzle/db"
import SizeCards from "@/ui/dashboard/sizes/size-cards";
import { Suspense } from "react";
import ColorSkeleton from "@/ui/dashboard/colors/color-skeleton";
import { sql } from "drizzle-orm";


export default async function SizeGrid(props:{
    query: string,
    group: string,
}){
    const { query,group } = props;
    let sizes: TProductSize[] | [] =[];
    if (query){
        sizes = await db.query.productSizes.findMany({
            where: (size, {like, and, eq})=>(
                and(
                    eq(size.sizeGroupId, group),
                    like(sql`LOWER(${size.name})`, `%${query.toLowerCase()}%`)
                )
            ),
            orderBy: (size, {desc})=>desc(size.createdAt)
        })
    } else {
        sizes = await db.query.productSizes.findMany({
            where: (size, {eq})=>(
                eq(size.sizeGroupId, group)
            ),
            orderBy: (size, {desc}) => desc(size.createdAt)
        });
    }
    return(
        <div className="flex flex-col items-center gap-4">
            <Suspense fallback={<ColorSkeleton />}>
                <SizeCards sizes={sizes}/>
            </Suspense>
        </div>
    )
}