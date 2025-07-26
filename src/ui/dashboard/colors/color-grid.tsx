import { db } from "@/drizzle/db"
import { TProductColor } from "@/drizzle/schema/product/product-colors";

import ColorCard from "@/ui/dashboard/colors/color-card";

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
            <div className="grid w-full grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4">
                {
                    colors.map(color => (
                        <ColorCard key={color.id} color={color}/>
                    ))
                }
            </div>
        </div>
    )
}