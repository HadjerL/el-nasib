"use client"

import { ColumnDef } from "@tanstack/react-table"
import { UniqueUser } from "@/app/(admin)/managingCenter/dashboard/users/page"


export const columns: ColumnDef<UniqueUser>[] = [
    {
        accessorKey: "firstName",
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
]
