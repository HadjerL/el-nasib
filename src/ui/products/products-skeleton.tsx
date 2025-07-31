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
                {Array.from({ length: 3 }).map((_, index) => (
                    <div
                        key={index}
                        className="flex flex-col w-72 border border-gray-200 animate-pulse"
                    >
                        {/* Image skeleton */}
                        <div className="relative h-48 w-full bg-gray-200" />

                        {/* Content skeleton */}
                        <div className="flex flex-col gap-2 px-6 py-4">
                            {/* Title */}
                            <div className="h-4 w-2/3 bg-gray-200 rounded" />
                            {/* Brand */}
                            <div className="h-3 w-1/3 bg-gray-200 rounded" />

                            {/* Categories */}
                            <div className="flex flex-wrap gap-1 mt-2">
                                <div className="h-3 w-14 bg-gray-200 rounded-full" />
                                <div className="h-3 w-10 bg-gray-200 rounded-full" />
                                <div className="h-3 w-16 bg-gray-200 rounded-full" />
                            </div>

                            {/* Description */}
                            <div className="h-3 w-full bg-gray-200 rounded mt-2" />
                            <div className="h-3 w-[80%] bg-gray-200 rounded" />
                            <div className="h-3 w-[60%] bg-gray-200 rounded" />

                            {/* Price */}
                            <div className="h-4 w-1/3 bg-gray-200 rounded mt-3" />
                        </div>

                        {/* Button */}
                        <div className="px-6 pt-2 pb-8">
                            <div className="h-8 w-full bg-gray-200 rounded" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
