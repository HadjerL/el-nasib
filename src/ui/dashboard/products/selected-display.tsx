// components/product/SelectedItems.tsx
'use client'

// import { Dispatch, SetStateAction } from "react"

interface SelectedItemsProps {
  label: string
  items: { id: string; name: string }[]
  onRemove: (id: string) => void
}

export function SelectedItems({ label, items, onRemove }: SelectedItemsProps) {
    if (items.length === 0) return null

    return (
        <div>
            <p>{label}</p>
            <div className="flex gap-2 flex-wrap">
                {items.map(item => (
                    <button
                        onClick={() => onRemove(item.id)}
                        key={item.id}
                        className="relative cursor-pointer"
                    >
                        <div className="w-full flex items-center justify-center text-transparent hover:text-primary hover:bg-red-600/30 hover:backdrop-blur-3xl rounded-lg absolute inset-0 bg-transparent">
                            <p className="text-center text-xs">Supprimer</p>
                        </div>
                        <p className="rounded-lg py-1 px-3 border">{item.name}</p>
                    </button>
                ))}
            </div>
        </div>
    )
}