import ProductCarousel from "../product-carousel";
import { getSameBrandProducts } from "@/lib/db/products";

export default async function SameBrand(props: { brandId: string | undefined; id: string | undefined}) {
    const { brandId, id } = props;

    if(!brandId || !id) {
        return null
    }
    
    const brandProducts = await getSameBrandProducts(brandId, id)

    if (brandProducts.length === 0) {
        return null;
    }

    return (
        <div className="p-2 sm:p-8">
            <p className="font-bold text-lg mb-4 sm:mb-8">منتجات من نفس العلامة التجارية</p>
            <ProductCarousel products={brandProducts} />
        </div>
    );
}
