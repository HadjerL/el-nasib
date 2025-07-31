export default function SellingPointSkeleton() {
    return (
        <section id="selling-points-skeleton" className="py-4 px-6 sm:px-16">
            <div className="py-4 px-6 sm:px-16 text-center">
                <h2 className="text-xl sm:text-2xl">نقاط البيع</h2>
                <p className="text-sm sm:text-base text-[var(--text)]/80 mt-2">
                تعرف على مواقع المحلات القريبة منك واكتشف منتجاتنا
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 sm:p-8">
                {[...Array(2)].map((_, i) => (
                    <div key={i} className="h-64 bg-gray-200 rounded animate-pulse" />
                ))}
            </div>
        </section>
    );
}