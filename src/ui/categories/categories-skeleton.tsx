export default function CategoriesSkeleton({
    text = "تصفح أبرز الفئات"
}: {
    text?: string;
}) {
    return (
        <section id="categories">
            <div className="flex flex-row justify-between py-4 px-6 sm:px-16">
                <h2 className="text-xl sm:text-2xl">{text}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 sm:p-8">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="border animate-pulse">
                        <div className="aspect-4/3 bg-gray-200 w-full" />
                        <div className="p-4">
                            <div className="h-4 w-2/3 bg-gray-200 rounded mb-2" />
                            <div className="h-3 w-4/5 bg-gray-200 rounded" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}