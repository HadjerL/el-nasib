import { Suspense } from "react";
import { TProductColor } from "@/drizzle/schema/product/product-colors";
import ColorSkeleton from "@/ui/dashboard/colors/color-skeleton";
import ColorCards from "@/ui/dashboard/colors/color-cards";
import { db } from "@/drizzle/db"

export default async function ColorGrid(props:{
    query: string,
}){
    const { query } = props;
    let colors: TProductColor[] | [] =[];
    if (query){
        colors = await db.query.productColors.findMany({
            where: (color, {like})=>(like(color.name, `%${query}%`))
        })
    } else {
        colors = await db.query.productColors.findMany({
        });
    }
    return(
        <div className="flex flex-col items-center gap-4">
            <Suspense fallback={<ColorSkeleton/>}>
                <ColorCards colors={colors}/>
            </Suspense>
        </div>
    )
}