import { TOrder } from "@/drizzle/schema/order/order"
import { useEffect, useState } from "react"

export default function PriceCell({ order }: { order: TOrder }) {
    const [tarif, setTarif] = useState(0)

    useEffect(() => {
        async function fetchTarif() {
        const res = await fetch(`/api/tarifs?wilayaCode=${order.wilayaCode}`)
        const data = await res.json()
        setTarif(data.tarif || 0)
        }
        fetchTarif()
    }, [order.wilayaCode])

    const totalPrice = order.ordersToProducts.reduce((acc, orderRelation) => {
        const productPrice = orderRelation.product?.price || 0
        const quantity = orderRelation.quantity || 0
        return acc + productPrice * quantity
    }, 0)

    return <p className="font-semibold">{totalPrice + tarif}</p>
}
