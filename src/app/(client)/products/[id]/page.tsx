import { getProductById } from "@/lib/db/products";
import ProductDetailSection from "@/ui/products/detail/product-detail-section";
import ProductSection from "@/ui/products/product-section";
import SuggestionsSection from "@/ui/products/suggestions/suggestions-section";
import { notFound } from "next/navigation";

export default async function page(props: { 
    params: Promise<{ id: string }>
}) {
    const { id } = await props.params;

    const product = await getProductById(id);

    if (!product) {
        notFound();
    }

    return (
        <div className="mt-14 sm:mt-22">
            <ProductDetailSection product={product}/>
            <SuggestionsSection product={product}/>
            <ProductSection/>
        </div>
    );
}
