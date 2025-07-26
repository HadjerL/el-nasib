"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { orderStatuses } from "@/drizzle/schema/order/order"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

export default function StatusFilter(props: {
    defaultValue: string,
}) {
    const { defaultValue } = props
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();
    const handleChange = (value: string) => {
        console.log('complete this');
        const params = new URLSearchParams(searchParams)
        if (value) {
            params.set('status', value);
        } else {
            params.delete('status');
        }
        replace(`${pathname}?${params.toString()}`);
    }
        
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">Open</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value={defaultValue} onValueChange={handleChange}>
                    <DropdownMenuRadioItem value="all">All</DropdownMenuRadioItem>
                    {
                        orderStatuses.map(status => (
                            <DropdownMenuRadioItem key={status} value={status}>{status}</DropdownMenuRadioItem>
                        ))
                    }
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
