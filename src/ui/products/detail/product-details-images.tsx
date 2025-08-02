import { TProductWithAll } from "@/lib/db/products";
import Image from "next/image";
import { Dispatch, SetStateAction } from "react";

export default function ProductDetailsImages({
    images,
    activeImage,
    product,
    handleActive,
    setImages
}: {
    images: { url: string; isActive: boolean }[];
    activeImage: { url: string; isActive: boolean } | undefined;
    product: TProductWithAll;
    handleActive: <T extends {
        isActive: boolean;
    }>(index: number, setter: Dispatch<SetStateAction<T[]>>) => void;
    setImages: Dispatch<SetStateAction<{ url: string; isActive: boolean }[]>>;
}){
    return(
        <div className="flex flex-col-reverse sm:flex-row gap-5">
            {images.length > 0 ? (
                <>
                    <div
                        className="
                        flex flex-row-reverse sm:flex-col gap-5 sm:max-h-[585px] sm:overflow-x-hidden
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
    )
}