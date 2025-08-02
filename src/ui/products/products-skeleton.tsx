import ProductCardSkeleton from "./product-card-skelton";

export default function ProductsSkeleton({
    text = "تصفح أحدث منتجاتنا",
}: {    text?: string;
}) {
    return (
        <section id="products" className="flex flex-col gap-4">
            <div className="flex flex-row justify-between py-4 px-6 sm:px-16">
                <h2 className="text-xl sm:text-2xl">{text}</h2>
            </div>
            <div className="relative flex flex-row gap-3 px-4 sm:mr-16 pb-10 overflow-x-scroll">
                {Array.from({ length: 4 }).map((_, index) => (
                    <ProductCardSkeleton key={index} />
                ))}
            </div>
        </section>
    );
}
