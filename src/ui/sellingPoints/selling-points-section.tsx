import SellingPointsGrid from "@/ui/sellingPoints/selling-points-grid";


export default function SellingPointsSection(){

    return(
        <section id="selling-points">
            <div className="py-4 px-6 sm:px-16 text-center">
                <h2 className="text-xl sm:text-2xl">نقاط البيع</h2>
                <p className="text-sm sm:text-base text-[var(--text)]/80 mt-2">
                تعرف على مواقع المحلات القريبة منك واكتشف منتجاتنا
                </p>
            </div>
            <SellingPointsGrid/>
        </section>
    )
}