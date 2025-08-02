import React from 'react';

export default function ProductDetailsSkeleton() {
return (
        <div className="flex flex-col gap-5 sm:py-1 animate-pulse">

        {/* Product title */}
        <div className="h-8 bg-gray-200 rounded w-2/3" />

        {/* Categories and brand */}
        <div className="flex flex-row gap-3 flex-wrap">
            {[...Array(3)].map((_, i) => (
            <div
                key={i}
                className="bg-gray-200 w-24 h-6 rounded-full"
            />
            ))}
        </div>

        {/* Price + Description */}
        <div className="flex flex-col gap-2">
            <div className="flex gap-3">
            <div className="w-24 h-5 bg-gray-200 rounded" />
            <div className="w-20 h-6 bg-gray-300 rounded" />
            </div>
            <div className="h-8 bg-gray-200 rounded w-full" />
        </div>

        {/* Size Selector */}
        <div className="flex flex-col gap-2">
            <div className="h-5 w-20 bg-gray-200 rounded" />
            <div className="h-10 bg-gray-200 rounded w-full" />
        </div>

        {/* Colors */}
        <div className="flex flex-col gap-4 mt-4">
            <div className="h-5 w-20 bg-gray-200 rounded" />
            <div className="flex flex-row gap-5 py-5 px-2 overflow-x-scroll overflow-y-hidden">
            {[...Array(4)].map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                <div className="w-24 h-36 sm:w-24 sm:h-32 bg-gray-200 rounded" />
                <div className="h-3 w-12 bg-gray-300 rounded" />
                </div>
            ))}
            </div>
        </div>

        {/* Add to Cart + Quantity */}
        <div className="flex items-center gap-5 flex-col sm:flex-row">
            <div className="w-full h-12 bg-gray-300 rounded" />
            <div className="flex items-center gap-2 h-10">
            <div className="w-10 h-10 bg-gray-200 rounded" />
            <div className="w-10 h-10 bg-gray-100 rounded" />
            <div className="w-10 h-10 bg-gray-200 rounded" />
            </div>
        </div>
        </div>
    );
}
