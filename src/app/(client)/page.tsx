export const dynamic = 'force-dynamic';

import BrandSection from "@/ui/brands/brand-section";
import CategoriesSection from "@/ui/categories/categories-sections";
import ContactUs from "@/ui/contactus/contact-us-section";
import WelcomeSection from "@/ui/home/welcome-section";
import ProductSection from "@/ui/products/product-section";
import SellingPoints from "@/ui/sellingPoints/selling-points-section";

export default function page(){
    
    return (
        <div className="flex flex-col gap-18">
            <WelcomeSection/>
            <ProductSection/>
            <CategoriesSection/>
            <BrandSection/>
            <SellingPoints/>
            <ContactUs/>
        </div>
    )
}