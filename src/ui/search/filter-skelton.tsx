export default function FilterSkeleton() {
  return (
    <div className="bg-white shadow-sm p-4 sm:p-6 border-t border-gray-100 animate-pulse">
      <div className="text-lg h-6 bg-gray-200 rounded w-32 mb-6" />

      {/* Price range skeleton */}
      <div className="mb-6 mt-8">
        <div className="flex justify-between items-center mb-2">
          <div className="h-4 w-20 bg-gray-200 rounded" />
          <div className="h-6 w-24 bg-gray-200 rounded" />
        </div>
        <div className="h-2 bg-gray-300 rounded w-full mb-2" />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <div className="h-4 w-12 bg-gray-200 rounded" />
          <div className="h-4 w-12 bg-gray-200 rounded" />
        </div>
      </div>

      {/* Dropdowns (Category, Brand, Size) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-4 w-20 bg-gray-200 rounded" />
            <div className="h-10 w-full bg-gray-200 rounded" />
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-start mt-8">
        <div className="h-10 w-32 bg-gray-200 rounded" />
        <div className="h-10 w-32 bg-gray-200 rounded" />
      </div>
    </div>
  );
}
