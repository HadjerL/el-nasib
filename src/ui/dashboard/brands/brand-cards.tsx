import { TProductBrand } from "@/drizzle/schema/product/product-brand"
import BrandCard from "@/ui/dashboard/brands/brand-card"

export default function BrandCards({
    brands,
} : {
    brands : TProductBrand[] | []
}) {
    return (
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4">
            {
                brands.map(brand => (
                    <BrandCard key={brand.id} brand={brand}/>
                ))
            }
        </div>
    )
}