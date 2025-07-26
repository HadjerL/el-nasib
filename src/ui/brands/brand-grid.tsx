import { TProductBrand } from "@/drizzle/schema/product/product-brand";
import Image from "next/image";
import Link from "next/link";

export default async function BrandGrid(props: { brands: TProductBrand[] }){
    const { brands } = props
    return(
        <div
            className='grid gap-4 items-center px-6 sm:px-16 grid-cols-2 sm:grid-cols-3'>
            {brands.map((brand) => (
                <Link
                    href={`/products?brand=${encodeURI(brand.name)}`}
                    key={brand.id}
                    className="p-4 place-items-center flex flex-col items-center"
                >
                    {brand.imageUrl ? (
                        <Image
                            src={brand.imageUrl}
                            width={100}
                            height={100}
                            alt={`${brand.name} logo`}
                            className="aspect-square object-cover rounded-full"
                        />
                    ) : (
                        <div className="aspect-square bg-gray-200 flex items-center justify-center rounded-full">
                            <span className="text-gray-500 text-sm text-center">لا توجد صورة متاحة</span>
                        </div>
                    )}                    
                    <p className="mt-2 text-sm sm:text-base">{brand.name}</p>
                </Link>
            ))}
        </div>
    )
}