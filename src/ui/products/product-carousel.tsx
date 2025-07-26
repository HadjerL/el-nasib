'use client'

import { useRef } from "react";
import ProductCard from "@/ui/products/product-card";
import { TRecentProducts } from "@/lib/db/products";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";

export default function ProductCarousel(props: { products: TRecentProducts }) {
    const { products } = props;
    const carouselRef = useRef<HTMLDivElement>(null);

    const scrollLeft = () => {
        if (carouselRef.current) {
            carouselRef.current.scrollBy({
                left: -300,
                behavior: "smooth",
            });
        }
    };

    const scrollRight = () => {
        if (carouselRef.current) {
            carouselRef.current.scrollBy({
                left: 300,
                behavior: "smooth",
            });
        }
    };

    return (
        <div className="relative">
            {/* Left Arrow */}
            <button
                onClick={scrollLeft}
                className=" cursor-pointer h-full w-8 absolute top-1/2 left-2 transform -translate-y-1/2  z-10 hover:bg-black/5"
                aria-label="Scroll Left"
            >
                <FaChevronLeft size={24} />
            </button>

            {/* Carousel */}
            <div
                ref={carouselRef}
                className="flex flex-row overflow-x-scroll gap-3 overflow-y-hidden px-4 sm:mr-16 pb-10 scroll-smooth"
            >
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Right Arrow */}
            <button
                onClick={scrollRight}
                className=" cursor-pointer h-full w-8 absolute top-1/2 right-2 transform -translate-y-1/2  p-2  z-10 hover:bg-black/5"
                aria-label="Scroll Right"
            >
                <FaChevronRight size={24} />
            </button>
        </div>
    );
}
