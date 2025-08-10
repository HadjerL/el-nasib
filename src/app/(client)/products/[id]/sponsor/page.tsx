export const revalidate = 60;
import SuggestionsSection from "@/ui/products/suggestions/suggestions-section";
import CarouselSkeleton from "@/ui/products/products-skeleton";
import ProductSection from "@/ui/products/product-section";
import { getProductById } from "@/lib/db/products";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Metadata } from "next";
import ProductDetailSection from "@/ui/products/sponsor/product-detail-section";

export const metadata : Metadata = {
    title: 'تفاصيل المنتج',
    description: 'تصفح تفاصيل المنتج المتاحة في موقع النصيب.',
    openGraph: {
        title: 'تفاصيل المنتج | موقع النصيب',
        description: 'تصفح تفاصيل المنتج المتاحة في موقع النصيب.',
        url: 'https://annassib.com/products/[id]',
        siteName: 'النصيب',
        locale: 'ar_DZ',
    },
}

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
            <Suspense fallback={<CarouselSkeleton/>}>
                <ProductSection/>
            </Suspense>
        </div>
    );
}
