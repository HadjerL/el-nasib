import { getProductPages } from "@/lib/db/products";
import Pagination from "@/ui/search/pagination";
import { Suspense } from "react";
import ProductCards from "@/ui/dashboard/products/products-cards";
import ProductCardsSkeleton from "@/ui/dashboard/products/product-skelton";
import PaginationSkeleton from "@/ui/search/pagination-skeleton";

export default async function ProductGrid(props: {
    query: string;
    currentPage: number;
}) {
    const { query, currentPage } = props;
    const productPages = await getProductPages(
        query,
        currentPage,
        '',
        '',
        '',
        ''
    );

    const { searchedProducts, totalPages } = productPages;

    return (
        <div className="flex flex-col items-center gap-4">
            {searchedProducts && searchedProducts.length > 0 ? (
                <>
                    <Suspense fallback={<ProductCardsSkeleton />}>
                        <ProductCards searchedProducts={searchedProducts} />
                    </Suspense>
                    <Suspense fallback={<PaginationSkeleton />}>
                        <Pagination totalPages={totalPages} dir="ltr" />
                    </Suspense>
                </>
            ) : (
                <div className="text-center text-gray-500">
                    Aucun produit trouvé pour votre recherche.
                </div>
            )}
        </div>
    );
}
