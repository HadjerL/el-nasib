import ProductCardSkeleton from "./product-card-skelton";


export default function ProductGridSkeleton() {
    return (
        <div className="w-screen grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 place-items-center p-6 sm:p-12 gap-5 sm:gap-12 border-t border-b">
            {Array.from({ length: 8 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
            ))}
        </div>
    );
}