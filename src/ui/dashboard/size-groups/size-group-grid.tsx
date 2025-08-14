import { db } from "@/drizzle/db"
import { Suspense } from "react";
import { TProductSizeGroup } from "@/drizzle/schema/product/product-size-groups";
import SizeGroupCards from "@/ui/dashboard/size-groups/size-group-cards";
import { sql } from "drizzle-orm";
import SizeGroupSkeleton from "@/ui/dashboard/size-groups/size-group-skeleton";


export default async function SizeGroupGrid(props:{
    query: string,
}){
    const { query } = props;
    let sizeGroups: TProductSizeGroup[] | [] =[];
    if (query){
        sizeGroups = await db.query.productSizeGroups.findMany({
            where: (sizeGroup, {like})=>(like(sql`LOWER(${sizeGroup.name})`, `%${query.toLowerCase()}%`)),
            orderBy: (sizeGroup, {desc}) => desc(sizeGroup.createdAt)
        })
    } else {
        sizeGroups = await db.query.productSizeGroups.findMany({
            orderBy: (sizeGroup, {desc})=>desc(sizeGroup.createdAt)
        });
    }
    return(
        <div className="flex flex-col items-center gap-4">
            <Suspense fallback={<SizeGroupSkeleton />}>
                <SizeGroupCards sizeGroups={sizeGroups}/>
            </Suspense>
        </div>
    )
}