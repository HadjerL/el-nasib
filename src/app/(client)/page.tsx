export const dynamic = 'force-dynamic';

import BrandSection from "@/ui/brands/brand-section";
import CategoriesSection from "@/ui/categories/categories-sections";
import CategoriesSkeleton from "@/ui/categories/categories-skeletion";
import ContactUs from "@/ui/contactus/contact-us-section";
import WelcomeSection from "@/ui/home/welcome-section";
import CarouselSkeleton from "@/ui/products/products-skeleton";
import ProductSection from "@/ui/products/product-section";
import SellingPoints from "@/ui/sellingPoints/selling-points-section";
import { Suspense } from "react";
import BrandSkeleton from "@/ui/brands/brand-skeleton";
import SellingPointSkeleton from "@/ui/sellingPoints/selling-points-skeleton";

export default async function page(){
    return (
        <div className="flex flex-col gap-18">
            <WelcomeSection/>
            <Suspense fallback={<CarouselSkeleton/>}>
                <ProductSection/>
            </Suspense>
            <Suspense fallback={<CategoriesSkeleton/>}>
                <CategoriesSection/>
            </Suspense>
            <Suspense fallback={<BrandSkeleton/>}>
                <BrandSection/>
            </Suspense>
            <Suspense fallback={<SellingPointSkeleton/>}>
                <SellingPoints/>
            </Suspense>
            <ContactUs/>
        </div>
    )
}