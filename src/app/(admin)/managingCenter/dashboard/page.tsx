export const dynamic = 'force-dynamic';

import StatCardsGrid from "@/ui/dashboard/stats/general-stats";

export default async function page(){
    await new Promise(resolve=> setTimeout(resolve, 1000))
    return(
        <div>
            <StatCardsGrid/>
        </div>
    )
}