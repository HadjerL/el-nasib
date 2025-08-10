'use client'

import { TProductWithAll } from "@/lib/db/products";
import { useState, Dispatch, SetStateAction, Suspense } from "react";
import ProductDetailsImages from "@/ui/products/detail/product-details-images";
import ProductDetailsSkeleton from "@/ui/products/detail/product-details.skeleton";
import ProductDetailsImagesSkeleton from "@/ui/products/detail/product-details-images-skeleton";
import ProductDetails from "@/ui/products/sponsor/product-details";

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
                <Suspense fallback={<ProductDetailsImagesSkeleton />}>
                    <ProductDetailsImages
                        images={images}
                        activeImage={activeImage}
                        product={product}
                        handleActive={handleActive}
                        setImages={setImages}
                    />
                </Suspense>
                <Suspense fallback={<ProductDetailsSkeleton />}>
                    <ProductDetails product={product} colors={colors} setColors={setColors} setImages={setImages} />
                </Suspense>
            </div>
        </section>
    );
}
