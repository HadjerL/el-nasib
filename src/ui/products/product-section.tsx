import { getRecentProducts } from "@/lib/db/products";
import ProductCarousel from "@/ui/products/product-carousel";
import Link from "next/link";
import { GoArrowLeft } from "react-icons/go";


export default async function ProductSection(){
    const recentProducts = await getRecentProducts(10)
    await new Promise(resolve => setTimeout(resolve, 1000));
    return(
        <section id="products" className="flex flex-col gap-4">
            <div className="flex flex-row justify-between py-4 px-6 sm:px-16">
                <h2 className="text-xl sm:text-2xl">تصفح أحدث منتجاتنا</h2>
                <Link
                    href={'/products'}
                    className="
                    flex flex-row gap-2 sm:gap-3 underline
                    items-center text-[var(--blue)]
                ">
                    <p className="text-sm sm:text-base">عرض الكل</p>
                    <GoArrowLeft className="text-sm sm:text-base"/>
                </Link>
            </div>
            <ProductCarousel products = {recentProducts}/>
        </section>
    )
}