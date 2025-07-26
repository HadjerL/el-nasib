
import { Product } from "@/lib/type";
import Image from "next/image";
import Link from "next/link";

export default function OrderBill(props: {
    cart: Product[],
    totalItems: number,
}){
    const {cart, totalItems} =props
    return(
        <div>
            {totalItems > 0 ?
            (
                <div className="flex flex-col justify-between">
                    <div className="overflow-y-scroll max-h-40 border-">
                        {
                            cart.map((item) => (
                                <div 
                                    key={`${item.id}${item.size}${item.color}`}
                                    className="
                                        p-2 sm:px-24 flex flex-row gap-2 items-center h-fit border-b border-b-[var(--text)]/20
                                    "
                                >
                                    <Image
                                        src={item.thumbnail}
                                        width={100}
                                        height={100}
                                        alt={`${item.name} thumbnail`}
                                        className="aspect-2/3 w-24 object-cover h-36 sm:w-24 sm:h-32"
                                    />
                                    <div className="flex gap-2 flex-row w-full sm:justify-around sm:gap-10">
                                        <div>
                                            <p className="text-sm sm:text-base">{item.name}</p>
                                            <p className="text-xs sm:text-base text-[var(--text)]/70">{item.brand}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs sm:text-base">اللون: {item.color}</p>
                                            <p className="text-xs sm:text-base">المقاس: {item.size}</p>
                                        </div>
                                        <p className="text-xs sm:text-base">العدد: {item.quantity}</p>
                                        <p className="text-sm sm:text-base text-[var(--blue)] font-semibold">{item.price * (item?.quantity || 0)} د.ج</p>
                                    </div>
                                </div>
                            ))
                        }
                    </div>                                       
                </div>
            ): (
                <div className="flex flex-col items-center justify-center text-center p-5 gap-5 h-screen -mt-20">
                    <p> لا توجد منتجات في حقيبة التسوق الخاصة بك</p>
                    <Link
                        href={'/products'}
                        className="bg-[var(--dark-red)] text-[var(--light)] py-2 px-5 border border-[var(--text)]"
                    >اذهب للتسوق الآن</Link>
                </div>
            )}
        </div>
    )
}