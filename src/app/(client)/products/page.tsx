export const revalidate = 60;

import { getProductPages } from "@/lib/db/products";
import ProductCard from "@/ui/products/product-card";
import ProductGrid from "@/ui/products/product-grid";
import ProductGridSkeleton from "@/ui/products/product-grid-skeleton";
import Filter from "@/ui/search/filter";
import FilterSkeleton from "@/ui/search/filter-skelton";
import Pagination from "@/ui/search/pagination";
import PaginationSkeleton from "@/ui/search/pagination-skeleton";
import type { Metadata } from 'next'
import { Suspense } from "react";

export const metadata: Metadata = {
    title: 'منتجات النصيب',
    description: 'تصفح منتجات الملابس الإسلامية والمحتشمة المتوفرة في موقع النصيب.',
    openGraph: {
        title: 'منتجات النصيب | موقع النصيب',
        description: 'تصفح منتجات الملابس الإسلامية والمحتشمة المتوفرة في موقع النصيب.',
        url: 'https://annassib.com/products',
        siteName: 'النصيب',
        locale: 'ar_DZ',
    },
};

export default async function page(props: { 
    searchParams?: Promise<{
        query?: string,
        page?: string,
        brand?: string,
        category?: string,
        size?: string,
        price?: string,
    }> 
}) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        const searchParams = await props.searchParams;
        const query = searchParams?.query || '';
        const currentPage = Number(searchParams?.page) || 1;
        const brand = searchParams?.brand || '';
        const category = searchParams?.category || '';
        const size = searchParams?.size || '';
        const price = Number(searchParams?.price) || '';

        const productPages = await getProductPages(
            query, 
            currentPage, 
            brand, 
            category, 
            size, 
            price
        );

        const {searchedProducts, totalPages, /*totalProducts*/} = productPages

        if(searchedProducts.length == 0) {
            return <p className="p-14 text-center">عذرًا، لم يتم العثور على أي نتائج تطابق البحث.</p>;
        }
        const categories = Array.from(
            new Set(
                searchedProducts.flatMap((product) =>
                    product.productsToCategories.map((categoryRelation) => categoryRelation.category.name)
            )
        )
    );

    const brands = Array.from(
        new Set(searchedProducts.map((product) => product.brand.name))
    );

    const sizes = Array.from(
        new Set(
            searchedProducts.flatMap((product) => 
                product.productsToSizes.map((sizeRelation) => sizeRelation.size.name)
        )
    )
    )

    // const minPrice =  / 500
    const minPrice = Math.floor(searchedProducts.reduce((a,b) => Math.min(a,b.price), searchedProducts[0]?.price) / 500) * 500
    const maxPrice = Math.ceil(searchedProducts.reduce((a,b) => Math.max(a,b.price), searchedProducts[0]?.price) / 500 ) * 500


    return (
        <div className="mt-14 sm:mt-22 flex flex-col gap-5 sm:gap-12 py-8 items-center">
            <h1 className="text-xl sm:text-3xl text-center">
                {query ? `نتائج البحث عن "${query}"` : 'تصفح منتجاتنا'}
            </h1> 
            <div>
                <Suspense fallback={<FilterSkeleton />}>
                    <Filter 
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        categories={categories}
                        brands={brands}
                        sizes={sizes}
                    />
                </Suspense>
                <Suspense fallback={<ProductGridSkeleton />}>
                    <ProductGrid query={query} searchedProducts={searchedProducts} />
                </Suspense>
            </div>
            <Suspense fallback={<PaginationSkeleton />}>
                <Pagination dir="rtl" totalPages={totalPages}/>
            </Suspense>
        </div>
    );
}
