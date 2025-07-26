'use client'
import useFromStore from "@/lib/hooks/useFromStore";
import { useCartStore } from "@/lib/store/use-product-store";
import { useRef } from "react";
import { PiShoppingBagOpenLight } from "react-icons/pi";
import ShoppingBagDrawer from "./shopping-bag-drawer";

export default function ShoppingBag() {
    const totalItems = useFromStore(useCartStore, state => state.totalItems);
    const isDrawerOpen = useFromStore(useCartStore, state => state.isDrawerOpen);
    const setDrawerOpen = useCartStore(state => state.toggleDrawer);
    const drawerRef = useRef<HTMLDivElement>(null);

    // // Close drawer when clicking outside
    // useEffect(() => {
    //     const handleClickOutside = (event: MouseEvent) => {
    //         if (drawerRef.current && 
    //             !drawerRef.current.contains(event.target as Node)
    //         ) {
    //             setDrawerOpen(false);
    //         }
    //     };

    //     document.addEventListener('mousedown', handleClickOutside);
    //     return () => {
    //         document.removeEventListener('mousedown', handleClickOutside);
    //     };
    // }, [setDrawerOpen]);

    return (
        <div ref={drawerRef}>
            <button 
                onClick={() => setDrawerOpen(!isDrawerOpen)}
                className="
                    cursor-pointer focus:outline-0 relative
                    hover:text-[var(--dark-red)]
                "
                data-drawer-ignore
            >
                <PiShoppingBagOpenLight className="text-2xl" />
                {!!totalItems && totalItems > 0 && (
                    <div
                        className="
                            absolute top-0 right-0 w-4 h-4 
                            bg-red-500 text-white text-xs 
                            flex items-center justify-center 
                            rounded-full animate-bounce
                        "
                    >
                        {totalItems}
                    </div>
                )}
            </button>
            
            <ShoppingBagDrawer 
                isDrawerOpen={isDrawerOpen} 
                setIsDrawerOpen={setDrawerOpen} 
            />
        </div>
    );
}