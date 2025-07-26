'use client';

import { useState, useEffect } from "react";
import { useSearchParams, usePathname, useRouter } from "next/navigation";

export default function Filter(props: {
    minPrice: number;
    maxPrice: number;
    categories: string[];
    brands: string[];
    sizes: string[];
}) {
    const { minPrice, maxPrice, categories, brands, sizes } = props;

    const [priceRange, setPriceRange] = useState([minPrice, maxPrice]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedBrand, setSelectedBrand] = useState("");
    const [selectedSize, setSelectedSize] = useState("");

    const searchParams = useSearchParams();
    const { replace } = useRouter();
    const pathname = usePathname();

    // Initialize filters from URL params
    useEffect(() => {
        const price = searchParams.get('price');
        if (price) setPriceRange([minPrice, Number(price)]);
        
        const category = searchParams.get('category');
        if (category) setSelectedCategory(category);
        
        const brand = searchParams.get('brand');
        if (brand) setSelectedBrand(brand);
        
        const size = searchParams.get('size');
        if (size) setSelectedSize(size);
    }, [searchParams, minPrice]);

    const applyFilters = () => {
        const params = new URLSearchParams(searchParams);

        if (priceRange[1] !== maxPrice) {
            params.set("price", String(priceRange[1]));
        } else {
            params.delete("price");
        }

        if (selectedCategory) {
            params.set("category", selectedCategory);
        } else {
            params.delete("category");
        }

        if (selectedBrand) {
            params.set("brand", selectedBrand);
        } else {
            params.delete("brand");
        }

        if (selectedSize) {
            params.set("size", selectedSize);
        } else {
            params.delete("size");
        }

        replace(`${pathname}?${params.toString()}`);
    };

    const resetFilters = () => {
        setPriceRange([minPrice, maxPrice]);
        setSelectedCategory("");
        setSelectedBrand("");
        setSelectedSize("");
        replace(pathname);
    };

    // Format price with thousand separators
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('ar-DZ').format(price);
    };

    // Calculate the percentage for the price range gradient (RTL-aware)
    const getPercentage = () => {
        return 100 - ((priceRange[1] - minPrice) / (maxPrice - minPrice)) * 100;
    };

    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(e.target.value);
        setPriceRange([minPrice, value]);
    };

    return (
        <div className="bg-white shadow-sm p-4 sm:p-6 border-t border-gray-100">
            <details open>
                {/* <summary className="mb-6"></summary> */}
                <summary className="text-lg font-semibold text-gray-800 mb-">تصفية النتائج</summary>
                
                {/* Price Range Filter */}
                <div className="mb-6 mt-8">
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-medium text-gray-700">
                            النطاق السعري
                        </label>
                        <span className="text-sm font-medium bg-blue-50 text-[var(--blue)] px-2 py-1 rounded">
                            {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])} د.ج
                        </span>
                    </div>
                    
                    <div className="relative py-">
                        <input
                            type="range"
                            min={minPrice}
                            max={maxPrice}
                            step={500}
                            value={priceRange[1]}
                            onChange={handlePriceChange}
                            className="
                                w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer
                                [&::-webkit-slider-thumb]:appearance-none
                                [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4
                                [&::-webkit-slumb-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--blue)]
                            "
                            style={{
                                background: `linear-gradient(to left, #3b82f6 0%, #3b82f6 ${100 - getPercentage()}%, #e5e7eb ${100 - getPercentage()}%, #e5e7eb 100%)`
                            }}
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>{formatPrice(minPrice)} د.ج</span>
                            <span>{formatPrice(maxPrice)} د.ج</span>
                        </div>
                    </div>
                </div>
                
                {/* Category, Brand, Size Filters */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                            الفئة
                        </label>
                        <select
                            id="category"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="
                                w-full p-2 border border-gray-300 rounded-md shadow-sm
                                focus:outline-none focus:ring-2 focus:ring-[var(--blue)]/90 focus:border-[var(--blue)]/90
                                text-sm
                            "
                        >
                            <option value="">جميع الفئات</option>
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>
                    
                    <div>
                        <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-1">
                            العلامة التجارية
                        </label>
                        <select
                            id="brand"
                            value={selectedBrand}
                            onChange={(e) => setSelectedBrand(e.target.value)}
                            className="
                                w-full p-2 border border-gray-300 rounded-md shadow-sm
                                focus:outline-none focus:ring-2 focus:ring-[var(--blue)]/90 focus:border-[var(--blue)]/90
                                text-sm
                            "
                        >
                            <option value="">جميع العلامات</option>
                            {brands.map((brand) => (
                                <option key={brand} value={brand}>
                                    {brand}
                                </option>
                            ))}
                        </select>
                    </div>
                    
                    <div>
                        <label htmlFor="size" className="block text-sm font-medium text-gray-700 mb-1">
                            المقاس
                        </label>
                        <select
                            id="size"
                            value={selectedSize}
                            onChange={(e) => setSelectedSize(e.target.value)}
                            className="
                                w-full p-2 border border-gray-300 rounded-md shadow-sm
                                focus:outline-none focus:ring-2 focus:ring-[var(--blue)]/90 focus:border-[var(--blue)]/90
                            "
                        >
                            <option value="">جميع المقاسات</option>
                            {sizes.map((size) => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-start mt-8">
                    <button
                        onClick={resetFilters}
                        className="
                            px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md
                            hover:bg-gray-50 transition-colors text-sm font-medium cursor-pointer
                            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--blue)]/90
                        "
                    >
                        إعادة الضبط
                    </button>
                    <button
                        onClick={applyFilters}
                        className="
                            px-4 py-2 bg-[var(--blue)] text-white rounded-md cursor-pointer
                            hover:bg-[var(--blue)]/80 transition-colors text-sm font-medium
                            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:[var(--blue)]/90
                        "
                    >
                        تطبيق الفلاتر
                    </button>
                </div>
            </details>
        </div>
    );
}