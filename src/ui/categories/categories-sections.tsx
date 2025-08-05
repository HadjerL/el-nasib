import { db } from "@/drizzle/db";
import Link from "next/link";
import { GoArrowLeft } from "react-icons/go";
import CategoriesGrid from "./categories-grid";
import { desc } from "drizzle-orm";
import { productCategories } from "@/drizzle/schema";

export default async function CategoriesSection() {
    const categories = await db.query.productCategories.findMany({
        limit:4,
        orderBy: desc(productCategories.createdAt)
    });

    return (
        <section id="categories">
            <div className="flex flex-row justify-between py-4 px-6 sm:px-16">
                <h2 className="text-xl sm:text-2xl">تصفح أبرز الفئات</h2>
                <Link
                    href={'/categories'}
                    className="flex flex-row gap-2 sm:gap-3 underline items-center text-[var(--blue)]"
                >
                    <p className="text-sm sm:text-base">عرض الكل</p>
                    <GoArrowLeft className="text-sm sm:text-base" />
                </Link>
            </div>
            <CategoriesGrid categories={categories}/>
        </section>
    );
}
