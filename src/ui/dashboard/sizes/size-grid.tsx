import { TProductSize } from "@/drizzle/schema/product/product-sizes";
import SizeCard from "./size-card";
import { db } from "@/drizzle/db"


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
            <div className="grid w-full grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4">
                {
                    sizes.map(size => (
                        <SizeCard key={size.id} size={size}/>
                    ))
                }
            </div>
        </div>
    )
}