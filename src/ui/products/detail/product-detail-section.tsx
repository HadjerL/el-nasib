'use client'

import { TProductWithAll } from "@/lib/db/products";
import ProductDetails from "@/ui/products/detail/product-details";
import Image from "next/image";
import { useState, Dispatch, SetStateAction } from "react";

export default function ProductDetailSection(props: { product: TProductWithAll }) {
    const { product } = props;

    // Filter main color and get product images
    const initialImages = product?.productsToColors.find(colorRelation => (
        colorRelation.isMain
    ))?.images.map(img=>(
        {
            url: img.url || '',
            isActive: img.isMain,
        }
    )) ?? []
    const initialColors = product?.productsToColors.map(colorRelation=>(
        {
            colorName: colorRelation.color.name,
            url: colorRelation.images.find(img=> img.isMain)?.url || '',
            isActive: colorRelation.isMain
        }
    )) ?? []
    
    const [colors, setColors] = useState(initialColors)
    
    
    const handleActive = <T extends { isActive: boolean }>(
        index: number, 
        setter: Dispatch<SetStateAction<T[]>>
    ) => {
        setter((prevItems) =>
            prevItems.map((item, i) => ({
                ...item,
                isActive: i === index,
            }))
        );
    };
    
    // const activeColor = colors.find((clr) => clr.isActive);
    const [images, setImages] = useState(initialImages);
    const activeImage = (images ?? []).find((image) => image.isActive);



    return (
        <section className="p-4 sm:p-8 border-b mb-4">
            <div className="flex flex-col sm:grid sm:grid-cols-2 gap-8">
                <div className="flex flex-col-reverse sm:flex-row gap-5">
                    {images.length > 0 ? (
                        <>
                            <div
                                className="
                                flex flex-row-reverse sm:flex-col-reverse gap-5 sm:max-h-[585px] sm:overflow-x-hidden
                                sm:overflow-y-scroll py-2 sm:py-0 sm:px-2 overflow-y-hidden overflow-x-scroll w-max-full
                                "
                            >
                                {images?.map((image, index) => (
                                    <Image                                     
                                        key={image.url}
                                        src={image.url}
                                        width={200}
                                        height={300}
                                        alt={`${product?.name} img ${index}`}
                                        className={`sm:aspect-3/4 object-cover  cursor-pointer border h-24 sm:h-auto ${
                                            image.isActive ? 'border-[var(--text)]' : 'border-transparent'
                                        } ${image.isActive ? '' : 'grayscale'}`}
                                        onClick={() => handleActive(index, setImages)}
                                    />
                                ))}
                            </div>

                            <div>
                                {activeImage && (
                                    <Image
                                        src={activeImage.url}
                                        width={800}
                                        height={1200}
                                        alt={`${product?.name} main`}
                                        className="aspect-3/4 object-cover border border-[var(--text)]"
                                    />
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col w-full items-center justify-center text-gray-500">
                            <p className="text-lg">لا توجد صور متوفرة حاليًا لهذا المنتج</p>
                        </div>
                    )}
                </div>
                <ProductDetails product={product} colors ={colors} setColors={setColors} setImages={setImages}/>
            </div>
        </section>
    );
}
