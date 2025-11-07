"use client"

import { TOrder } from "@/drizzle/schema/order/order"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import { FaPencil } from "react-icons/fa6"
import { FaTrash } from "react-icons/fa"
import { toast } from "react-toastify"
import { deleteOrderWithId } from "@/lib/actions"
import StatusPopup from "./status-popup"
import { useEffect, useState } from "react"


export const columns: ColumnDef<TOrder>[] = [
    {
        accessorKey: "createdAt",
        header: "Date",
        cell: ({ row }) => {
            const date = new Date(row.getValue("createdAt"))
            return date.toLocaleDateString("fr-FR", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
            })
        },
    },
    {
        accessorKey: "firtName",
        header: "Prénom",
    },
    {
        accessorKey: "lastName",
        header: "Nom",
    },
    {
        accessorKey: "phoneNumber",
        header: "N° de .tel",
    },
    {
        accessorKey: "secondaryPhoneNumber",
        header: "N° de .tel secondaire",
    },
    
    {
        accessorKey: "address",
        header: "Adresse",
    },
    {
        accessorKey: "status",
        header: "Etat",
        cell: ({ row }) => {
            const order = row.original
            return (
                <div>
                    <StatusPopup 
                        id={order.id} 
                        quantity={order.ordersToProducts.map(orderRelation => (
                            orderRelation.quantity
                        ))} 
                        status={order.status}
                        names={order.ordersToProducts.map(orderRelation => (
                            {
                                id: orderRelation.product?.id || '',
                                name: orderRelation.product?.name || '',
                                color: orderRelation.color,
                                size: orderRelation.size,
                            }
                        ))}
                    />
                </div>
            )
        }
    },
    {
        id: "wilaya",
        header: "Wilaya",
        cell: ({ row }) => {
            const order = row.original
            return order.wilaya.wilayaNameAscii
        },
    },
    {
        id: "city",
        header: "Commune",
        cell: ({ row }) => {
            const order = row.original
            return order.city.communeNameAscii
        },
    },
    {
        id: "price",
        header: "Prix(DZD)",
        cell: ({ row }) => {
            const order = row.original
            const totalPrice = order.ordersToProducts.reduce((acc, orderRelation) => {
                const productPrice = orderRelation.product?.price || 0
                const quantity = orderRelation.quantity || 0
                return acc + productPrice * quantity
            }, 0)

            const [tarif, setTarif] = useState(0)

            useEffect(() => {
                async function fetchTarif() {
                    const res = await fetch(`/api/tarifs?wilayaCode=${order.wilayaCode}`)
                    const data = await res.json()
                    setTarif(data.tarif || 0)
                }
                fetchTarif()
            }, [order.wilayaCode])

            return (
                <p className="font-semibold">{totalPrice + tarif}</p>
            )
        },
    },
    {
        id: "products",
        cell: ({ row }) => {
            const order = row.original
            return (
                <Link href={`/managingCenter/dashboard/orders/${order.id}`}>
                    <p className="underline text-blue-600">view Details</p>
                </Link>
            )
        },
    },
    {
        id: "actions",
        cell: ({ row }) => {
            const order = row.original
            
            return (
                <div className="flex flex-row gap-1 justify-end items-end w-full">
                    {
                        order.status === 'EN_ATTENTE' && (
                            <Link href={`/managingCenter/dashboard/orders/${order.id}`} className="rounded-md p-1">
                                <span className="sr-only">Voir les détails</span>
                            </Link>
                        )
                    }
                    <Link href={`/managingCenter/dashboard/orders/${order.id}/edit`} className="rounded-md p-1">
                        <FaPencil className="w-5" />
                    </Link>
                    <form
                        action={async () => {
                            try{
                                const response = await deleteOrderWithId(order.id);
                                if (response.success) {
                                    toast.success("Commande supprimée avec succès")
                                } else {
                                    throw new Error(response.error);
                                }
                            } catch (error: unknown) {
                                toast.error(`Erreur lors de la suppression de la commande ${error}`)
                                console.log("Error deleting order");
                            }
                        }}
                    >
                        <button type="submit" className="rounded-md cursor-pointer  p-1">
                            <span className="sr-only">Supprimer</span>
                            <FaTrash className="w-5" />
                        </button>
                    </form>
                </div>
            )
        },
    },
]
