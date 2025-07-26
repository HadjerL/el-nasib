import ProductCarousel from "../product-carousel";
import { getSameCategoryProducts, TProductWithAll } from "@/lib/db/products";

export default async function SameCategories(props: { product: TProductWithAll}) {
    const { product } = props;

    if(!product) {
        return null
    }
    const categoryIds= product.productsToCategories.map(categoryRelation => categoryRelation.category.id);
    const brandProducts = await getSameCategoryProducts(categoryIds, product.id)

    if (brandProducts.length === 0) {
        return null;
    }

    return (
        <div className="p-2 sm:p-8">
            <p className="font-bold text-lg mb-4 sm:mb-8">منتجات من نفس الفئة</p>
            <ProductCarousel products={brandProducts} />
        </div>
    );
}
