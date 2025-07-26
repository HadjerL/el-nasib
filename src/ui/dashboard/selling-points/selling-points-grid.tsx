import { db } from "@/drizzle/db"
import {sellingPoints } from "@/drizzle/schema"
import { TSellingPoint } from "@/drizzle/schema/store/selling-points";
import Pagination from "@/ui/search/pagination";
import { count, like } from "drizzle-orm";
import SellingPointsCard from "@/ui/dashboard/selling-points/selling-point-card";
import { Suspense } from "react";

export default async function SellingPointsGrid(props:{
    query: string,
    currentPage: number,
}){
    const { query, currentPage } = props;
    let allsellingPoints: TSellingPoint[] | [] =[];
    let sellingPointsCount: number = 1;
    if (query){
        allsellingPoints = await db.query.sellingPoints.findMany({
            where: (sellingPoint, {like})=>(like(sellingPoint.name, `%${query}%`)),
            limit:8,
            offset: (currentPage - 1) * 10
        })
        sellingPointsCount = (await db.select({ count: count() }).from(sellingPoints).where(like(sellingPoints.name, `${query}`)))[0].count
    } else {
        allsellingPoints = await db.query.sellingPoints.findMany({
            limit:8,
            offset: (currentPage - 1) * 10
        });
        sellingPointsCount = await db.$count(sellingPoints)
    }
    const totalPages =  Math.ceil(sellingPointsCount/10);
    return(
        <div className="flex flex-col items-center gap-4">
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 place-items-center gap-4">
                {
                    allsellingPoints.map(sellingPoint => (
                        <SellingPointsCard key={sellingPoint.id} sellingPoint={sellingPoint}/>
                    ))
                }
            </div>
            <Suspense>
                <Pagination totalPages={totalPages} dir="ltr"/>
            </Suspense>
        </div>
    )
}