import Image from "next/image";
import NavLinks from "./nav-links"
import Link from "next/link";
// import ShoppingBag from "../shoppingBag/shopping-bag";
import Search from "../search/search";
import { Suspense } from "react";
// import Link from "next/link";

export default function NavBar() {
    return (
        <>
            <header className="
            justify-between items-center px-8 lg:px-50 py-4 hidden
            fixed top-0 z-50 border-b bg-[var(--light)]
            sm:py-6 text-[var(--text)] w-full
            sm:flex
            ">
                <Link href={'/'} className="focus:outline-none">
                    <Image
                    src={'/Frame 2.png'}
                    priority
                    height={120}
                    width={120}
                    alt="logo"
                    className="focus:outline-none focus:ring-0"
                    />
                </Link>
                <NavLinks/>
                <div className="flex flex-row items-center gap-3">
                    <Suspense>
                        <Search/>
                    </Suspense>
                    {/* <ShoppingBag/> */}
                </div>
            </header>
            <header className="
            flex justify-between items-center px-4 py-4
            fixed top-0 z-50 border-b bg-[var(--light)]
            text-[var(--text)] sm:hidden w-full
            ">
                <NavLinks/>
                <div className="absolute inset-0 -z-10 flex justify-center items-center">
                    <Link href={'/'}>
                        <Image
                        src={'/Frame 2.png'}
                        height={120}
                        width={120}
                        priority
                        alt="logo"
                        />
                    </Link>
                </div>
                <div className="flex flex-row items-center gap-3">                        
                    <Suspense>
                        <Search/>
                    </Suspense>
                    {/* <ShoppingBag/> */}
                </div>
            </header>
        </>
    )
}