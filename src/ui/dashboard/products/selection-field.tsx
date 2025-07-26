// components/product/SelectionField.tsx
'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FormControl, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
// import { Dispatch, SetStateAction } from "react"

interface SelectionFieldProps {
    label: string
    placeholder: string
    value: string
    onChange: (val: string) => void
    options: { id: string; name?: string; discount?: number }[]
    selectedOptions: { id: string; name: string }[]
}

export function SelectionField({
    label,
    placeholder,
    value,
    onChange,
    options,
    selectedOptions,
}: SelectionFieldProps) {
    return (
        <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
                <Select onValueChange={onChange} value={value}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder={placeholder} />
                    </SelectTrigger>
                    <SelectContent>
                        {options
                            .filter(option => !selectedOptions.find(selected => selected.id === option.id))
                            .map(option => (
                                <SelectItem key={option.id} value={option.id}>
                                    {'discount' in option ? `${option.discount}%` : option.name}
                                </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </FormControl>
            <FormMessage />
        </FormItem>
    )
}