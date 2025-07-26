import { useCartStore } from "@/lib/store/use-product-store";
import { MdOutlineFileDownloadDone } from "react-icons/md";
import { IoAdd, IoRemove } from "react-icons/io5";
import { IoIosClose } from "react-icons/io";
import { Product } from "@/lib/type";
import Image from "next/image";
import Link from "next/link";

export default function ShoppingBagDrawer(props: {
    isDrawerOpen: boolean|undefined,
    setIsDrawerOpen: (isOpen?: boolean | undefined) => void
} ){
    const { isDrawerOpen, setIsDrawerOpen } =props

    const cart = useCartStore(state => state.cart);
    const totalPrice = useCartStore(state => state.totalPrice)
    const totalItems = useCartStore(state => state.totalItems)


    const addToCart = useCartStore(state => state.addToCart)
    const removeFromCart = useCartStore(state => state.removeFromCart)
    const removeQuantityFromCart = useCartStore(state => state.removeQuantityFromCart)

    const handleQuantityIncrease = (product: Product) => {
        addToCart(product, 1)
    }
    const handleQuantityDecrease = (product: Product) => {
        removeQuantityFromCart(product, 1)
    }
    const handleRemove = (product: Product) => {
        removeFromCart(product)
    }

    return(
        <div 
            className={`absolute w-full sm:w-2/3 bg-[var(--light)] border h-fit transition duration-400
                inset-0 ${isDrawerOpen? 'translate-x-0' : 'translate-x-full'}
            `}
            onClick={(e) => e.stopPropagation()}
        >
            <div className="flex flex-row items-center p-4 border-b">
                <button 
                    onClick={()=> setIsDrawerOpen(false)}
                    className="hover:text-[var(--dark-red)] cursor-pointer"
                >
                    <IoIosClose className="text-3xl"/>
                </button>
                <h2 className="text-center w-full">حقيبة التسوق</h2>
            </div>
            {totalItems > 0 ?
            (
                <div className="flex flex-col justify-between h-[calc(100vh-62px)]">
                    <div className="overflow-y-scroll max-h-[calc(100vh-121.333px)] border-">
                        {
                            cart.map((item) => (
                                <div 
                                    key={`${item.id}${item.size}${item.color}`}
                                    className="
                                        p-3 flex flex-row gap-2 justify-around items-center h-fit border-b border-b-[var(--text)]/20
                                    "
                                >
                                    <p className="hidden">{`${item.id}${item.size}${item.color}`}</p>
                                    <Image
                                        src={item.thumbnail}
                                        width={100}
                                        height={100}
                                        alt={`${item.name} thumbnail`}
                                        className="aspect-2/3 w-24 h-36 sm:w-24 sm:h-32 object-cover"
                                    />
                                    <div className="flex flex-col gap-2 sm:flex-row sm:gap-10">
                                        <div>
                                            <p className="text-sm sm:text-base">{item.name}</p>
                                            <p className="text-xs sm:text-base text-[var(--text)]/70">{item.brand}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs sm:text-base">اللون: {item.color}</p>
                                            <p className="text-xs sm:text-base">المقاس: {item.size}</p>
                                        </div>
                                        <p className="text-sm sm:text-base text-[var(--blue)] font-semibold">{item.price * (item?.quantity || 0)} د.ج</p>
                                    </div>
                                    <div className="flex flex-col sm:flex-row items-center gap-10">
                                        <div className="flex flex-row items-center gap-2 ">
                                            <button
                                                onClick={() => handleQuantityDecrease(item)}
                                                className=" 
                                                    font-thin cursor-pointer 
                                                "
                                            ><IoRemove/></button>
                                            <p>{item.quantity}</p>
                                            <button 
                                                onClick={() => handleQuantityIncrease(item)}
                                                className="
                                                    font-thin cursor-pointer
                                                "
                                            ><IoAdd/></button>
                                        </div>
                                        <div className="flex items-end">
                                            <button 
                                                onClick={() => handleRemove(item)}
                                                className="cursor-pointer bg-[var(--dark-red)] text-[var(--light)] py-0.5 px-2 sm:text-base text-xs border border-[var(--text)]"
                                            >
                                                حذف
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                    <div className="">
                        <div className="flex flex-col items-end p-2 border-y">
                            <p className="text-sm text-[var(--text)]/70 mb-1 ">إجمالي عدد المنتجات: {totalItems}</p>
                            <p className="">إجمالي السعر: <span className="font-semibold text-[var(--dark-red)]">{totalPrice} د.ج</span></p>
                        </div>
                        <div className="flex flex-col gap-2 mt-2">
                            <button 
                                onClick={()=>setIsDrawerOpen(false)}
                                className="
                                    flex-1
                                    bg-[var(--dark-red)] hover:bg-[var(--dark-red)]/90 text-[var(--light)] border border-[var(--text)]/20
                                    text-center py-4
                                "
                            >
                                <p className="flex flex-row gap-2 items-center justify-center">
                                    متابعة التسوق
                                    <IoIosClose/>
                                </p>
                            </button>
                            <Link 
                                href={'/order'}
                                onClick={()=>setIsDrawerOpen(false)}
                                className="flex-1"
                            >
                                <p className="
                                    flex flex-row gap-2 items-center justify-center text-center py-4 mb-[80px] sm:mb-0
                                    bg-[var(--blue)] hover:bg-[var(--blue)]/90 text-[var(--light)]
                                ">
                                    تأكيد الطلب (إدخال معلومات التوصيل)
                                    <MdOutlineFileDownloadDone/>
                                </p>
                            </Link>
                        </div>
                    </div>                                        
                </div>
            ): (
                <div className="
                    flex flex-col items-center justify-center text-center p-5 
                    gap-5 h-screen sm:h-[calc(100vh+1rem)] -mt-20
                ">
                    <p> لا توجد منتجات في حقيبة التسوق الخاصة بك</p>
                    <Link 
                        href={'/products'}
                        className="bg-[var(--dark-red)] hover:bg-[var(--dark-red)]/90 text-[var(--light)] py-2 px-5 border border-[var(--text)]"
                        onClick={()=>setIsDrawerOpen(false)}
                    >اذهب للتسوق الآن</Link>
                </div>
            )}
        </div>
    )
}