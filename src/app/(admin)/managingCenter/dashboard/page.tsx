export const dynamic = 'force-dynamic';

import StatCardsGrid from "@/ui/dashboard/stats/general-stats";
import ChartSkeleton from "@/ui/dashboard/stats/stats-skelton";
import { Suspense } from "react";

export default function page(){
    return(
        <div>
            <Suspense fallback={<ChartSkeleton/>}>
                <StatCardsGrid/>
            </Suspense>
        </div>
    )
}