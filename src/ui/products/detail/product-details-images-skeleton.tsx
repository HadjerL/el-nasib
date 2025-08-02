export default function ProductDetailsImagesSkeleton() {
    return (
        <div className="flex flex-col-reverse sm:flex-row gap-5 animate-pulse">
        
        {/* Side thumbnails */}
        <div
            className="
            flex flex-row-reverse sm:flex-col gap-5 
            sm:max-h-[585px] sm:overflow-y-scroll py-2 sm:py-0 sm:px-2
            overflow-x-scroll w-max-full sm:overflow-x-hidden
            "
        >
            {[...Array(3)].map((_, i) => (
            <div
                key={i}
                className="w-24 h-20 sm:w-20 sm:h-28 bg-gray-200 rounded"
            />
            ))}
        </div>

        {/* Main image skeleton */}
        <div className="flex-1">
            <div className="w-full aspect-[3/4] bg-gray-300 rounded" />
        </div>
        </div>
    );
}
