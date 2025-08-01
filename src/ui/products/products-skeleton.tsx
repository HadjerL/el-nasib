import ProductCardSkeleton from "./product-card-skelton";

export default function ProductsSkeleton() {
    return (
        <section id="products" className="flex flex-col gap-4">
            <div className="flex flex-row justify-between py-4 px-6 sm:px-16">
                <h2 className="text-xl sm:text-2xl">تصفح أحدث منتجاتنا</h2>
                <div className="flex flex-row gap-2 sm:gap-3 items-center text-[var(--blue)]">
                    <p className="text-sm sm:text-base">عرض الكل</p>
                    <span className="text-sm sm:text-base">→</span>
                </div>
            </div>
            <div className="relative flex flex-row gap-3 px-4 sm:mr-16 pb-10 overflow-x-scroll">
                {Array.from({ length: 4 }).map((_, index) => (
                    <ProductCardSkeleton key={index} />
                ))}
            </div>
        </section>
    );
}
