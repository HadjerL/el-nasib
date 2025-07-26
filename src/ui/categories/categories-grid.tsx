import { TProductCategory } from "@/drizzle/schema/product/product-categories";
import Image from "next/image";
import Link from "next/link";

export default function CategoriesGrid(props: { categories : TProductCategory[]}){
    const { categories } = props
    return(
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 sm:p-8 ">
            {categories.map((category) => (
                <div 
                    key={category.id}
                    className="text-center border"
                >
                    {category.imageUrl ? (
                        <Image
                            src={category.imageUrl}
                            width={1280}
                            height={853}
                            alt={`${category.name} category`}
                            className="aspect-1280/853 object-cover"
                        />
                    ) : (
                        <div className="aspect-1280/853 bg-gray-200 flex items-center justify-center">
                            <span className="text-gray-500 text-center">لا توجد صورة متاحة</span>
                        </div>
                    )}
                    <Link
                        href={`/products?category=${encodeURI(category.name)}`} 
                        className="p-5"
                    >
                        <h3 className="text-center text-lg font-semibold">{category.name}</h3>
                        <p className="text-center text-sm text-gray-700">{category.description}</p>
                    </Link>
                </div>
            ))}
        </div>
    )
}