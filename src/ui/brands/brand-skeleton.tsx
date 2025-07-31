export default function BrandSkeleton() {
    return (
        <section id="brands" className="flex flex-col gap-4">
            <div className="flex flex-row justify-between py-4 px-6 sm:px-16">
                <h2 className="text-xl sm:text-2xl">تصفح أبرز العلامات</h2>
                <div className="flex flex-row gap-2 sm:gap-3 underline items-center text-[var(--blue)]">
                    <p className="text-sm sm:text-base">عرض الكل</p>
                </div>
            </div>
            <div className="grid gap-4 items-center px-6 sm:px-16 grid-cols-2 sm:grid-cols-3">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="p-4 flex flex-col items-center animate-pulse">
                    <div className="w-20 h-20 bg-gray-300 rounded-full" />
                    <div className="h-4 mt-2 bg-gray-300 rounded w-3/4" />
                    </div>
                ))}
            </div>
        </section>
    );
}