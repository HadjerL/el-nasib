import { TProductSize } from "@/drizzle/schema/product/product-sizes";
import { db } from "@/drizzle/db"
import { Suspense } from "react";
import ColorSkeleton from "@/ui/dashboard/colors/color-skeleton";
import { TProductSizeGroup } from "@/drizzle/schema/product/product-size-groups";
import SizeGroupCards from "./size-group-cards";


export default async function SizeGroupGrid(props:{
    query: string,
}){
    const { query } = props;
    let sizeGroups: TProductSizeGroup[] | [] =[];
    if (query){
        sizeGroups = await db.query.productSizeGroups.findMany({
            where: (sizeGroup, {like})=>(like(sizeGroup.name, `%${query}%`)),
            orderBy: (sizeGroup, {desc}) => desc(sizeGroup.createdAt)
        })
    } else {
        sizeGroups = await db.query.productSizeGroups.findMany({
            orderBy: (sizeGroup, {desc})=>desc(sizeGroup.createdAt)
        });
    }
    return(
        <div className="flex flex-col items-center gap-4">
            <Suspense fallback={<ColorSkeleton />}>
                <SizeGroupCards sizeGroups={sizeGroups}/>
            </Suspense>
        </div>
    )
}