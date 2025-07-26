import DesktopNavMenu from "./desktop-nav-menu";
import MobileNavMenu from "./mobile-nav-menu";

export const links = [
    { name: 'الرئيسية', href: '/#home' },
    { name: 'المنتجات', href: '/products' },
    { name: 'الفئات', href: '/categories' },
    { name: 'العلامات التجارية', href: '/brands' },
    { name: 'نقاط البيع', href: '/#selling-points' },
    { name: 'تواصل معنا', href: '/#contact-us' },
];



export interface LinkItems {
    name: string;
    href: string;
}

export interface DesktopNavMenuProps {
    links: LinkItems[];
}

export default function NavLinks() {

    return (
        <div className="relative flex justify-center items-center text-sm">
            <DesktopNavMenu links={links} />
            <MobileNavMenu links={links} />
        </div>
    );
}
