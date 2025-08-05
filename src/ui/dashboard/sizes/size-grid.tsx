import { TProductSize } from "@/drizzle/schema/product/product-sizes";
import SizeCard from "./size-card";
import { db } from "@/drizzle/db"
import SizeCards from "./size-cards";
import { Suspense } from "react";
import ColorSkeleton from "../colors/color-skeleton";


export default async function SizeGrid(props:{
    query: string,
}){
    const { query } = props;
    let sizes: TProductSize[] | [] =[];
    if (query){
        sizes = await db.query.productSizes.findMany({
            where: (size, {like})=>(like(size.name, `%${query}%`))
        })
    } else {
        sizes = await db.query.productSizes.findMany();
    }
    return(
        <div className="flex flex-col items-center gap-4">
            <Suspense fallback={<ColorSkeleton />}>
                <SizeCards sizes={sizes}/>
            </Suspense>
        </div>
    )
}