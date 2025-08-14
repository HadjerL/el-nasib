import { useState, useEffect, Dispatch, SetStateAction } from "react";
import { searchProducts, TSearchProductResults } from "@/lib/db/products";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function SearchResults(props:{
    setIsSearchInputOpen: Dispatch<SetStateAction<boolean>>
}) {
    const searchParams = useSearchParams();
    const query = searchParams.get("query");
    const params = new URLSearchParams(searchParams);

    const [results, setResults] = useState<TSearchProductResults>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const { setIsSearchInputOpen } =props

    useEffect(() => {
        if (query) {
            const fetchResults = async () => {
                setLoading(true);
                setError(null);
                try {
                    const products = await searchProducts(query);
                    setResults(products);
                } catch {
                    setError("حدث خطأ أثناء محاولة جلب النتائج. يرجى إعادة المحاولة لاحقًا.");
                } finally {
                    setLoading(false);
                }
            };

            fetchResults();
        }
    }, [query]);

    return (
        <div>
            <h2 className="text-xl font-bold mb-4">نتائج البحث</h2>
            {query ? (
                <div>
                    {loading && (
                        <div className="flex justify-center items-center my-4">
                            <div className="w-8 h-8 border-4 border-gray-300 border-t-[var(--blue)] rounded-full animate-spin"></div>
                        </div>
                    )}
                    {error && <p className="text-red-500">{error}</p>}
                    {results.length > 0 ? (
                        <div>

                            <ul className="max-h-50 overflow-y-scroll px-2 flex flex-col gap-3">
                                {results.map((product) => {

                                    const imageUrl = product?.productsToColors?.find(colorRelation => (
                                        colorRelation.isMain
                                    ))?.images.find(image => (
                                        image.isMain
                                    ))?.url ?? '';

                                    return (
                                        <Link 
                                            href={`/products/${product.id}`} 
                                            key={product.id} 
                                            onClick={() => setIsSearchInputOpen(false)}
                                        >
                                            <li
                                                className="
                                                border flex flex-row gap-3 sm:gap-5 items-enter
                                                hover:bg-gray-50
                                            ">
                                                {
                                                    imageUrl ? (
                                                        <Image
                                                            src={imageUrl}
                                                            width={70}
                                                            height={70}
                                                            alt={`${product.name} thumbnail`}
                                                            className="aspect-3/4 object-cover"
                                                        />
                                                    ) : (
                                                        <div className="aspect-3/4 relative h-32 w-20 bg-gray-200 flex items-center justify-center">
                                                            <p className="text-gray-500 w-full text-center">لا توجد صورة متاحة</p>
                                                        </div>
                                                    )
                                                }
                                                <div className="py-5 flex flex-col gap-1">
                                                    <p className="text-sm sm:text-base font-semibold">{product.name}</p>
                                                    <div className="flex flex-row gap-3 flex-wrap">
                                                        {product.productsToCategories.map((category) => (
                                                            <div key={category.category.id} className="shrink-0">
                                                                <p className="bg-gray-100 border border-gray-300 px-3 py-1 rounded-full text-xs hover:bg-gray-200 transition">
                                                                    {category.category.name}
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <p className="text-sm sm:text-sm text-[var(--text)]/80">{product.brand?.name ?? ''}</p>
                                                </div>
                                            </li>
                                        </Link>
                                    )}
                                )}
                                <Link 
                                    href={`/products?${params.toString()}`}
                                    className="
                                    bg-[var(--blue)] py-3 text-[var(--light)] text-center
                                    border border-[var(--text)] hover:bg-[var(--blue)]/90
                                    "
                                    onClick={()=> setIsSearchInputOpen(false)}
                                >
                                    <p>عرض الكل</p>
                                </Link>
                            </ul>
                        </div>
                        
                    ) : (
                        !loading && <p className="">عذرًا، لم يتم العثور على أي نتائج تطابق البحث.</p>
                    )}
                </div>
            ) : (
                <p className="">يرجى إدخال كلمة للبحث.</p>
            )}
        </div>
    );
}
