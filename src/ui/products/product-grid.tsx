import { TRecentProduct } from "@/lib/db/products";
import ProductCard from "./product-card";

export default function ProductGrid({
    searchedProducts,
    query,
}: {
    searchedProducts: TRecentProduct[];
    query?: string;
}){
    
    return (
        <div className="w-screen grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 place-items-center p-6 sm:p-12 gap-5 sm:gap-12 border-t border-b">
            {searchedProducts.length > 0 ? (
                searchedProducts.map((product) => (
                    <div key={product.id} className="w-full flex justify-center min-h-[32rem]">
                        <ProductCard product={product} />
                    </div>
                ))
            ) : (
                <div className="min-h-scree">
                    <p className="col-span-4 text-center text-lg text-gray-600">
                        {query 
                            ? 'عذرًا، لم يتم العثور على منتجات تطابق البحث.' 
                            : 'لا توجد منتجات متوفرة في الوقت الحالي.'}
                    </p>
                </div>
            )}
        </div>
    )
}