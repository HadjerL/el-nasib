import { TRecentProduct } from "@/lib/db/products";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }: { product: TRecentProduct }) {
    const discounts = product.productsToDiscounts.map((discount) => 
        discount.discount
    ).filter((dis)=>
        dis.isActivated
    )

    const totalDiscount = Math.max(...discounts.map((d) => d.discount), 0);
    const image = product.productsToColors.find(colorRelation => (
        colorRelation.isMain
    ))?.images.find(img => img.isMain)?.url ?? ''
    return (
        <div className="relative flex flex-col w-min border backdrop-blur-md ">
            {image?(
                <Link href={`/products/${product.id}`} className="relative h-48 w-72 no-underline">
                    <Image
                        src={image}
                        alt={product.name}
                        fill
                        className="aspect-square object-cover border-b border-b-[var(--text)]"
                        placeholder="blur"
                        blurDataURL="elementor-placeholder-image.png"
                    />
                </Link>
            ):(
                <div className="aspect-square relative h-48 w-72 bg-gray-200 flex items-center justify-center">
                    <p className="text-gray-500">لا توجد صورة متاحة</p>
                </div>
            )}
            {totalDiscount > 0 && (
                <div className="absolute top-0 py-1 px-6 bg-[var(--annabi)] text-sm text-[var(--light)]">
                    <p>- {totalDiscount} %</p>
                </div>
            )}
            <div className="flex flex-col flex-grow gap-2 px-6 py-4">
                <div className="pb-2 border-b">
                    <h2 className="text-lg flex-grow -mb-1">{product.name}</h2>
                    {
                        product.brand && product.brand.name && (
                            <Link href={`/products?brand=${encodeURI(product.brand.name)}`}>
                                <span className="text-[var(--text)]/90 text-xs hover:bg-gray-200 transition py-.5 rounded-full px-2">{product.brand.name}</span>
                            </Link>
                        )
                    }
                </div>
                <div className="flex flex-wrap gap-1 py-1">
                    {product.productsToCategories.map((category, index) => (
                        <Link
                            href={`/products?category=${encodeURIComponent(category.category.name)}`}
                            key={category.category.id + index}
                            className="no-underline"
                        >
                            <span className="bg-[var(--blue)]/10 border border-[var(--blue)] text-[var(--blue)] px-2 py-0.5 rounded-full text-[10px] hover:bg-[var(--blue)]/20 transition whitespace-nowrap">
                                {category.category.name}
                            </span>
                        </Link>
                    ))}
                </div>
                {
                    (product.description?.length ?? 0) > 100 ? (
                        <p className="text-xs flex-grow text-[var(--text)]/90">
                            {(product.description ?? '').slice(0, 100)}...{" "}
                            <Link href={`/products/${product.id}`} className="text-[var(--blue)] underline">
                                عرض المزيد
                            </Link>
                        </p>
                    ) : (
                        <p className="text-xs flex-grow text-[var(--text)]/90">{product.description ?? ''}</p>
                    )
                }
                {totalDiscount > 0 ? (
                    <div className="flex gap-3 text-[var(--text)]/90">
                        <p className="text-[var(--annabi)] text-sm">
                            <del>{product.price}</del> د.ج
                        </p>
                        <p>{product.price - Math.round((product.price * totalDiscount) / 100)} د.ج</p>
                    </div>
                ) : (
                    <p className="text-[var(--text)]/90">{product.price} د.ج</p>
                )}
            </div>
            <div className="flex justify-center px-6 pt-2 pb-8">
                <Link href={`/products/${product.id}`} 
                className="
                border border-[var(--text)] bg-[var(--blue)] 
                py-1 w-full text-center
                text-[var(--light)] hover:bg-[var(--blue)]/90
                ">
                    عرض التفاصيل
                </Link>
            </div>
        </div>
    );
}
