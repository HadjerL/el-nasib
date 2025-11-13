import { Suspense } from "react";
import ColorSkeleton from "@/ui/dashboard/colors/color-skeleton";
import { TWilayaTarif, wilayaTarif } from "@/drizzle/schema/order/tarifs";
import { eq, like, or, sql, asc } from "drizzle-orm";
import { wilayas } from "@/drizzle/schema";
import { db } from "@/drizzle/db"
import TarifCards from "./tarif-cards";

export default async function TarifGrid(props:{
    query: string,
}){
    const { query } = props;
    let tarifs: TWilayaTarif[] | [] =[];
    if (query){
        tarifs = await db.
        select({
            id: wilayaTarif.id,
            tarif: wilayaTarif.tarif,
            wilayaCode: wilayaTarif.wilayaCode,
            tarifStopdesk: wilayaTarif.tarifStopdesk,
            createdAt: wilayaTarif.createdAt,
            updatedAt: wilayaTarif.updatedAt,
            wilaya: wilayas,
        })
        .from(wilayaTarif)
        .innerJoin(wilayas, eq(wilayaTarif.wilayaCode, wilayas.wilayaCode))
        .where(
            or(
                like(wilayaTarif.wilayaCode, `%${query}%`),
                like(wilayas.wilayaName, `%${query}%`),
                like(sql`LOWER(${wilayas.wilayaNameAscii})`, `%${query.toLowerCase()}%`),
            )
        )
        .orderBy(asc(wilayaTarif.wilayaCode));
    } else {
        tarifs = await db.query.wilayaTarif.findMany({
            with: {
                wilaya: true,
            },
            orderBy: (tarif) => asc(tarif.wilayaCode),
        });
    }
    
    return(
        <div className="flex flex-col items-center gap-4">
            <Suspense fallback={<ColorSkeleton/>}>
                <TarifCards tarifs={tarifs}/>
            </Suspense>
        </div>
    )
}