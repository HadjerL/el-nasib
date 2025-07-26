import { TProductWithAll } from "@/lib/db/products";
import SameBrand from "./same-brand";
import SameCategories from "./same-categories";

export default function SuggestionsSection(props: { product: TProductWithAll }){
    const { product } = props;
    return(
        <section>
            <SameBrand brandId={product?.brandId} id={product?.id}/>
            <SameCategories product={product}/>
        </section>
    )
}