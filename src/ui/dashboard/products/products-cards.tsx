import { TProductWithAll, TRecentProducts } from "@/lib/db/products";
import ProductCard from "@/ui/dashboard/products/product-card";

export default function ProductCards({
    searchedProducts = [],
} :{
    searchedProducts: TProductWithAll[]
}) {
    return (
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 place-items-center gap-4">
            {searchedProducts.map((product) =>
                product ? <ProductCard key={product.id} product={product} /> : null
            )}
        </div>
    )
}