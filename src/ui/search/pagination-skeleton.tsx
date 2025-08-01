export default function PaginationSkeleton() {
    return (
        <div className="flex justify-center items-center w-full h-16">
            <div className="animate-pulse flex space-x-4">
                {[...Array(3)].map((_,index) => (
                    <div key={index} className="h-10 w-10 bg-gray-200 border"></div>
                ))}
            </div>
        </div>
    );
}