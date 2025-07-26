import { getProductPages } from "@/lib/db/products";
import Pagination from "@/ui/search/pagination";
import ProductCard from "./product-card";
import { Suspense } from "react";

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
                    <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 place-items-center gap-4">
                        {searchedProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <Suspense>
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
