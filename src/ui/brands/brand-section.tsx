import { db } from "@/drizzle/db";;
import Link from "next/link";
import { GoArrowLeft } from "react-icons/go";
import BrandGrid from "./brand-grid";
import { productBrands } from "@/drizzle/schema";
import { desc } from "drizzle-orm";

export default async function BrandSection() {
    const brands = await db.query.productBrands.findMany({
        limit: 6,
        orderBy: desc(productBrands.createdAt)
    });

    return (
        <section id="brands" className="flex flex-col gap-4">
            <div className="flex flex-row justify-between py-4 px-6 sm:px-16">
                <h2 className="text-xl sm:text-2xl">تصفح أبرز العلامات</h2>
                <Link
                    href={'/brands'}
                    className="flex flex-row gap-2 sm:gap-3 underline items-center text-[var(--blue)]"
                >
                    <p className="text-sm sm:text-base">عرض الكل</p>
                    <GoArrowLeft className="text-sm sm:text-base" />
                </Link>
            </div>
            <BrandGrid brands={brands} />
        </section>
    );
}
