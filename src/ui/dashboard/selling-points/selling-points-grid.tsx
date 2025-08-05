import { db } from "@/drizzle/db"
import {sellingPoints } from "@/drizzle/schema"
import { TSellingPoint } from "@/drizzle/schema/store/selling-points";
import Pagination from "@/ui/search/pagination";
import { count, like } from "drizzle-orm";
import SellingPointsCard from "@/ui/dashboard/selling-points/selling-point-card";
import { Suspense } from "react";
import PaginationSkeleton from "@/ui/search/pagination-skeleton";
import SellingPointCards from "./selling-point-cards";
import SellingPointSkeleton from "./selling-point-skeleton";

export default async function SellingPointsGrid(props:{
    query: string,
    currentPage: number,
}){
    const { query, currentPage } = props;
    let allSellingPoints: TSellingPoint[] | [] =[];
    let sellingPointsCount: number = 1;
    if (query){
        allSellingPoints = await db.query.sellingPoints.findMany({
            where: (sellingPoint, {like})=>(like(sellingPoint.name, `%${query}%`)),
            limit:8,
            offset: (currentPage - 1) * 10
        })
        sellingPointsCount = (await db.select({ count: count() }).from(sellingPoints).where(like(sellingPoints.name, `${query}`)))[0].count
    } else {
        allSellingPoints = await db.query.sellingPoints.findMany({
            limit:8,
            offset: (currentPage - 1) * 10
        });
        sellingPointsCount = await db.$count(sellingPoints)
    }
    const totalPages =  Math.ceil(sellingPointsCount/10);
    return(
        <div className="flex flex-col items-center gap-4">
            <Suspense fallback={<SellingPointSkeleton />}>
                <SellingPointCards sellingPoints={allSellingPoints}/>
            </Suspense>
            <Suspense fallback={<PaginationSkeleton />}>
                <Pagination totalPages={totalPages} dir="ltr"/>
            </Suspense>
        </div>
    )
}