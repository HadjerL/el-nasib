import CarouselSkeleton from "@/ui/products/products-skeleton";
import { TProductWithAll } from "@/lib/db/products";
import SameCategories from "./same-categories";
import SameBrand from "./same-brand";
import { Suspense } from "react";

export default function SuggestionsSection(props: { product: TProductWithAll }){
    const { product } = props;
    return(
        <section>
            <Suspense fallback={<CarouselSkeleton text="منتجات من نفس العلامة التجارية"/>}>
                <SameBrand brandId={product?.brandId ?? undefined} id={product?.id}/>
            </Suspense>
            <Suspense fallback={<CarouselSkeleton text="منتجات من نفس الفئة"/>}>
                <SameCategories product={product}/>
            </Suspense>
        </section>
    )
}