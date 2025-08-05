import { TProductCategory } from "@/drizzle/schema/product/product-categories";
import CategoryCard from "@/ui/dashboard/categories/category-card";


export default function CategoryCards({
    categories = [],
}: {
    categories: TProductCategory[] ;
}) {
    return (
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4">
            {
                categories.map(category => (
                    <CategoryCard key={category.id} category={category}/>
                ))
            }
        </div>
    )
}