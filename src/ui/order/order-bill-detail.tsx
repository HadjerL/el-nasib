'use client'
import { useCartStore } from "@/lib/store/use-product-store";
import OrderBill from "./order-bill";
import Link from "next/link";

export default function OrderBillDetail() {
    const cart = useCartStore(state => state.cart);
    const totalPrice = useCartStore(state => state.totalPrice);
    const totalItems = useCartStore(state => state.totalItems);

    return (
        <div>
            <div className="">
                {
                    totalItems > 0
                    ? (
                        <div>
                            <h2 className="text-lg p-5 text-[var(--dark-red)] font-semibold text-center">
                                ملخص الطلبية
                            </h2>
                            <details open className="">
                                <summary className="text-sm font-medium cursor-pointer py-2 px-2 sm:px-4">
                                    المنتجات المختارة
                                </summary>
                                <OrderBill
                                    cart={cart}
                                    totalItems={totalItems}
                                />
                            </details>
                            <div className="flex flex-col p-2 sm:px-4 border-b">
                                <p className="text-sm text-[var(--text)]/70 mb-1">
                                    إجمالي عدد المنتجات: {totalItems}
                                </p>
                                <p className="text-lg">
                                    إجمالي السعر: <span className="font-semibold text-xl text-[var(--dark-red)]">{totalPrice} د.ج</span>
                                </p>
                            </div>
                        </div>
                    ):(
                        <div className="flex flex-col items-center justify-center text-center p-5 gap-5 h-screen -mt-20">
                            <p> لا توجد منتجات في حقيبة التسوق الخاصة بك</p>
                            <Link
                                href={'/products'}
                                className="bg-[var(--dark-red)] text-[var(--light)] py-2 px-5 border border-[var(--text)]"
                            >اذهب للتسوق الآن</Link>
                        </div>
                    )
                }
            </div>
        </div>
    );
}
